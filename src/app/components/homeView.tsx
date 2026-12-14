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

const small = "text-sm sm:text-base text-stone-400"

const items: DeckItem[] = [
  {
    slug: "experience",
    title: "Experience",
    preview: (
      <span>
        <span className="block text-stone-200">Web Developer</span>
        <span className={small}>Júní · since 2019</span>
      </span>
    ),
    content: <Experience />,
  },
  {
    slug: "education",
    title: "Education",
    preview: (
      <span>
        <span className="block text-stone-200">Computer Science</span>
        <span className={small}>Reykjavík University</span>
      </span>
    ),
    content: <Education />,
  },
  {
    slug: "languages",
    title: "Languages",
    preview: (
      <span className="text-stone-200">
        Hello <span className="text-accent">·</span> Halló{" "}
        <span className="text-accent">·</span> Привет
      </span>
    ),
    content: <Languages />,
  },
  {
    slug: "skills",
    title: "Skills",
    preview: (
      <span className="flex flex-wrap gap-1.5">
        {skills.slice(0, 3).map((s) => (
          <span
            key={s}
            className="rounded-full border border-accent/30 px-2 py-0.5 text-xs sm:text-sm text-stone-300"
          >
            {s}
          </span>
        ))}
      </span>
    ),
    content: <Skills />,
  },
  {
    slug: "gallery",
    title: "Gallery",
    preview: (
      <span>
        <span className="block text-stone-200">Mountains & lakes</span>
        <span className={small}>and hot springs</span>
      </span>
    ),
    content: <Gallery />,
  },
  {
    slug: "say-hi",
    title: "Say hi",
    preview: (
      <span className="self-start rounded-2xl rounded-bl-sm bg-accent/15 border border-accent/25 px-3 py-1.5 text-sm sm:text-base text-stone-200">
        Hi there!
      </span>
    ),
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

      <main className="relative z-10 mx-auto w-full lg:w-2/3 flex-1 px-4 pt-16 sm:pt-20 pb-10">
        <IntroFadeIn>
          <NameAndTitle />
        </IntroFadeIn>
        <div className="mt-10 sm:mt-12">
          <CardDeck items={items} initial={open} />
        </div>
      </main>

      <Footer />
    </div>
  )
}
