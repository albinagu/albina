import { HiOutlineMapPin } from "react-icons/hi2"

export default function NameAndTitle() {
  return (
    <section>
      {/* Space Grotesk's heaviest weight is bold (700) */}
      <h1 className="text-5xl min-[360px]:text-6xl lg:text-7xl font-bold mb-5">
        Albina Guseynova
      </h1>
      <p className="text-2xl mb-1">Web Developer</p>
      <div className="flex items-center">
        <HiOutlineMapPin className="text-coffee-400 dark:text-coffee-200" />
        <p className="text-sm pl-1 text-gray-500 dark:text-gray-400">
          Reykjavík, Iceland
        </p>
      </div>
    </section>
  )
}
