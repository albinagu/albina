"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"

// Client-side fade-ins, so the page itself can stay a server component
// and its text is sent as plain HTML instead of JavaScript.

// The intro slides down and fades in as soon as the page loads
export function IntroFadeIn({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
    >
      {children}
    </motion.div>
  )
}

// Sections below the intro appear in steps the first time they scroll into view:
// the heading rises in first, then the cards under it (styles in globals.css, ".reveal")
export function ScrollFadeIn({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const shown = useInView(ref, { once: true, amount: 0.15 })
  return (
    <div
      ref={ref}
      className={`reveal ${className ?? ""}`}
      data-shown={shown || undefined}
    >
      {children}
    </div>
  )
}
