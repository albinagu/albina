"use client"

import { motion, useReducedMotion } from "framer-motion"

// Small hand-drawn cream doodles sprinkled over the page. Each one draws itself in
// once, like a pen line, when it scrolls into view, then stays still.
// Purely decorative: hidden from screen readers and never catches clicks.

// The drawings. Each is a few pen strokes in its own little drawing box (viewBox).
const SHAPES = {
  // Coffee cup with steam
  cup: {
    viewBox: "0 0 48 48",
    paths: [
      "M10 18 C10 30, 12 38, 22 38 C32 38, 34 30, 34 18 Z",
      "M34 22 C42 21, 42 31, 33 31",
      "M7 42 C16 44, 30 44, 39 42",
      "M17 13 C15 10, 19 8, 17 5",
      "M24 13 C22 10, 26 8, 24 5",
    ],
  },
  // Curly arrow pointing down and to the right
  arrow: {
    viewBox: "0 0 80 60",
    paths: [
      "M6 8 C30 4, 44 18, 34 28 C26 36, 18 24, 30 20 C44 16, 60 30, 66 48",
      "M57 45 L66 48 L68 39",
    ],
  },
  // Loose hand-drawn loop, slightly open like a quick pen circle
  loop: {
    viewBox: "0 0 48 48",
    paths: [
      "M24 6 C36 5, 43 15, 41 26 C39 37, 27 43, 16 39 C6 35, 4 22, 10 13 C14 8, 20 6, 27 7",
    ],
  },
  // Spiral winding outwards
  spiral: {
    viewBox: "0 0 48 48",
    paths: [
      "M24 24 C24 21, 28 21, 28 24 C28 29, 20 29, 20 24 C20 17, 32 17, 32 24 C32 33, 16 33, 16 24 C16 13, 38 13, 38 26",
    ],
  },
  // Short lines bursting out from a centre
  burst: {
    viewBox: "0 0 40 40",
    paths: [
      "M20 4 L20 11",
      "M20 29 L20 36",
      "M4 20 L11 20",
      "M29 20 L36 20",
      "M9 9 L14 14",
      "M26 26 L31 31",
      "M31 9 L26 14",
      "M14 26 L9 31",
    ],
  },
  // Four-pointed star
  sparkle: {
    viewBox: "0 0 32 32",
    paths: [
      "M16 3 C17 12, 20 15, 29 16 C20 17, 17 20, 16 29 C15 20, 12 17, 3 16 C12 15, 15 12, 16 3 Z",
    ],
  },




  // Wavy line
  squiggle: {
    viewBox: "0 0 60 16",
    paths: ["M2 8 C8 2, 12 2, 16 8 S24 14, 30 8 S40 2, 44 8 S52 14, 58 8"],
  },
} as const

export type DoodleItem = {
  shape: keyof typeof SHAPES
  // Where it sits and how big it is (Tailwind classes, phones first)
  className: string
  // Seconds to wait before drawing, so doodles near each other draw one by one
  delay?: number
}

export default function Doodles({ items }: { items: DoodleItem[] }) {
  const reduceMotion = useReducedMotion()

  return (
    // Lines up with the page content column, so the doodles sit around the content
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 mx-auto w-full lg:w-2/3"
    >
      {items.map(({ shape, className, delay = 0 }) => {
        const { viewBox, paths } = SHAPES[shape]
        return (
          <svg
            key={shape + className}
            viewBox={viewBox}
            fill="none"
            className={`absolute h-auto text-heading opacity-35 ${className}`}
          >
            {paths.map((d, i) => (
              <motion.path
                key={i}
                d={d}
                stroke="currentColor"
                strokeWidth={1.75}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={reduceMotion ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, delay: delay + i * 0.15 }}
              />
            ))}
          </svg>
        )
      })}
    </div>
  )
}
