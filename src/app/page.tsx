import Experience from "./components/experience"
import Education from "./components/education"
import Skills from "./components/skills"
import NameAndTitle from "./components/nameAndTitle"
import Contact from "./components/contact"
import Footer from "./components/footer"
// import Decoration from "./components/decoration"
import Languages from "./components/languages"
import { IntroFadeIn, ScrollFadeIn } from "./components/fadeIn"
import Gallery from "./components/gallery"
import BackgroundWord from "./components/backgroundWord"
import CursorGlow from "./components/cursorGlow"
import dynamic from "next/dynamic"

// Loaded only when shown, so the hidden section isn't sent to visitors
const Projects = dynamic(() => import("./components/projects"))

// Rebuild the page once a day so the job durations in Experience stay current
export const revalidate = 86400

// Hand-drawn doodles (components/doodles.tsx) are switched off for now.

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
  <section id={id} className="relative isolate py-24 sm:py-56">
    {/* Big faint section name sliding behind the content */}
    <BackgroundWord word={id} />
    <ScrollFadeIn className="mx-auto w-full lg:w-2/3 px-4">
      {children}
    </ScrollFadeIn>
  </section>
)

export default function Home() {
  return (
    // "isolate" lets the cursor glow sit above this background but below the content
    <div className="relative isolate bg-page text-white min-h-screen">
      {/* Soft glow that follows the mouse */}
      <CursorGlow />

      {/* Decoration at the very top of the page (hidden for now, to try the page without it) */}
      {/* <Decoration /> */}

      {/* Intro with name, then the photo gallery.
          Fills exactly the first screen; the gallery is centred in the space under the name.
          Sits above the top wave so the wave never covers the name. */}
      <section
        id="intro"
        className="relative z-10 flex h-screen supports-[height:100svh]:h-svh min-h-[560px] flex-col pt-16 sm:pt-20 pb-4"
      >
        <IntroFadeIn className="mx-auto w-full lg:w-2/3 flex min-h-0 flex-1 flex-col px-4">
          <NameAndTitle />
          {/* Introduction text hidden for now. To bring it back, import
              AboutMe from "./components/aboutMe" and render <AboutMe /> here. */}

          <div
            id="gallery"
            className="mt-6 sm:mt-8 flex min-h-0 flex-1 flex-col justify-center"
          >
            <Gallery showHeading={false} fitToParent />
          </div>
        </IntroFadeIn>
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

      {/* A message box so visitors can write to me */}
      <Section id="contact">
        <Contact />
      </Section>

      <Footer />
    </div>
  )
}
