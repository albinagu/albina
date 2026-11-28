"use client"
import Experience from "./components/experience"
import Education from "./components/education"
import Skills from "./components/skills"
import NameAndTitle from "./components/nameAndTitle"
import Footer from "./components/footer"
import Decoration from "./components/decoration"
import AboutMe from "./components/aboutMe"
import Languages from "./components/languages"
import Projects from "./components/projects"
import { motion } from "framer-motion"
import Gallery from "./components/gallery"
import ThemeToggle from "./components/themeToggle"
import CursorGlow from "./components/cursorGlow"

// Reusable scroll indicator component
const ScrollIndicator = ({ targetId }: { targetId: string }) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className="absolute bottom-10 left-0 right-0 flex justify-center">
      <div
        className="animate-bounce cursor-pointer"
        onClick={() => scrollToSection(targetId)}
        aria-label={`Scroll to ${targetId} section`}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            scrollToSection(targetId)
          }
        }}
      >
        <svg
          className="w-6 h-6 text-coffee-500 dark:text-coffee-300 hover:text-coffee-700 dark:hover:text-coffee-100 transition-colors"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </div>
  )
}

export default function Home() {
  return (
    // "isolate" lets the cursor glow sit above this background but below the content
    <div className="relative isolate bg-coffee-50 dark:bg-black dark:text-white min-h-screen">
      {/* Soft glow that follows the mouse */}
      <CursorGlow />

      {/* Decoration at the very top of the page */}
      <Decoration />

      {/* Fixed theme toggle that stays visible while scrolling */}
      <div className="fixed top-20 right-10 z-50">
        <ThemeToggle />
      </div>

      {/* Section 1: Intro with name and about */}
      <section
        id="intro"
        className="relative min-h-screen flex flex-col justify-center items-center"
      >
        <motion.div
          className="container mx-auto px-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            ease: "easeOut",
            delay: 0.2,
          }}
        >
          <div className="grid lg:grid-cols-3 grid-cols-1 gap-10">
            <NameAndTitle />
            <div className="lg:col-span-2">
              <AboutMe />
            </div>
          </div>

          {/* Scroll indicator */}
          <ScrollIndicator targetId="experience" />
        </motion.div>
      </section>

      {/* Section 2: Experience and education */}
      <section
        id="experience"
        className="min-h-screen flex items-center justify-center py-20 relative"
      >
        <motion.div
          className="container mx-auto px-4"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <Experience />
            <Education />
            <Languages />
          </div>
        </motion.div>
        <ScrollIndicator targetId="projects" />
      </section>

      {/* Section 3: Projects */}
      <section
        id="projects"
        className="min-h-screen flex items-center justify-center py-20 relative"
      >
        <motion.div
          className="container mx-auto px-4 w-full"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <Projects />
        </motion.div>
        <ScrollIndicator targetId="skills" />
      </section>

      {/* Section 4: Skills */}
      <section
        id="skills"
        className="min-h-screen flex items-center justify-center py-20 relative"
      >
        <motion.div
          className="container mx-auto px-4"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <Skills />
        </motion.div>
        <ScrollIndicator targetId="gallery" />
      </section>

      {/* Section 5: Gallery */}
      <section
        id="gallery"
        className="min-h-screen flex items-center justify-center py-20"
      >
        <motion.div
          className="container mx-auto px-4"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <Gallery />
        </motion.div>
      </section>

      <Footer />
    </div>
  )
}
