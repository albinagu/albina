import Experience from "./experience"
import Education from "./education"
import Skills from "./skills"
import NameAndTitle from "./nameAndTitle"
import Contact from "./contact"
import Footer from "./footer"
import Languages from "./languages"
import Gallery from "./gallery"
import CursorGlow from "./cursorGlow"
import { IntroFadeIn } from "./fadeIn"
import CardDeck, { type DeckItem } from "./cardDeck"
import { skills } from "../data"

// To add a section, give it an entry in `items` below, its slug in SECTION_SLUGS,
// and a doodle in doodles.tsx.

// Each section's address, e.g. albinagu.netlify.app/experience
export const SECTION_SLUGS = [
  "experience",
  "education",
  "languages",
  "skills",
  "gallery",
  "say-hi",
] as const

// The bottom of every card: one short, quiet line
function Preview({ line }: { line: string }) {
  return (
    <span className="block font-mono text-[0.6875rem] sm:text-xs text-zinc-400">
      {line}
    </span>
  )
}

const items: DeckItem[] = [
  {
    slug: "experience",
    title: "Experience",
    preview: <Preview line="Júní · since 2019" />,
    content: <Experience />,
  },
  {
    slug: "education",
    title: "Education",
    preview: <Preview line="Reykjavík University" />,
    content: <Education />,
  },
  {
    slug: "languages",
    title: "Languages",
    preview: <Preview line="EN · IS · RU" />,
    content: <Languages />,
  },
  {
    slug: "skills",
    title: "Skills",
    preview: <Preview line={`${skills.length} skills`} />,
    content: <Skills />,
  },
  {
    slug: "gallery",
    title: "Gallery",
    preview: <Preview line="Mountains & lakes" />,
    content: <Gallery />,
  },
  {
    slug: "say-hi",
    title: "Say hi",
    preview: <Preview line="Send a message" />,
    content: <Contact />,
  },
]

// The whole site on one screen: the name, then a card for each section.
// `open` is the section shown open, when the visitor arrived on its own address.
export default function HomeView({ open }: { open: string | null }) {
  return (
    // "isolate" lets the cursor glow sit above this background but below the content
    <div className="relative isolate flex min-h-svh flex-col overflow-clip bg-page text-white">
      {/* Soft glow that follows the mouse */}
      <CursorGlow />

      <main className="relative z-10 mx-auto flex w-full lg:w-2/3 flex-1 flex-col px-4 pt-10 sm:pt-14 pb-4">
        <IntroFadeIn>
          <NameAndTitle />
        </IntroFadeIn>
        {/* The cards fill whatever height is left, so the whole page fits one screen */}
        <div className="mt-6 sm:mt-8 flex min-h-[260px] flex-1 flex-col">
          <CardDeck items={items} initial={open} />
        </div>
      </main>

      <Footer />
    </div>
  )
}
