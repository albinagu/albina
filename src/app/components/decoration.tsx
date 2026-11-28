import { motion } from "framer-motion"

export default function Decoration() {
  return (
    <motion.svg
      className="top-0 left-0 w-full"
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      style={{ height: "max(140px, 10.5vw)", position: "absolute" }}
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
            stopColor: ["#2E1D13", "#B8906F"],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <stop offset="0%" style={{ stopColor: "#2E1D13", stopOpacity: 0 }} />
          <stop offset="90%" style={{ stopColor: "#B8906F", stopOpacity: 1 }} />
        </motion.linearGradient>
      </defs>

      <path
        fill="url(#gradientWave)"
        d="M1440,40 C1260,80 1080,0 900,60 C720,120 540,40 360,80 C180,120 0,60 0,60 L0,0 L1440,0 Z"
      />
    </motion.svg>
  )
}
