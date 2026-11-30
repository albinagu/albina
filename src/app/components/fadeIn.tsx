"use client"

import { motion } from "framer-motion"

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

// Sections below the intro rise and fade in the first time they scroll into view
export function ScrollFadeIn({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }}
    >
      {children}
    </motion.div>
  )
}
