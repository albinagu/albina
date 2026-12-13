import { HiOutlineBriefcase, HiOutlineMapPin } from "react-icons/hi2"

export default function NameAndTitle() {
  return (
    <section>
      {/* Only the first name is shown, big. The surname is there only for screen
          readers and search engines */}
      <h1 className="text-[26vw] sm:text-[min(20vw,6.5rem)] lg:text-[8rem] leading-[0.9] tracking-tight font-medium mb-5 text-heading">
        Albína <span className="sr-only">Guseynova</span>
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
