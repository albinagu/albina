import { FaLinkedinIn, FaInstagram, FaRegEnvelope } from "react-icons/fa"

import Link from "next/link"

import BackgroundWord from "./backgroundWord"

export default function Footer() {
  const icons = [
    {
      icon: <FaLinkedinIn className="w-5 h-5" />,
      url: "https://www.linkedin.com/in/albina-guseynova-74104b137/",
      label: "LinkedIn",
    },
    {
      icon: <FaRegEnvelope className="w-5 h-5" />,
      url: "mailto:gsnvalbina@gmail.com",
      label: "Email",
    },
    {
      icon: <FaInstagram className="w-5 h-5" />,
      url: "https://www.instagram.com/albinaguseynova",
      label: "Instagram",
    },
  ]

  return (
    <footer>
      {/* Same spacing as the sections, so the name and icons sit like a section word and its heading */}
      <div className="relative isolate overflow-hidden pt-32 sm:pt-56 pb-12">
        {/* Big faint name above the icons, sliding like the section background words */}
        <BackgroundWord word="Albina" />
        <div className="mx-auto w-full lg:w-2/3 px-4 flex justify-center items-center gap-6">
          {icons.map(({ icon, url, label }) => (
            <Link
              key={url}
              href={url}
              target={url.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
              // Small liquid glass buttons with the same rounded corners as the cards
              className="glass-card grid place-items-center w-12 h-12 text-coffee-100 transition-[filter,scale] duration-200 hover:brightness-125 hover:scale-105 active:scale-95"
            >
              {icon}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}
