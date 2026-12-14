import { HiOutlineBriefcase, HiOutlineMapPin } from "react-icons/hi2"

export default function NameAndTitle() {
  return (
    <section>
      {/* Full name on one line, sized to the screen width so it always fits, which
          leaves the cards more room below */}
      <h1 className="whitespace-nowrap text-[10.2vw] sm:text-[min(10vw,5rem)] lg:text-[min(6rem,7vw)] leading-none tracking-tight font-medium mb-4 text-heading">
        Albína Guseynova
      </h1>
      {/* Current work and location side by side; on narrow phones the second wraps below */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
        {/* Where I work now, linking to the company */}
        {/* Same style as the location: accent icon, then grey text */}
        <div className="flex items-center">
          <HiOutlineBriefcase aria-hidden className="text-accent" />
          <p className="font-mono text-xs sm:text-[0.8125rem] lg:text-sm pl-1 text-zinc-400">
            Web Developer at{" "}
            <a
              href="https://juni.is"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-100 underline decoration-accent/50 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              Júní
            </a>
          </p>
        </div>

        <div className="flex items-center">
          <HiOutlineMapPin className="text-accent" />
          <p className="font-mono text-xs sm:text-[0.8125rem] lg:text-sm pl-1 text-zinc-400">
            Reykjavík, Iceland
          </p>
        </div>
      </div>
    </section>
  )
}
