import { FaLinkedinIn, FaInstagram, FaRegEnvelope } from "react-icons/fa"

import Link from "next/link"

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
    <footer className="pt-10 pb-12 mt-16 sm:mt-24">
      <div className="mx-auto w-full lg:w-2/3 px-4 flex justify-center items-center gap-6">
        {icons.map(({ icon, url, label }) => (
          <Link
            key={url}
            href={url}
            target={url.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={label}
            // Small round liquid glass buttons, matching the cards
            className="glass-card grid place-items-center w-12 h-12 rounded-full text-coffee-100 transition-[filter,scale] duration-200 hover:brightness-125 hover:scale-105 active:scale-95"
          >
            {icon}
          </Link>
        ))}
      </div>
    </footer>
  )
}
