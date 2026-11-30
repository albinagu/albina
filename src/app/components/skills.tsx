import { skills } from "../data"
import { FaRegLightbulb } from "react-icons/fa"

// One skill with its bulb. Hovering switches the bulb on:
// caramel glow in light mode, cream in dark.
function Skill({ name, hidden }: { name: string; hidden?: boolean }) {
  return (
    <li aria-hidden={hidden} className="group shrink-0 pr-8 text-lg sm:text-xl">
      <div className="flex items-center whitespace-nowrap transition-colors duration-300 group-hover:text-coffee-700 dark:group-hover:text-coffee-200">
        <FaRegLightbulb className="mr-1.5 shrink-0 text-sm text-coffee-400 transition-[color,scale,filter] duration-300 group-hover:scale-125 group-hover:text-coffee-500 group-hover:drop-shadow-[0_0_5px_rgba(156,115,85,0.7)] dark:text-coffee-200 dark:group-hover:text-coffee-100 dark:group-hover:drop-shadow-[0_0_5px_rgba(232,195,138,0.9)]" />
        {name}
      </div>
    </li>
  )
}

export default function Skills() {
  return (
    <section>
      <h2 className="text-2xl sm:text-3xl text-coffee-700 dark:text-coffee-300 mb-4">
        Skills
      </h2>
      {/* One row that keeps sliding left and pauses on hover.
          The edges fade out so skills drift in and out softly.
          With reduced motion turned on, the row stands still and can be swiped. */}
      <div className="skills-row overflow-hidden motion-reduce:overflow-x-auto py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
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
