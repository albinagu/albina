import { FaLinkedinIn, FaInstagram, FaRegEnvelope } from "react-icons/fa"

import Link from "next/link"

export default function Footer() {
  const icons = [
    {
      icon: <FaLinkedinIn className="w-4 h-4" />,
      url: "https://www.linkedin.com/in/albina-guseynova-74104b137/",
      label: "LinkedIn",
    },
    {
      icon: <FaRegEnvelope className="w-4 h-4" />,
      url: "mailto:gsnvalbina@gmail.com",
      label: "Email",
    },
    {
      icon: <FaInstagram className="w-4 h-4" />,
      url: "https://www.instagram.com/albinaguseynova",
      label: "Instagram",
    },
  ]

  return (
    <footer className="bg-coffee-950 py-5 mt-12 sm:mt-16">
      <div className="container mx-auto px-4 flex justify-center items-center gap-4">
        {icons.map(({ icon, url, label }) => (
          <Link
            key={url}
            href={url}
            target={url.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={label}
            className="grid place-items-center w-10 h-10 rounded-full bg-gradient-to-br from-coffee-400 to-coffee-700 text-white shadow-lg shadow-black/40 ring-1 ring-white/10 transition-all duration-200 hover:brightness-110 active:scale-95"
          >
            {icon}
          </Link>
        ))}
      </div>
    </footer>
  )
}
