"use client"

import { useRef } from "react"
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion"

// A huge, faint word behind a section that slides sideways as the section
// scrolls past (right to left on the way down).
export default function BackgroundWord({ word }: { word: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  // 0 when the section's top enters the bottom of the screen, 1 when its bottom leaves the top
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const x = useTransform(scrollYProgress, [0, 1], ["10%", "-15%"])

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none select-none absolute inset-0 -z-10 overflow-hidden"
    >
      <motion.span
        className="absolute top-4 sm:top-8 left-0 whitespace-nowrap font-bold uppercase leading-none tracking-tight text-[22vw] sm:text-[16vw] lg:text-[11vw] text-accent/[0.08] sm:text-accent/[0.05]"
        style={reduceMotion ? undefined : { x, willChange: "transform" }}
      >
        {word}
      </motion.span>
    </div>
  )
}
