import { skills } from "../data"
import { FaRegLightbulb } from "react-icons/fa"

export default function Skills() {
  return (
    <section>
      <h2 className="text-2xl font-semibold text-coffee-700 dark:text-coffee-300 mb-4">
        Main skills
      </h2>
      <ul className="grid sm:grid-cols-3 grid-cols-2 sm:text-lg">
        {skills.map((skill) => (
          <li key={skill} className="group pb-2">
            {/* items-start keeps the bulb next to the first line when a long skill wraps */}
            <div className="flex items-start transition-colors duration-300 group-hover:text-coffee-700 dark:group-hover:text-coffee-200">
              {/* Hovering a skill switches its bulb on: caramel glow in light mode, cream in dark */}
              <FaRegLightbulb className="mt-1.5 mr-1 shrink-0 text-xs text-coffee-400 transition-[color,transform,filter] duration-300 group-hover:scale-125 group-hover:text-coffee-500 group-hover:drop-shadow-[0_0_5px_rgba(156,115,85,0.7)] sm:mt-2 dark:text-coffee-200 dark:group-hover:text-coffee-100 dark:group-hover:drop-shadow-[0_0_5px_rgba(232,195,138,0.9)]" />
              {skill}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
