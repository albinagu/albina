"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import {
  AnimatePresence,
  animate,
  motion,
  motionValue,
  type MotionValue,
  useDragControls,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion"
import { HiXMark } from "react-icons/hi2"
import BackgroundWord from "./backgroundWord"
import { ScrollFadeIn } from "./fadeIn"
import CardDoodle from "./doodles"

export type DeckItem = {
  slug: string
  title: string
  preview: React.ReactNode
  content: React.ReactNode
}

// A gentle toss: the card glides open while a small tilt straightens out
const TOSS = { duration: 0.55, ease: [0.22, 1, 0.36, 1] } as const
// Corner rounding of the open page and of the cards
const RADIUS = 16
const CARD_RADIUS = 24
// The glass card (see-through) and the page colour (as in globals.css): an opening card
// fills in from clear glass to the solid page
const CLEAR = "rgba(3, 2, 4, 0)"
const PAGE = "rgb(3, 2, 4)"

// Where a card lies on screen (its centre, size and tilt), so its page can grow out of
// exactly that spot and shrink back into it
type Origin = { cx: number; cy: number; w: number; h: number; rotate: number }

// The open page's box: the whole screen on phones, 24px in from the edges on larger screens
// (matches the drag layer's sm:inset-6 below)
const pageBox = () => {
  const inset = window.innerWidth >= 640 ? 24 : 0
  return {
    cx: window.innerWidth / 2,
    cy: window.innerHeight / 2,
    w: window.innerWidth - 2 * inset,
    h: window.innerHeight - 2 * inset,
  }
}

// The open page sits shrunk and tilted onto its card, then grows to fill the screen.
// Without a card to start from (a shared link, or reduced motion) it simply fades in.
// Two layers: the frame moves and tilts, the surface inside it stretches. Kept apart so
// the tilt never acts on the stretch, which would skew the page out of shape.
const frameAt = (o: Origin | null) => {
  if (!o) return { x: 0, y: 0, rotate: 0 }
  const box = pageBox()
  return { x: o.cx - box.cx, y: o.cy - box.cy, rotate: o.rotate }
}
const frameMotion = {
  card: frameAt,
  page: { x: 0, y: 0, rotate: 0 },
  closed: frameAt,
}
// Corners drawn as the card's at any stretch, by countering the stretch
const corners = (sx: number, sy: number, r: number) =>
  `${r / sx}px / ${r / sy}px`
const surfaceAt = (o: Origin | null) => {
  if (!o) return { opacity: 0, scale: 0.96, backgroundColor: CLEAR }
  const box = pageBox()
  const sx = o.w / box.w
  const sy = o.h / box.h
  return {
    scaleX: sx,
    scaleY: sy,
    scale: 1,
    borderRadius: corners(sx, sy, CARD_RADIUS),
    opacity: 1,
    backgroundColor: CLEAR,
  }
}
const surfaceMotion = {
  card: surfaceAt,
  // Closing: shrinks onto the card and fades out over the last stretch, while the
  // real card underneath shows through it
  closed: (o: Origin | null) => ({
    ...surfaceAt(o),
    opacity: 0,
    transition: o
      ? {
          ...TOSS,
          opacity: {
            delay: TOSS.duration * 0.55,
            duration: TOSS.duration * 0.45,
          },
        }
      : TOSS,
  }),
  page: {
    scaleX: 1,
    scaleY: 1,
    scale: 1,
    borderRadius: corners(1, 1, RADIUS),
    opacity: 1,
    backgroundColor: PAGE,
  },
}

// Where each card lands, loosely spread over the area under the name. left and top are
// shares (0 to 1) of the room left once the card itself fits, so no card hangs off the
// edge on any screen. Cards may overlap a little, like cards thrown onto a table.
const SPOTS = [
  { left: 0.42, top: 0.22, rotate: -5 },
  { left: 0.02, top: 0.06, rotate: -14 },
  { left: 0.86, top: 0, rotate: 11 },
  { left: 0.1, top: 0.92, rotate: 9 },
  { left: 0.66, top: 0.86, rotate: -10 },
  { left: 1, top: 0.48, rotate: 16 },
]
// Where each card is thrown in from when the page opens: off screen in all directions,
// spinning. x is a share of the card's width.
const THROWS = [
  { x: "-170%", y: -320, rotate: -130 },
  { x: "180%", y: -220, rotate: 150 },
  { x: "-190%", y: 320, rotate: -95 },
  { x: "170%", y: 420, rotate: 115 },
  { x: "-50%", y: 760, rotate: -170 },
  { x: "70%", y: -680, rotate: 210 },
]
// The throw lands like a card hitting a table: fast, with a small settle
const THROW_LANDING = {
  type: "spring",
  stiffness: 110,
  damping: 15,
  mass: 0.9,
} as const
// How long the throw-in takes in all, after which cards move in the usual way
const THROW_MS = 1800
// Picking a card up: a quick, soft spring
const LIFT = { type: "spring", stiffness: 420, damping: 26 } as const

