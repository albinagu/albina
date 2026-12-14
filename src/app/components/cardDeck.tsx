"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import {
  AnimatePresence,
  motion,
  useDragControls,
  useMotionValue,
  useReducedMotion,
  useTransform,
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
const RADIUS = 16
// The glass card (see-through) and the page colour (as in globals.css): an opening card
// fills in from clear glass to the solid page
const CLEAR = "rgba(5, 3, 2, 0)"
const PAGE = "rgb(5, 3, 2)"
// Each card gets its own lopsided corners (horizontal / vertical radius per corner),
// so the edges look hand-cut rather than perfectly smooth
const CARD_SHAPES = [
  "58px 6px 70px 18px / 22px 64px 12px 52px",
  "8px 66px 20px 74px / 60px 14px 68px 8px",
  "76px 22px 6px 50px / 30px 72px 56px 10px",
  "18px 80px 54px 6px / 70px 8px 24px 66px",
  "64px 10px 78px 30px / 8px 50px 18px 74px",
  "10px 54px 28px 82px / 76px 26px 62px 14px",
]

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
const THROW_LANDING = { type: "spring", stiffness: 110, damping: 15, mass: 0.9 } as const
// How long the throw-in takes in all, after which cards move in the usual way
const THROW_MS = 2400

// How far (px) or fast (px/s) a sideways swipe must go to move to the next card
const SWIPE_DISTANCE = 80
const SWIPE_SPEED = 500

// The first screen's section cards, thrown loosely over the screen. Drag the top card
// sideways to send it under the others
// (arrow keys work too); tap any card to toss it open into a full-screen page with its own
// address (e.g. /experience), so it can be shared. The page closes like a story: drag it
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
  // Which card lies on top of the others; a shared link starts with its card on top
  const [top, setTop] = useState(() =>
    Math.max(0, items.findIndex((i) => i.slug === initial)),
  )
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

  // Back and forward buttons open and close cards to match the address
  useEffect(() => {
    const onPop = () => {
      const slug = window.location.pathname.replace(/^\/|\/$/g, "")
      setOpen(items.some((i) => i.slug === slug) ? slug : null)
      if (!slug) pushed.current = false
    }
    window.addEventListener("popstate", onPop)
    return () => window.removeEventListener("popstate", onPop)
  }, [items])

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
    setOpen(slug)
  }

  const close = useCallback(() => {
    if (pushed.current) {
      // popstate above closes the card
      window.history.back()
    } else {
      // Arrived straight on a shared link: swap the address back to the home page
      window.history.replaceState(null, "", "/")
      setOpen(null)
    }
  }, [])

  const n = items.length
  const next = () => setTop((t) => (t + 1) % n)
  const prev = () => setTop((t) => (t - 1 + n) % n)

  const openItem = items.find((i) => i.slug === open)

  return (
    <>
      <div
        className="flex flex-col items-center"
        // Arrow keys change which card is on top while the cards have focus
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") next()
          if (e.key === "ArrowLeft") prev()
        }}
      >
        <ul
          aria-label="Sections"
          // --card-w sets the card size; the spots are worked out from it
          className="relative w-full h-[min(54svh,540px)] [--card-w:min(40vw,210px)]"
        >
          {items.map((item, i) => {
            // 0 = on top of the others, 1 = just under it, and so on
            const depth = (i - top + n) % n
            // The deepest card is thrown first, so the top card lands last, on top
            const throwIn = throwing
              ? { from: THROWS[i % THROWS.length], delay: 0.35 + (n - 1 - depth) * 0.13 }
              : null
            return (
              // The slot sits on the card's spot; the card itself stays free to be dragged
              <motion.li
                key={item.slug}
                className="absolute w-(--card-w) aspect-[3/4]"
                style={{
                  zIndex: n - depth,
                  left: `calc((100% - var(--card-w)) * ${SPOTS[i % SPOTS.length].left})`,
                  top: `calc((100% - var(--card-w) * 4 / 3) * ${SPOTS[i % SPOTS.length].top})`,
                }}
                initial={throwIn ? { x: throwIn.from.x } : false}
                animate={{ x: 0 }}
                transition={
                  throwIn ? { ...THROW_LANDING, delay: throwIn.delay } : TOSS
                }
                aria-hidden={depth !== 0}
              >
                {open !== item.slug && (
                  <Card
                    item={item}
                    depth={depth}
                    rotate={SPOTS[i % SPOTS.length].rotate}
                    shape={CARD_SHAPES[i % CARD_SHAPES.length]}
                    throwIn={throwIn}
                    onOpen={() => {
                      // Opening a card from underneath also brings it to the top
                      setTop(i)
                      openCard(item.slug)
                    }}
                    onSwipe={next}
                  />
                )}
              </motion.li>
            )
          })}
        </ul>
      </div>

      <AnimatePresence>
        {openItem && (
          <SectionPage key={openItem.slug} item={openItem} onClose={close} />
        )}
      </AnimatePresence>
    </>
  )
}

