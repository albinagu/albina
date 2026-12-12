import { HiOutlineMapPin } from "react-icons/hi2"

export default function NameAndTitle() {
  return (
    <section>
      {/* Space Grotesk's heaviest weight is bold (700) */}
      <h1 className="text-[min(16vw,4.5rem)] lg:text-[5.75rem] leading-[1.05] font-bold mb-5 text-coffee-100">
        Albina Guseynova
      </h1>
      <p className="flex items-center gap-3 text-2xl sm:text-3xl mb-1 text-coffee-300">
        {/* Same short coffee line as the section headings */}
        <span aria-hidden className="h-px w-6 sm:w-8 bg-coffee-300/60" />
        Web Developer
      </p>
      <div className="flex items-center">
        <HiOutlineMapPin className="text-coffee-200" />
        <p className="text-sm sm:text-base pl-1 text-stone-400">
          Reykjavík, Iceland
        </p>
      </div>
    </section>
  )
}