// The first screen's section cards, thrown loosely over the screen. Drag any card to
// move it around; picking one up brings it to the top (arrow keys change which is on
// top). Tap any card to toss it open into a full-screen page with its own address
// (e.g. /experience), so it can be shared. The page closes like a story: drag it
// down by its top bar, or use the close button, Escape or the browser's back button,
// and it glides back to its spot.
export default function CardDeck({
  items,
  initial,
}: {
  items: DeckItem[]
  initial: string | null
}) {
  const [open, setOpen] = useState<string | null>(initial)
  // The pile from top to bottom, as card numbers; a shared link starts with its card on top.
  // Lifting a card moves only that card to the top, so the rest keep their order and a
  // card you just laid on top of another never slips under it by surprise.
  const [order, setOrder] = useState(() => {
    const first = Math.max(
      0,
      items.findIndex((i) => i.slug === initial),
    )
    return items.map((_, k) => (first + k) % items.length)
  })
  const lift = (i: number) => setOrder((o) => [i, ...o.filter((k) => k !== i)])
  // True once this visit has added a history entry, so closing can simply go back
  const pushed = useRef(false)
  // On page load the cards are thrown onto the screen one by one (not with reduced motion)
  const reduce = useReducedMotion()
  const [landed, setLanded] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setLanded(true), THROW_MS)
    return () => clearTimeout(timer)
  }, [])
  const throwing = !landed && !reduce
  // Where each card has been dragged to. Kept here rather than in the card, because a
  // card is taken off the table while it is open and would otherwise come back to its
  // first spot instead of where it was left
  const [offsets] = useState(() =>
    Object.fromEntries(
      items.map((i) => [i.slug, { x: motionValue(0), y: motionValue(0) }]),
    ),
  )
  // Where the open card lies, for its page to grow out of and shrink back into
  const [origin, setOrigin] = useState<Origin | null>(null)
  const slots = useRef<Record<string, HTMLLIElement | null>>({})
  const openRef = useRef(open)
  useEffect(() => {
    openRef.current = open
  }, [open])
  const measure = useCallback(
    (slug: string | null): Origin | null => {
      const slot = slug ? slots.current[slug] : null
      if (!slug || !slot) return null
      const box = slot.getBoundingClientRect()
      const i = items.findIndex((it) => it.slug === slug)
      const rotate = SPOTS[i % SPOTS.length].rotate
      // The card tilts around a point a tenth of its height below its centre
      // (transformOrigin 50% 60%), which nudges its centre a little sideways
      const a = box.height * 0.1
      const t = (rotate * Math.PI) / 180
      return {
        cx: box.left + box.width / 2 + offsets[slug].x.get() + a * Math.sin(t),
        cy:
          box.top +
          box.height / 2 +
          offsets[slug].y.get() +
          a * (1 - Math.cos(t)),
        w: box.width,
        h: box.height,
        rotate,
      }
    },
    [items, offsets],
  )

  // Back and forward buttons open and close cards to match the address
  useEffect(() => {
    const onPop = () => {
      const slug = window.location.pathname.replace(/^\/|\/$/g, "")
      const next = items.some((i) => i.slug === slug) ? slug : null
      // Closing: note where the card lies now, for the page to shrink back into
      if (!next) setOrigin(measure(openRef.current))
      setOpen(next)
      if (!slug) pushed.current = false
    }
    window.addEventListener("popstate", onPop)
    return () => window.removeEventListener("popstate", onPop)
  }, [items, measure])

  // The browser tab names the open section, and goes back to the site title when closed
  useEffect(() => {
    const title = items.find((i) => i.slug === open)?.title
    document.title = title
      ? `${title} | Albína Guseynova`
      : "Albína Guseynova | Web Developer"
  }, [open, items])

  const openCard = (slug: string) => {
    // Ignore a second open of the same card (a tap and a key press can both arrive)
    if (window.location.pathname === `/${slug}`) return
    window.history.pushState(null, "", `/${slug}`)
    pushed.current = true
    setOrigin(measure(slug))
    setOpen(slug)
  }

  const close = useCallback(() => {
    if (pushed.current) {
      // popstate above closes the card
      window.history.back()
    } else {
      // Arrived straight on a shared link: swap the address back to the home page
      window.history.replaceState(null, "", "/")
      setOrigin(measure(openRef.current))
      setOpen(null)
    }
  }, [measure])

  const n = items.length
  // Arrow keys: send the top card to the bottom, or bring the bottom one up
  const next = () => setOrder((o) => [...o.slice(1), o[0]])
  const prev = () => setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)])

  // The card area's height, measured, so the cards always fit inside it on short screens
  const deckRef = useRef<HTMLUListElement>(null)
  useEffect(() => {
    const ul = deckRef.current
    if (!ul) return
    const ro = new ResizeObserver(([entry]) =>
      ul.style.setProperty("--deck-h", `${entry.contentRect.height}px`),
    )
    ro.observe(ul)
    return () => ro.disconnect()
  }, [])

  const openItem = items.find((i) => i.slug === open)
  const from = reduce ? null : origin

  return (
    <>
      <div
        className="relative flex min-h-0 flex-1 flex-col items-center"
        // Arrow keys change which card is on top while the cards have focus
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") next()
          if (e.key === "ArrowLeft") prev()
        }}
      >
        <ul
          aria-label="Sections"
          ref={deckRef}
          // Fills the height left on screen. --card-w sets the card size, also kept small
          // enough for the area's height (--deck-h, measured above); the spots are worked out from it
          className="relative w-full flex-1 [--card-w:min(34vw,180px,calc(var(--deck-h,400px)*0.42))] sm:[--card-w:min(40vw,210px,calc(var(--deck-h,480px)*0.44))] [--edge:calc(var(--card-w)*0.12)]"
        >
          {items.map((item, i) => {
            // 0 = on top of the others, 1 = just under it, and so on
            const depth = order.indexOf(i)
            // The deepest card is thrown first, so the top card lands last, on top
            const throwIn = throwing
              ? {
                  from: THROWS[i % THROWS.length],
                  delay: 0.05 + (n - 1 - depth) * 0.09,
                }
              : null
            return (
              // The slot sits on the card's spot; the card itself stays free to be dragged
              <motion.li
                key={item.slug}
                ref={(el) => {
                  slots.current[item.slug] = el
                }}
                // The slot itself lets the mouse through: once its card has been dragged
                // away, the empty slot must not block the cards under its old spot
                className="pointer-events-none absolute w-(--card-w) aspect-[3/4]"
                style={{
                  zIndex: n - depth,
                  // --edge keeps a tilted card's corners from poking off the screen
                  left: `calc(var(--edge) + (100% - var(--card-w) - 2 * var(--edge)) * ${SPOTS[i % SPOTS.length].left})`,
                  top: `calc((100% - var(--card-w) * 4 / 3) * ${SPOTS[i % SPOTS.length].top})`,
                }}
                // Hidden until its throw starts, so no card sits waiting at its starting spot
                initial={
                  throwIn
                    ? { x: throwIn.from.x, y: throwIn.from.y, opacity: 0 }
                    : false
                }
                animate={{ x: 0, y: 0, opacity: 1 }}
                transition={
                  throwIn
                    ? {
                        ...THROW_LANDING,
                        delay: throwIn.delay,
                        opacity: { duration: 0.15, delay: throwIn.delay },
                      }
                    : TOSS
                }
                aria-hidden={depth !== 0}
              >
                <Card
                  item={item}
                  depth={depth}
                  rotate={SPOTS[i % SPOTS.length].rotate}
                  throwIn={throwIn}
                  onOpen={() => {
                    // Opening a card from underneath also brings it to the top
                    lift(i)
                    openCard(item.slug)
                  }}
                  offset={offsets[item.slug]}
                  // Hidden only while its page is fully open: while the page shrinks back,
                  // the card is already there underneath, so the two blend into each other
                  hidden={open === item.slug}
                  // Picking a card up brings it to the top of the pile
                  onPickUp={() => lift(i)}
                />
              </motion.li>
            )
          })}
        </ul>
      </div>

      {/* custom passes the card's latest spot to a page that is closing */}
      <AnimatePresence custom={from}>
        {openItem && (
          <SectionPage
            key={openItem.slug}
            item={openItem}
            origin={from}
            onClose={close}
          />
        )}
      </AnimatePresence>
    </>
  )
}

