"use client"

import { motion, useReducedMotion } from "framer-motion"

// A small fine-line drawing on the front of each section card: thin cream lines with one
// neon lavender detail, in a clean, even line like an engraving. The lines draw themselves in
// like a pen whenever the card appears.
// Purely decorative: hidden from screen readers and never catches clicks.

type Stroke = { d: string; accent?: boolean }

// Each drawing lives in a 64 × 64 box, built from simple straight lines, arcs and soft corners
const DRAWINGS: Record<string, Stroke[]> = {
  // Briefcase with a small clasp
  experience: [
    {
      d: "M14 22 H50 A2 2 0 0 1 52 24 V48 A2 2 0 0 1 50 50 H14 A2 2 0 0 1 12 48 V24 A2 2 0 0 1 14 22 Z",
    },
    { d: "M26 22 V18 A2 2 0 0 1 28 16 H36 A2 2 0 0 1 38 18 V22" },
    { d: "M12 33 H52" },
    { d: "M29.5 31 H34.5 V36 H29.5 Z", accent: true },
  ],
  // Open book with a ribbon bookmark
  education: [
    { d: "M32 19 C26 15, 17 15, 10 17 V47 C17 45, 26 45, 32 49" },
    { d: "M32 19 C38 15, 47 15, 54 17 V47 C47 45, 38 45, 32 49" },
    { d: "M32 19 V49" },
    { d: "M44 16 V28 L46.5 25.5 L49 28 V16.4", accent: true },
  ],
  // Globe with an orbit around it
  languages: [
    { d: "M50 32 A18 18 0 1 1 14 32 A18 18 0 1 1 50 32 Z" },
    { d: "M32 14 C23.5 20, 23.5 44, 32 50 C40.5 44, 40.5 20, 32 14 Z" },
    { d: "M14 32 H50 M17 23 H47 M17 41 H47" },
    { d: "M7 40 C13 55, 49 56, 58 35", accent: true },
  ],
  // A four-pointed star with a smaller one beside it
  skills: [
    {
      d: "M30 14 C31 27, 35 31, 48 32 C35 33, 31 37, 30 50 C29 37, 25 33, 12 32 C25 31, 29 27, 30 14 Z",
    },
    {
      d: "M50 10 C50.4 14.5, 52 16.1, 56.5 16.5 C52 16.9, 50.4 18.5, 50 23 C49.6 18.5, 48 16.9, 43.5 16.5 C48 16.1, 49.6 14.5, 50 10 Z",
      accent: true,
    },
  ],
  // Framed mountain landscape with the sun
  gallery: [
    {
      d: "M14 16 H50 A2 2 0 0 1 52 18 V46 A2 2 0 0 1 50 48 H14 A2 2 0 0 1 12 46 V18 A2 2 0 0 1 14 16 Z",
    },
    { d: "M12 42 L24 29 L33 38 L40 31 L52 43" },
    { d: "M47 24 A3 3 0 1 1 41 24 A3 3 0 1 1 47 24 Z", accent: true },
  ],
  // Envelope closed with a round seal
  "say-hi": [
    {
      d: "M14 20 H50 A2 2 0 0 1 52 22 V44 A2 2 0 0 1 50 46 H14 A2 2 0 0 1 12 44 V22 A2 2 0 0 1 14 20 Z",
    },
    { d: "M13 21.5 L32 35 L51 21.5" },
    {
      d: "M34.5 35 A2.5 2.5 0 1 1 29.5 35 A2.5 2.5 0 1 1 34.5 35 Z",
      accent: true,
    },
  ],
}

export default function CardDoodle({ slug }: { slug: string }) {
  const reduce = useReducedMotion()
  const strokes = DRAWINGS[slug]
  if (!strokes) return null

  return (
    <svg
      aria-hidden
      viewBox="0 0 64 64"
      fill="none"
      className="pointer-events-none w-[56%] max-w-36 h-auto overflow-visible"
    >
      <g>
        {strokes.map(({ d, accent }, i) => (
          <motion.path
            key={i}
            d={d}
            className={accent ? "text-accent" : "text-heading/70"}
            stroke="currentColor"
            strokeWidth={1.1}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduce ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              pathLength: {
                duration: 0.7,
                delay: 0.5 + i * 0.18,
                ease: "easeInOut",
              },
              opacity: { duration: 0.01, delay: 0.5 + i * 0.18 },
            }}
          />
        ))}
      </g>
    </svg>
  )
}
