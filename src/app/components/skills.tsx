import { skills } from "../data"
import { FaRegLightbulb } from "react-icons/fa"
import SectionHeading from "./sectionHeading"

// One skill, with a bulb on the bright rows. Hovering switches the bulb on.
function Skill({
  name,
  hidden,
  bulb,
}: {
  name: string
  hidden?: boolean
  bulb?: boolean
}) {
  return (
    <li aria-hidden={hidden} className="group shrink-0 pr-8">
      <div className="flex items-center whitespace-nowrap transition-colors duration-300 group-hover:text-ink-200">
        {bulb && (
          <FaRegLightbulb className="mr-1.5 shrink-0 text-[0.6em] transition-[color,scale,filter] duration-300 group-hover:scale-125 text-accent group-hover:drop-shadow-[0_0_5px_color-mix(in_srgb,var(--color-accent)_90%,transparent)]" />
        )}
        {name}
      </div>
    </li>
  )
}

// The open Skills page is filled with rows of skills drifting past each other.
// Every row starts at a different skill, every other row goes the other way, and
// each has its own speed. Most rows are dim and plain, like a texture in the
// background; every third row is larger and bright, with bulbs, so the page stays calm.
const ROWS = [
  { offset: 0, seconds: 210 },
  { offset: 9, seconds: 285, reverse: true },
  { offset: 4, seconds: 180 },
  { offset: 17, seconds: 255, reverse: true },
  { offset: 12, seconds: 330 },
  { offset: 22, seconds: 195, reverse: true },
  { offset: 6, seconds: 270 },
  { offset: 14, seconds: 225, reverse: true },
  { offset: 2, seconds: 300 },
  { offset: 19, seconds: 200, reverse: true },
  { offset: 10, seconds: 260 },
  { offset: 25, seconds: 315, reverse: true },
]
const isBright = (r: number) => r % 3 === 1

// The skills list started at a given skill, wrapping round to the start
const startingAt = (offset: number) => [
  ...skills.slice(offset % skills.length),
  ...skills.slice(0, offset % skills.length),
]

export default function Skills() {
  return (
    <section>
      <SectionHeading>Skills</SectionHeading>
      {/* Rows that keep sliding and pause on hover. The edges fade out so skills
          drift in and out softly. With reduced motion turned on, the rows stand
          still and can be swiped. */}
      {/* The rows are spread over the whole open page, top to bottom, so it is full of skills */}
      <div className="flex min-h-[calc(100svh-13rem)] sm:min-h-[calc(100svh-17rem)] flex-col justify-between gap-3 sm:gap-4 -mx-4 sm:mx-0 [mask-image:linear-gradient(to_bottom,transparent,black_6%,black_94%,transparent)]">
        {ROWS.map((row, r) => {
          const list = startingAt(row.offset)
          const bright = isBright(r)
          return (
            <div
              key={r}
              // Screen readers hear the list once, from the first bright row
              aria-hidden={!bright || r > 1}
              className={`skills-row overflow-hidden motion-reduce:overflow-x-auto py-1 [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)] ${
                bright
                  ? "text-lg sm:text-xl"
                  : "text-sm sm:text-base text-zinc-500/60 transition-colors duration-500 hover:text-zinc-300"
              }`}
            >
              {/* The list is shown twice in a row so the loop has no visible jump */}
              <ul
                className={`skills-marquee flex w-max ${row.reverse ? "skills-marquee--reverse" : ""}`}
                style={{ animationDuration: `${row.seconds}s` }}
              >
                {list.map((skill) => (
                  <Skill key={skill} name={skill} bulb={bright} />
                ))}
                {list.map((skill) => (
                  <Skill
                    key={`copy-${skill}`}
                    name={skill}
                    bulb={bright}
                    hidden
                  />
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </section>
  )
}