function Card({
  item,
  depth,
  rotate,
  throwIn,
  onOpen,
  offset,
  hidden,
  onPickUp,
}: {
  item: DeckItem
  depth: number
  rotate: number
  throwIn: { from: (typeof THROWS)[number]; delay: number } | null
  onOpen: () => void
  offset: { x: MotionValue<number>; y: MotionValue<number> }
  hidden: boolean
  onPickUp: () => void
}) {
  const isTop = depth === 0
  const { x, y } = offset
  // When its page has closed and the card shows again, it takes focus for keyboard users
  const self = useRef<HTMLDivElement>(null)
  const wasHidden = useRef(hidden)
  useEffect(() => {
    if (wasHidden.current && !hidden)
      self.current?.focus({ preventScroll: true })
    wasHidden.current = hidden
  }, [hidden])
  // A card leans the way it's moving while dragged, and settles once it stops
  const lean = useSpring(
    useTransform(useVelocity(x), [-1500, 0, 1500], [-12, 0, 12]),
    { stiffness: 300, damping: 30 },
  )
  // Where the press started, so a drag is never mistaken for a tap
  const pressStart = useRef({ x: 0, y: 0 })
  return (
    <motion.div
      ref={self}
      role={isTop ? "button" : undefined}
      tabIndex={isTop ? 0 : -1}
      aria-label={isTop ? `Open ${item.title}` : undefined}
      // Any card can be picked up and moved anywhere: it follows the pointer exactly and
      // stays right where it is let go
      drag
      dragMomentum={false}
      onDragEnd={() => {
        // The card stays wherever it is dropped. Only if it ends up almost entirely off the
        // page (e.g. let go outside the window) is it nudged back so a strip can be grabbed
        const card = self.current?.getBoundingClientRect()
        if (!card) return
        const PEEK = 48
        const page = document.documentElement
        const top = -window.scrollY
        const back = (lo: number, hi: number, min: number, max: number) =>
          hi < min + PEEK
            ? min + PEEK - hi
            : lo > max - PEEK
              ? max - PEEK - lo
              : 0
        const dx = back(card.left, card.right, 0, page.clientWidth)
        const dy = back(card.top, card.bottom, top, top + page.scrollHeight)
        const spring = { type: "spring", stiffness: 300, damping: 30 } as const
        if (dx) animate(x, x.get() + dx, spring)
        if (dy) animate(y, y.get() + dy, spring)
      }}
      // Pressing a card brings it to the top straight away, so it is clear which one is held.
      // A tap opens it; a press that moved more than a few pixels was a drag instead.
      onPointerDown={(e) => {
        pressStart.current = { x: e.clientX, y: e.clientY }
        onPickUp()
      }}
      onTap={(e) => {
        const { clientX, clientY } = e as PointerEvent
        const moved = Math.hypot(
          clientX - pressStart.current.x,
          clientY - pressStart.current.y,
        )
        if (moved < 8) onOpen()
      }}
      onKeyDown={(e) => {
        if (isTop && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault()
          onOpen()
        }
      }}
      // The throw's travel is on the slot above; the card itself spins and settles.
      // Its x and y are left to dragging only, so a dropped card stays put.
      initial={throwIn ? { rotate: throwIn.from.rotate, scale: 1.15 } : false}
      animate={{ scale: 1, rotate }}
      // Any card grows a little under the mouse
      whileHover={{ scale: 1.03 }}
      whileDrag={{ scale: 1.06, cursor: "grabbing", transition: LIFT }}
      transition={throwIn ? { ...THROW_LANDING, delay: throwIn.delay } : TOSS}
      style={{
        x,
        y,
        // Separate from the card's own angle above, so both can apply
        rotateZ: lean,
        borderRadius: CARD_RADIUS,
        transformOrigin: "50% 60%",
      }}
      // Hidden while its page is open: the page stands in for it
      className={`glass-card glass-card--liquid size-full ${hidden ? "invisible" : "pointer-events-auto"} text-left select-none ${
        isTop
          ? "cursor-grab focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          : "cursor-grab"
      }`}
    >
      <div className="relative flex size-full flex-col justify-between p-5">
        <span className="text-xl font-medium text-heading">{item.title}</span>
        {/* Hand-drawn doodle in the middle of the card */}
        <span className="flex flex-1 items-center justify-center">
          <CardDoodle slug={item.slug} />
        </span>
        {item.preview}
      </div>
    </motion.div>
  )
}

