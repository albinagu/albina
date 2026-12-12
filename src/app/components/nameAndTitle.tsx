import {
  HiArrowUpRight,
  HiOutlineBriefcase,
  HiOutlineMapPin,
} from "react-icons/hi2"

export default function NameAndTitle() {
  return (
    <section>
      {/* Space Grotesk's heaviest weight is bold (700) */}
      <h1 className="text-[min(16vw,4.5rem)] lg:text-[5.75rem] leading-[1.05] font-bold mb-5 text-coffee-100">
        Albina Guseynova
      </h1>
      {/* Current work and location side by side; on narrow phones the second wraps below */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
        {/* Where I work now, linking to the company */}
        {/* Same style as the location: coffee icon, then grey text */}
        <div className="flex items-center">
          <HiOutlineBriefcase aria-hidden className="text-coffee-200" />
          <p className="text-sm sm:text-base lg:text-lg pl-1 text-stone-400">
            Web Developer at{" "}
            <a
              href="https://juni.is"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-coffee-100 underline decoration-coffee-300/40 underline-offset-4 transition-colors hover:text-white hover:decoration-coffee-300"
            >
              Júní
              <HiArrowUpRight
                aria-hidden
                className="h-3.5 w-3.5 lg:h-4 lg:w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </p>
        </div>

        <div className="flex items-center">
          <HiOutlineMapPin className="text-coffee-200" />
          <p className="text-sm sm:text-base lg:text-lg pl-1 text-stone-400">
            Reykjavík, Iceland
          </p>
        </div>
      </div>
    </section>
  )
}
