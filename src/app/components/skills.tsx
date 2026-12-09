import { skills } from "../data"
import { FaRegLightbulb } from "react-icons/fa"

// One skill with its bulb. Hovering switches the bulb on:
// caramel glow in light mode, cream in dark.
function Skill({ name, hidden }: { name: string; hidden?: boolean }) {
  return (
    <li aria-hidden={hidden} className="group shrink-0 pr-8 text-lg sm:text-xl">
      <div className="flex items-center whitespace-nowrap transition-colors duration-300 group-hover:text-coffee-200">
        <FaRegLightbulb className="mr-1.5 shrink-0 text-sm transition-[color,scale,filter] duration-300 group-hover:scale-125 text-coffee-200 group-hover:text-coffee-100 group-hover:drop-shadow-[0_0_5px_color-mix(in_srgb,var(--color-glow)_90%,transparent)]" />
        {name}
      </div>
    </li>
  )
}

export default function Skills() {
  return (
    <section>
      <h2 className="flex items-center gap-3 text-[1.75rem] sm:text-3xl font-medium text-coffee-300 mb-5 sm:mb-4">
        {/* Short coffee line in front, so the heading is easy to spot */}
        <span aria-hidden className="h-px w-6 sm:w-8 bg-coffee-300/60" />
        Skills
      </h2>
      {/* One row that keeps sliding left and pauses on hover.
          The edges fade out so skills drift in and out softly.
          With reduced motion turned on, the row stands still and can be swiped. */}
      <div className="skills-row overflow-hidden motion-reduce:overflow-x-auto py-2 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        {/* The list is shown twice in a row so the loop has no visible jump;
            screen readers only hear the first copy */}
        <ul className="skills-marquee flex w-max">
          {skills.map((skill) => (
            <Skill key={skill} name={skill} />
          ))}
          {skills.map((skill) => (
            <Skill key={`copy-${skill}`} name={skill} hidden />
          ))}
        </ul>
      </div>
    </section>
  )
}