function SectionPage({
  item,
  origin,
  onClose,
}: {
  item: DeckItem
  origin: Origin | null
  onClose: () => void
}) {
  const reduce = useReducedMotion()
  const controls = useDragControls()
  const closeButton = useRef<HTMLButtonElement>(null)

  // A swipe down anywhere on the page closes it too, when the page is scrolled to the
  // top; otherwise the swipe just scrolls. The browser is stopped from taking the touch
  // for scrolling (it would cancel the swipe), and the page follows the finger instead.
  const body = useRef<HTMLDivElement>(null)
  const swipe = useRef({ x: 0, y: 0, armed: false, pulling: false })
  useEffect(() => {
    const el = body.current
    if (!el) return
    const onStart = (e: TouchEvent) => {
      const t = e.touches[0]
      swipe.current = {
        x: t.clientX,
        y: t.clientY,
        armed: e.touches.length === 1 && el.scrollTop <= 0,
        pulling: false,
      }
    }
    const onMove = (e: TouchEvent) => {
      const s = swipe.current
      if (!s.armed) return
      const t = e.touches[0]
      const dx = t.clientX - s.x
      const dy = t.clientY - s.y
      // Downward and mostly up/down: the page is being pulled, not scrolled
      if (dy > 0 && dy > Math.abs(dx)) e.preventDefault()
      else if (Math.abs(dx) + Math.abs(dy) > 6) s.armed = false
    }
    el.addEventListener("touchstart", onStart, { passive: true })
    el.addEventListener("touchmove", onMove, { passive: false })
    return () => {
      el.removeEventListener("touchstart", onStart)
      el.removeEventListener("touchmove", onMove)
    }
  }, [])

  // Dragging down shrinks the page and tilts it slightly, like a story being dismissed
  const y = useMotionValue(0)
  const scale = useTransform(y, [0, 500], [1, 0.8])
  const tilt = useTransform(y, [0, 500], [0, reduce ? 0 : 4])

  // While open: no page scroll behind it, Escape closes, focus starts on the close button
  useEffect(() => {
    const root = document.documentElement
    const before = root.style.overflow
    root.style.overflow = "hidden"
    closeButton.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    window.addEventListener("keydown", onKey)
    return () => {
      root.style.overflow = before
      window.removeEventListener("keydown", onKey)
    }
  }, [onClose])

  return (
    <>
      {/* Dim the cards behind; clicking there closes too */}
      <motion.div
        aria-hidden
        className="fixed inset-0 z-40 bg-page/70 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        // Stops catching clicks the moment closing starts, so the cards can be used at once
        exit={{ opacity: 0, pointerEvents: "none" }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
      />

      {/* Drag layer: follows the finger down, springs back unless pulled far enough */}
      <motion.div
        className="fixed inset-0 sm:inset-6 z-50"
        drag="y"
        dragListener={false}
        dragControls={controls}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.9 }}
        style={{ y, scale, rotate: tilt }}
        // Closing after a drag down: the page glides back up as it shrinks, so it still
        // lands exactly on its card
        exit={{ pointerEvents: "none", y: 0, transition: TOSS }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 140 || info.velocity.y > 600) onClose()
        }}
      >
        {/* Grows out of its card (clear glass, the card's size and tilt) into the solid
            page, and shrinks back into wherever the card lies when it closes */}
        <motion.div
          className="size-full"
          transition={TOSS}
          custom={origin}
          variants={frameMotion}
          initial="card"
          animate="page"
          exit="closed"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={item.title}
            transition={TOSS}
            custom={origin}
            variants={surfaceMotion}
            className="glass-card relative isolate flex size-full flex-col"
          >
            {/* Top bar: the handle to drag the page down, and the close button */}
            <div
              onPointerDown={(e) => controls.start(e)}
              className="relative z-10 flex shrink-0 cursor-grab touch-none items-center justify-center py-3 active:cursor-grabbing"
            >
              <span
                aria-hidden
                className="h-1 w-10 rounded-full bg-zinc-500/60"
              />
              <button
                ref={closeButton}
                type="button"
                onClick={onClose}
                onPointerDown={(e) => e.stopPropagation()}
                aria-label="Close"
                className="absolute right-3 top-1.5 grid size-9 place-items-center rounded-full text-zinc-300 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
              >
                <HiXMark className="size-6" />
              </button>
            </div>

            {/* The section itself, faded in once the toss has mostly landed */}
            <motion.div
              ref={body}
              onPointerMove={(e) => {
                const s = swipe.current
                if (e.pointerType !== "touch" || !s.armed || s.pulling) return
                const dx = e.clientX - s.x
                const dy = e.clientY - s.y
                // Past a few pixels down: hand the finger to the page's drag
                if (dy > 8 && dy > Math.abs(dx)) {
                  s.pulling = true
                  controls.start(e)
                }
              }}
              className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain"
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                transition: { delay: 0.25, duration: 0.35 },
              }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
            >
              <div className="relative isolate min-h-full py-10 sm:py-16">
                <BackgroundWord word={item.slug.replace("-", " ")} />
                <ScrollFadeIn className="mx-auto w-full lg:w-2/3 px-4">
                  {item.content}
                </ScrollFadeIn>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </>
  )
}