function Card({
  item,
  depth,
  rotate,
  shape,
  throwIn,
  onOpen,
  onSwipe,
}: {
  item: DeckItem
  depth: number
  rotate: number
  shape: string
  throwIn: { from: (typeof THROWS)[number]; delay: number } | null
  onOpen: () => void
  onSwipe: () => void
}) {
  const isTop = depth === 0
  // The top card leans the way it's dragged, like a card being pulled
  const x = useMotionValue(0)
  const lean = useTransform(x, [-200, 0, 200], [-10, 0, 10])
  // Where the press started, so a drag is never mistaken for a tap
  const pressStart = useRef({ x: 0, y: 0 })
  return (
    <motion.div
      role={isTop ? "button" : undefined}
      tabIndex={isTop ? 0 : -1}
      aria-label={isTop ? `Open ${item.title}` : undefined}
      layoutId={`deck-${item.slug}`}
      // Only the top card can be swiped; it springs back and slips under the others
      drag={isTop ? "x" : false}
      dragSnapToOrigin
      onDragEnd={(_, info) => {
        if (
          Math.abs(info.offset.x) > SWIPE_DISTANCE ||
          Math.abs(info.velocity.x) > SWIPE_SPEED
        )
          onSwipe()
      }}
      // A tap opens it; a press that moved more than a few pixels was a drag instead
      onPointerDown={(e) => {
        pressStart.current = { x: e.clientX, y: e.clientY }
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
      initial={
        throwIn ? { y: throwIn.from.y, rotate: throwIn.from.rotate, scale: 1.15 } : false
      }
      animate={{
        y: 0,
        scale: 1,
        rotate,
      }}
      // Any card lifts a little under the mouse, since any card can be opened
      whileHover={{ y: -6 }}
      whileDrag={{ cursor: "grabbing" }}
      transition={throwIn ? { ...THROW_LANDING, delay: throwIn.delay } : TOSS}
      style={{
        x,
        // Separate from the card's own angle above, so both can apply
        rotateZ: lean,
        borderRadius: shape,
        transformOrigin: "50% 60%",
      }}
      className={`glass-card glass-card--liquid size-full text-left select-none ${
        isTop
          ? "cursor-grab focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          : "cursor-pointer"
      }`}
    >
      {/* layout="position" keeps the text from stretching while the card moves */}
      <motion.div
        layout="position"
        className="relative flex size-full flex-col justify-between p-5"
      >
        <span className="text-xl font-medium text-heading">
          {item.title}
        </span>
        {/* Hand-drawn doodle in the middle of the card */}
        <span className="flex flex-1 items-center justify-center">
          <CardDoodle slug={item.slug} />
        </span>
        {item.preview}
      </motion.div>
    </motion.div>
  )
}

function SectionPage({ item, onClose }: { item: DeckItem; onClose: () => void }) {
  const reduce = useReducedMotion()
  const controls = useDragControls()
  const closeButton = useRef<HTMLButtonElement>(null)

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
        exit={{ opacity: 0 }}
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
        onDragEnd={(_, info) => {
          if (info.offset.y > 140 || info.velocity.y > 600) onClose()
        }}
      >
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          layoutId={`deck-${item.slug}`}
          transition={TOSS}
          // Starts as clear glass like its card and fills in to the solid page as it opens
          initial={{ rotate: reduce ? 0 : -4, backgroundColor: CLEAR }}
          animate={{ rotate: 0, backgroundColor: PAGE }}
          exit={{ rotate: reduce ? 0 : 3, backgroundColor: CLEAR }}
          style={{ borderRadius: RADIUS }}
          className="glass-card relative isolate flex size-full flex-col"
        >
          {/* Top bar: the handle to drag the page down, and the close button */}
          <div
            onPointerDown={(e) => controls.start(e)}
            className="relative z-10 flex shrink-0 cursor-grab touch-none items-center justify-center py-3 active:cursor-grabbing"
          >
            <span aria-hidden className="h-1 w-10 rounded-full bg-stone-500/60" />
            <button
              ref={closeButton}
              type="button"
              onClick={onClose}
              onPointerDown={(e) => e.stopPropagation()}
              aria-label="Close"
              className="absolute right-3 top-1.5 grid size-9 place-items-center rounded-full text-stone-300 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
            >
              <HiXMark className="size-6" />
            </button>
          </div>

          {/* The section itself, faded in once the toss has mostly landed */}
          <motion.div
            className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 0.25, duration: 0.35 } }}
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
    </>
  )
}
