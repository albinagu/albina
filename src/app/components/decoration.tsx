"use client"

import { motion } from "framer-motion"

export default function Decoration() {
  return (
    // Kept low and half see-through, so it reads as a warm glow rather than a shape.
    // On phones the wave is drawn 1.5× as wide and clipped, so fewer, wider curves show
    <div className="absolute top-0 left-0 w-full overflow-hidden pointer-events-none opacity-50">
      <motion.svg
        className="block -ml-[50%] sm:ml-0 w-[150%] max-w-none h-[150px] sm:w-full sm:h-[max(150px,11vw)]"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
      >
        <defs>
          <motion.linearGradient
            id="gradientWave"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
            initial={{ x1: "0%", x2: "100%" }}
            animate={{
              x1: ["0%", "30%", "0%"],
              x2: ["100%", "150%", "100%"],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <stop
              offset="0%"
              style={{ stopColor: "var(--color-coffee-900)", stopOpacity: 0 }}
            />
            <stop
              offset="90%"
              style={{ stopColor: "var(--color-coffee-300)", stopOpacity: 1 }}
            />
          </motion.linearGradient>
        </defs>

        <path
          fill="url(#gradientWave)"
          d="M1440,40 C1260,80 1080,0 900,60 C720,120 540,40 360,80 C180,120 0,60 0,60 L0,0 L1440,0 Z"
        />
      </motion.svg>
    </div>
  )
}
