import { HiOutlineBriefcase, HiOutlineMapPin } from "react-icons/hi2"

export default function NameAndTitle() {
  return (
    <section>
      {/* Space Grotesk's heaviest weight is bold (700) */}
      {/* Phones: two lines, so the name can be bigger. Wider screens: one line */}
      <h1 className="text-[18.5vw] tracking-tighter sm:tracking-tight leading-[0.95] sm:text-[min(16vw,4.5rem)] sm:leading-[1.05] lg:text-[5.75rem] font-bold mb-5 text-heading">
        Albina <span className="block sm:inline">Guseynova</span>
      </h1>
      {/* Current work and location side by side; on narrow phones the second wraps below */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
        {/* Where I work now, linking to the company */}
        {/* Same style as the location: pink icon, then grey text */}
        <div className="flex items-center">
          <HiOutlineBriefcase aria-hidden className="text-accent" />
          <p className="text-[0.8125rem] sm:text-sm lg:text-base tracking-wide pl-1 text-stone-400">
            Web Developer at{" "}
            <a
              href="https://juni.is"
              target="_blank"
              rel="noopener noreferrer"
              className="text-coffee-100 underline decoration-accent/50 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              Júní
            </a>
          </p>
        </div>

        <div className="flex items-center">
          <HiOutlineMapPin className="text-accent" />
          <p className="text-[0.8125rem] sm:text-sm lg:text-base tracking-wide pl-1 text-stone-400">
            Reykjavík, Iceland
          </p>
        </div>
      </div>
    </section>
  )
}
