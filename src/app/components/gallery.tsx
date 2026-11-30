"use client"

import Image from "next/image"
import photo1 from "../assets/personal/photo1.jpeg"
import photo2 from "../assets/personal/photo2.jpeg"
import photo3 from "../assets/personal/photo3.jpeg"
import photo4 from "../assets/personal/photo4.jpeg"
import { useEffect, useRef, useState } from "react"
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "framer-motion"

const photos = [
  { src: photo3, alt: "Albina by a lake among mountains, with flowers in front" },
  { src: photo2, alt: "A mountain seen from a car, phone reflected in the side mirror" },
  { src: photo1, alt: "Bathing in a steaming hot spring between rocky cliffs" },
  { src: photo4, alt: "A laptop, headphones, coffee and Júní notebooks on a desk" },
]
// Each photo appears twice so the wheel looks full
const ring = [...photos, ...photos]
const STEP = 360 / ring.length

const AUTO_SPEED = 0.0072 // degrees per millisecond (~50s per turn)
const DRAG_FACTOR = 0.35 // degrees per pixel dragged
const FRICTION = 0.95 // how much a flick slows down per 60fps frame
const FRAME_MS = 1000 / 60

const WHEEL_PADDING = 80 // the wheel's vertical padding (py-10 = 40px top + bottom)
const MIN_CARD_HEIGHT = 150 // small enough that the wheel always fits the first screen, even on 320×568 phones

export default function Gallery({
  showHeading = true,
  fitToParent = false,
}: {
  /** Hide the "Gallery / Just for fun" heading, e.g. when placed in the intro */
  showHeading?: boolean
  /** Shrink the photos so the wheel fits the height of its parent element */
  fitToParent?: boolean
}) {
  const rootRef = useRef<HTMLElement>(null)
  const rotation = useMotionValue(0)
  const reduceMotion = useReducedMotion()

  const [card, setCard] = useState({ w: 340, h: 440 })
  // Hidden until the real screen size is known, so phones don't see a size jump
  const [measured, setMeasured] = useState(false)
  const wheelRef = useRef<HTMLDivElement>(null)
  const inView = useInView(wheelRef)
  const dragging = useRef(false)
  const lastX = useRef(0)
  const lastT = useRef(0)
  const velocity = useRef(0)

  // Smaller cards on phones; with fitToParent, also shrink them to fit the available height
  useEffect(() => {
    const parent = rootRef.current?.parentElement
    const update = () => {
      const base =
        window.innerWidth < 640 ? { w: 250, h: 328 } : { w: 340, h: 440 }
      if (!fitToParent || !parent) return setCard(base)
      const available = parent.clientHeight - WHEEL_PADDING
      const h = Math.max(MIN_CARD_HEIGHT, Math.min(base.h, available))
      setCard({ w: Math.round((base.w * h) / base.h), h: Math.round(h) })
    }
    update()
    setMeasured(true)
    window.addEventListener("resize", update)
    // The space under the name can change without a window resize (e.g. fonts loading)
    const observer = fitToParent && parent ? new ResizeObserver(update) : null
    if (observer && parent) observer.observe(parent)
    return () => {
      window.removeEventListener("resize", update)
      observer?.disconnect()
    }
  }, [fitToParent])

  const radius = Math.round(card.w / 2 / Math.tan(Math.PI / ring.length)) + 24

  useAnimationFrame((_, delta) => {
    // Nothing to animate while off-screen or while being dragged
    if (!inView || dragging.current) return

    // Momentum after a flick (decay scaled by frame time so 60Hz and 120Hz feel the same)
    if (Math.abs(velocity.current) > 0.002) {
      rotation.set(rotation.get() + velocity.current * delta)
      velocity.current *= FRICTION ** (delta / FRAME_MS)
      return
    }
    velocity.current = 0

    // Slow automatic spin
    if (!reduceMotion) {
      rotation.set(rotation.get() + AUTO_SPEED * delta)
    }
  })

  const onPointerDown = (e: React.PointerEvent) => {
    // Only the main mouse button drags (right-click would open a menu and lose the release)
    if (e.pointerType === "mouse" && e.button !== 0) return
    dragging.current = true
    velocity.current = 0
    lastX.current = e.clientX
    lastT.current = e.timeStamp
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return
    const dx = e.clientX - lastX.current
    const dt = Math.max(e.timeStamp - lastT.current, 1)
    rotation.set(rotation.get() + dx * DRAG_FACTOR)
    velocity.current = (dx * DRAG_FACTOR) / dt
    lastX.current = e.clientX
    lastT.current = e.timeStamp
  }

  const onPointerUp = (e: React.PointerEvent) => {
    if (!dragging.current) return
    dragging.current = false
    // No flick if the pointer was held still before letting go
    if (e.timeStamp - lastT.current > 80) velocity.current = 0
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

  return (
    <section
      ref={rootRef}
      aria-label={showHeading ? undefined : "Photo gallery"}
    >
      {showHeading && (
        <>
          <h2 className="text-2xl sm:text-3xl text-coffee-300">
            Gallery
          </h2>
          <p className="text-sm sm:text-base text-gray-400 mb-5">
            Just for fun
          </p>
        </>
      )}

      <motion.div
        ref={wheelRef}
        className="relative overflow-x-clip py-10 select-none cursor-grab active:cursor-grabbing"
        style={{
          perspective: 1700,
          touchAction: "pan-y",
          visibility: measured ? "visible" : "hidden",
        }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onLostPointerCapture={() => (dragging.current = false)}
      >
        <motion.div
          className="relative mx-auto"
          style={{
            width: card.w,
            height: card.h,
            transformStyle: "preserve-3d",
            willChange: "transform",
            z: -radius,
            rotateY: rotation,
          }}
        >
          {ring.map((photo, index) => (
            <div
              key={index}
              // The second copy of each photo is decorative; hide it from screen readers
              aria-hidden={index >= photos.length}
              // Glass frame without blur: blur behind 3D-rotated cards is slow and glitchy
              className="absolute inset-0 glass-card glass-card--flat p-2.5"
              style={{
                transform: `rotateY(${index * STEP}deg) translateZ(${radius}px)`,
                // Keeps each card on its own steady layer so it is not redrawn mid-spin (flicker)
                willChange: "transform",
              }}
            >
              <div className="relative w-full h-full rounded-[0.4rem] overflow-hidden">
                <Image
                  src={photo.src}
                  fill
                  priority
                  placeholder="blur"
                  sizes="(max-width: 640px) 250px, 340px"
                  draggable={false}
                  className="object-cover object-center pointer-events-none"
                  alt={photo.alt}
                />
                {/* Light sheen across the photo, like it sits under glass */}
                <span className="absolute inset-0 bg-gradient-to-br from-white/25 via-white/0 to-white/5 pointer-events-none" />
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
