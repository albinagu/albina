"use client"
import Experience from "./components/experience"
import Education from "./components/education"
import Skills from "./components/skills"
import NameAndTitle from "./components/nameAndTitle"
import Footer from "./components/footer"
import Decoration from "./components/decoration"
import Languages from "./components/languages"
import Projects from "./components/projects"
import { motion } from "framer-motion"
import Gallery from "./components/gallery"
import ThemeToggle from "./components/themeToggle"
import CursorGlow from "./components/cursorGlow"

// The Projects section is hidden for now. Set to true to show it again.
const SHOW_PROJECTS = false

// A content section below the intro: same spacing everywhere, and a gentle
// fade-in the first time it scrolls into view
const Section = ({
  id,
  children,
}: {
  id: string
  children: React.ReactNode
}) => (
  <section id={id} className="py-12 sm:py-16">
    <motion.div
      className="container mx-auto px-4"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }}
    >
      {children}
    </motion.div>
  </section>
)

export default function Home() {
  return (
    // "isolate" lets the cursor glow sit above this background but below the content
    <div className="relative isolate bg-coffee-50 dark:bg-black dark:text-white min-h-screen">
      {/* Soft glow that follows the mouse */}
      <CursorGlow />

      {/* Decoration at the very top of the page */}
      <Decoration />

      {/* Fixed theme toggle that stays visible while scrolling */}
      {/* On phones it sits in the top-right corner, clear of the name (and of the notch);
          from tablet size up it keeps its original spot */}
      <div className="fixed z-50 top-[max(1rem,env(safe-area-inset-top))] right-4 md:top-20 md:right-10">
        <ThemeToggle />
      </div>

      {/* Intro with name, then the photo gallery.
          Fills exactly the first screen; the gallery is centred in the space under the name.
          Sits above the top wave so the wave never covers the name. */}
      <section
        id="intro"
        className="relative z-10 flex h-screen supports-[height:100svh]:h-svh min-h-[560px] flex-col pt-28 pb-4"
      >
        <motion.div
          className="container mx-auto flex min-h-0 flex-1 flex-col px-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            ease: "easeOut",
            delay: 0.2,
          }}
        >
          <NameAndTitle />
          {/* Introduction text hidden for now. To bring it back, import
              AboutMe from "./components/aboutMe" and render <AboutMe /> here. */}

          <div
            id="gallery"
            className="mt-8 flex min-h-0 flex-1 flex-col justify-center"
          >
            <Gallery showHeading={false} fitToParent />
          </div>
        </motion.div>
      </section>

      {/* Entries in each section sit in glass cards, side by side on wider screens */}
      <Section id="experience">
        <Experience />
      </Section>

      <Section id="education">
        <Education />
      </Section>

      <Section id="languages">
        <Languages />
      </Section>

      <Section id="skills">
        <Skills />
      </Section>

      {SHOW_PROJECTS && (
        <Section id="projects">
          <Projects />
        </Section>
      )}

      <Footer />
    </div>
  )
}
