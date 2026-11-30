import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

const SIZE = 240 // diameter of the glow in pixels

// A soft, blurry coffee-coloured light that trails behind the mouse.
// Only on devices with a mouse, and off for visitors who prefer less motion.
export default function CursorGlow() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  // The spring makes the glow drift after the cursor instead of sticking to it
  const x = useSpring(mouseX, { stiffness: 110, damping: 20, mass: 0.6 })
  const y = useSpring(mouseY, { stiffness: 110, damping: 20, mass: 0.6 })

  useEffect(() => {
    const query = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    )
    const update = () => setEnabled(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    if (!enabled) return

    let first = true
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      mouseX.set(e.clientX - SIZE / 2)
      mouseY.set(e.clientY - SIZE / 2)
      // Start right under the cursor rather than sliding in from the corner
      if (first) {
        x.jump(mouseX.get())
        y.jump(mouseY.get())
        first = false
      }
      setVisible(true)
    }
    const onLeave = () => setVisible(false)

    window.addEventListener("pointermove", onMove)
    document.documentElement.addEventListener("mouseleave", onLeave)
    return () => {
      window.removeEventListener("pointermove", onMove)
      document.documentElement.removeEventListener("mouseleave", onLeave)
    }
  }, [enabled, mouseX, mouseY, x, y])

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 -z-10 opacity-0"
      style={{ width: SIZE, height: SIZE, x, y }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* The glow itself; its strength is tuned per theme */}
      <div className="h-full w-full rounded-full blur-2xl bg-[radial-gradient(circle,#a9876c_0%,rgba(169,135,108,0.55)_38%,transparent_68%)] dark:bg-[radial-gradient(circle,#4a3022_0%,rgba(58,38,26,0.7)_38%,transparent_68%)] opacity-55 dark:opacity-100" />
    </motion.div>
  )
}
