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
  heart: {
    viewBox: "0 0 32 32",
    paths: [
      "M16 27 C6 20, 3 13, 7 8 C11 4, 15 7, 16 11 C17 7, 22 4, 26 8 C30 13, 26 20, 16 27 Z",
    ],
  },
  // Four-pointed star
  sparkle: {
    viewBox: "0 0 32 32",
    paths: [
      "M16 3 C17 12, 20 15, 29 16 C20 17, 17 20, 16 29 C15 20, 12 17, 3 16 C12 15, 15 12, 16 3 Z",
    ],
  },
  // </> for work
  code: {
    viewBox: "0 0 48 32",
    paths: ["M14 6 L4 16 L14 26", "M34 6 L44 16 L34 26", "M27 4 L21 28"],
  },
  // Graduation cap for education
  cap: {
    viewBox: "0 0 48 40",
    paths: [
      "M4 14 L24 6 L44 14 L24 22 Z",
      "M12 18 L12 28 C18 33, 30 33, 36 28 L36 18",
      "M44 14 L44 26",
    ],
  },
  // Speech bubble with three dots, for languages
  bubble: {
    viewBox: "0 0 48 40",
    paths: [
      "M10 6 C6 6, 4 8, 4 12 L4 24 C4 28, 6 30, 10 30 L14 30 L12 37 L22 30 L38 30 C42 30, 44 28, 44 24 L44 12 C44 8, 42 6, 38 6 Z",
      "M16 18 h0.5",
      "M24 18 h0.5",
      "M32 18 h0.5",
    ],
  },
  // Paper plane with a little trail, for the chat
  plane: {
    viewBox: "0 0 48 40",
    paths: [
      "M4 18 L44 4 L32 36 L22 24 Z",
      "M22 24 L44 4",
      "M3 32 C7 34, 11 34, 15 31",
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
            className={`absolute h-auto text-heading opacity-50 ${className}`}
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
