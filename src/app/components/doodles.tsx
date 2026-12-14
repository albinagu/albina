"use client"

import { motion, useReducedMotion } from "framer-motion"

// A small hand-drawn doodle on the front of each section card: cream pen lines with one
// soft pink detail. The lines draw themselves in like a pen whenever the card appears, and
// a slight wobble filter roughens them so they look drawn by hand rather than by computer.
// Purely decorative: hidden from screen readers and never catches clicks.

type Stroke = { d: string; pink?: boolean }

// Each drawing lives in a 64 × 64 box. Lines are left a little uneven on purpose.
const DRAWINGS: Record<string, Stroke[]> = {
  // Briefcase with a tiny sparkle
  experience: [
    { d: "M10 24 C10 21, 12 20, 15 20 L49 20 C52 20, 54 21, 54 24 L53 48 C53 51, 51 52, 48 52 L16 52 C13 52, 11 51, 11 48 Z" },
    { d: "M25 20 C25 14, 27 13, 32 13 C37 13, 39 14, 39 20" },
    { d: "M11 33 C24 36, 40 36, 53 33" },
    { d: "M29 33 L29 38 C31 39, 33 39, 35 38 L35 33" },
    { d: "M56 6 L56 13 M52.5 9.5 L59.5 9.5", pink: true },
  ],
  // Graduation cap with a swinging tassel
  education: [
    { d: "M32 14 C41 17, 50 21, 58 25 C49 29, 41 32, 32 36 C23 32, 15 29, 6 25 C15 21, 23 17, 32 14 Z" },
    { d: "M18 30 L18 42 C24 48, 40 48, 46 42 L46 30" },
    { d: "M58 25 C59 31, 58 36, 57 42" },
    { d: "M54 42 C55 48, 59 48, 60 42 C59 41, 55 41, 54 42 Z", pink: true },
  ],
  // Two chatting speech bubbles
  languages: [
    { d: "M8 14 C8 10, 11 8, 15 8 L37 8 C41 8, 43 10, 43 14 L43 27 C43 31, 41 33, 37 33 L20 33 L12 40 L14 33 C10 33, 8 31, 8 27 Z" },
    { d: "M47 24 C53 24, 56 26, 56 30 L56 42 C56 46, 54 48, 50 48 L48 48 L50 55 L42 48 L30 48 C26 48, 24 46, 24 42 L24 38" },
    { d: "M18 20.5 L18.4 20.5 M25.5 20.5 L25.9 20.5 M33 20.5 L33.4 20.5", pink: true },
  ],
  // Light bulb with a heart-shaped filament
  skills: [
    { d: "M32 10 C21 10, 15 18, 16 27 C17 34, 23 37, 24 44 L40 44 C41 37, 47 34, 48 27 C49 18, 43 10, 32 10 Z" },
    { d: "M25 49 C30 50, 34 50, 39 49" },
    { d: "M27 54 C30 56, 34 56, 37 54" },
    { d: "M8 23 L3 21 M56 23 L61 21 M14 8 L10 4 M50 8 L54 4" },
    { d: "M32 35 C27 31, 26 27, 29 26.5 C30.6 26.2, 31.6 27.3, 32 28.5 C32.4 27.3, 33.4 26.2, 35 26.5 C38 27, 37 31, 32 35 Z", pink: true },
  ],
  // Little camera with a heart in the lens
  gallery: [
    { d: "M8 22 C8 19, 10 18, 13 18 L22 18 L26 12 L38 12 L42 18 L51 18 C54 18, 56 19, 56 22 L55 47 C55 50, 53 51, 50 51 L14 51 C11 51, 9 50, 9 47 Z" },
    { d: "M32 24 C40 24, 44 29, 44 34 C44 40, 39 44, 32 44 C25 44, 20 40, 20 34 C20 28, 25 24, 33 25" },
    { d: "M48 24 L48.4 24" },
    { d: "M32 38.5 C28.5 35.5, 27.8 32.5, 30.2 32 C31.4 31.8, 31.9 32.6, 32 33.4 C32.2 32.6, 32.7 31.8, 33.9 32 C36.3 32.5, 35.5 35.5, 32 38.5 Z", pink: true },
  ],
  // Envelope with a heart floating out of it
  "say-hi": [
    { d: "M8 22 C8 20, 9 19, 11 19 L53 19 C55 19, 56 20, 56 22 L55 50 C55 52, 54 53, 52 53 L12 53 C10 53, 9 52, 9 50 Z" },
    { d: "M9 21 C18 29, 26 35, 32 37 C38 35, 46 29, 55 21" },
    { d: "M48 15 C43 11, 42 7, 45.5 6.4 C47 6.2, 47.7 7.4, 48 8.4 C48.3 7.4, 49 6.2, 50.5 6.4 C54 7, 53 11, 48 15 Z", pink: true },
  ],
}

export default function CardDoodle({ slug }: { slug: string }) {
  const reduce = useReducedMotion()
  const strokes = DRAWINGS[slug]
  if (!strokes) return null
  const filterId = `wobble-${slug}`

  return (
    <svg
      aria-hidden
      viewBox="0 0 64 64"
      fill="none"
      className="pointer-events-none w-[46%] max-w-32 h-auto overflow-visible"
    >
      {/* Roughens the lines slightly, like ink on paper */}
      <filter id={filterId}>
        <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="4" />
        <feDisplacementMap in="SourceGraphic" scale="1.8" />
      </filter>
      <g filter={`url(#${filterId})`}>
        {strokes.map(({ d, pink }, i) => (
          <motion.path
            key={i}
            d={d}
            className={pink ? "text-accent" : "text-heading/70"}
            stroke="currentColor"
            strokeWidth={pink ? 2 : 1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduce ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              pathLength: { duration: 0.7, delay: 0.5 + i * 0.18, ease: "easeInOut" },
              opacity: { duration: 0.01, delay: 0.5 + i * 0.18 },
            }}
          />
        ))}
      </g>
    </svg>
  )
}
