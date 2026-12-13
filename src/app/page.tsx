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
import Doodles, { type DoodleItem } from "./components/doodles"
import BackgroundWord from "./components/backgroundWord"
import CursorGlow from "./components/cursorGlow"
import dynamic from "next/dynamic"

// Loaded only when shown, so the hidden section isn't sent to visitors
const Projects = dynamic(() => import("./components/projects"))

// Rebuild the page once a day so the job durations in Experience stay current
export const revalidate = 86400

// The Projects section is hidden for now. Set to true to show it again.
const SHOW_PROJECTS = false

// Where the hand-drawn doodles sit in each section. Scattered by hand (not truly
// random, so they never jump around between visits or cover the content), each
// one tilted a little. Mostly in the empty space above and below the content.
const SECTION_DOODLES: Record<string, DoodleItem[]> = {
  experience: [
    {
      shape: "code",
      className:
        "top-14 right-8 w-10 -rotate-12 sm:top-36 sm:right-[12%] sm:w-14",
    },
    {
      shape: "sparkle",
      className:
        "bottom-4 left-[40%] w-6 rotate-[18deg] sm:bottom-20 sm:left-[46%] sm:w-8",
    },
  ],
  education: [
    {
      shape: "cap",
      className:
        "top-6 right-[24%] w-11 rotate-[14deg] sm:top-24 sm:right-[32%] sm:w-14",
    },
    {
      shape: "sparkle",
      className:
        "bottom-12 right-5 w-5 -rotate-12 sm:bottom-28 sm:right-2 sm:w-7",
    },
  ],
  languages: [
    {
      shape: "bubble",
      className:
        "top-12 left-[58%] w-11 -rotate-[8deg] sm:top-28 sm:left-[62%] sm:w-14",
    },
    {
      shape: "squiggle",
      className:
        "bottom-6 right-[14%] w-12 -rotate-6 sm:bottom-24 sm:right-[26%] sm:w-16",
    },
  ],
  skills: [
    {
      shape: "sparkle",
      className:
        "top-8 left-[22%] w-7 rotate-[20deg] sm:top-32 sm:left-[36%] sm:w-9",
    },
    {
      shape: "heart",
      className:
        "bottom-10 right-[38%] w-6 -rotate-[15deg] sm:bottom-24 sm:w-8",
    },
  ],
  contact: [
    {
      shape: "plane",
      className:
        "top-14 right-6 w-12 -rotate-[10deg] sm:top-36 sm:right-[10%] sm:w-16",
    },
    {
      shape: "heart",
      className:
        "bottom-6 left-[30%] w-7 rotate-12 sm:bottom-20 sm:left-[20%] sm:w-9",
    },
  ],
}

const INTRO_DOODLES: DoodleItem[] = [
  // Coffee cup next to the name
  {
    shape: "cup",
    className:
      "top-[3.25rem] right-4 w-10 rotate-[10deg] sm:top-16 sm:right-10 sm:w-14",
    delay: 0.6,
  },
  // Curly arrow towards the photos (no room beside the wheel on phones)
  {
    shape: "arrow",
    className: "hidden sm:block top-[42%] left-6 w-24 -rotate-[8deg] lg:left-0",
    delay: 1,
  },
  // A few more around the wheel: above it on phones, beside it on wider screens
  {
    shape: "sparkle",
    className:
      "top-[30%] left-[8%] w-6 rotate-12 sm:top-[34%] sm:left-[20%] sm:w-8",
    delay: 1.2,
  },
  {
    shape: "sparkle",
    className:
      "top-[33%] right-[14%] w-4 -rotate-12 sm:top-[44%] sm:right-[16%] sm:w-6",
    delay: 1.6,
  },
  {
    shape: "squiggle",
    className:
      "bottom-[5%] left-[26%] w-12 -rotate-6 sm:bottom-[9%] sm:left-[24%] sm:w-16",
    delay: 1.8,
  },
  // Heart by the wheel (below it on phones)
  {
    shape: "heart",
    className:
      "bottom-[3%] right-6 w-7 -rotate-[14deg] sm:bottom-[12%] sm:right-16 sm:w-9",
    delay: 1.4,
  },
]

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
    {/* Small hand-drawn cream doodles */}
    <Doodles items={SECTION_DOODLES[id] ?? []} />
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
        {/* Small hand-drawn cream doodles around the name and photos */}
        <Doodles items={INTRO_DOODLES} />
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
