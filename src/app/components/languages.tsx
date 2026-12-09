"use client"

import { useEffect, useState } from "react"
import { useReducedMotion } from "framer-motion"

const languages = [
  { name: "English", level: "Professional", greeting: "Hello" },
  { name: "Icelandic", level: "Professional", greeting: "Halló" },
  { name: "Russian", level: "Native", greeting: "Привет" },
]

const TYPE_MS = 120 // per letter typed
const DELETE_MS = 60 // per letter deleted
const HOLD_MS = 2800 // how long a full greeting stays
const PAUSE_MS = 350 // pause before typing the next one

// A greeting types itself out in each language in turn. The language names
// underneath follow along, and clicking one jumps straight to its greeting.
export default function Languages() {
  const reduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [typed, setTyped] = useState("")
  const [deleting, setDeleting] = useState(false)

  const word = languages[index].greeting

  useEffect(() => {
    if (reduceMotion) return
    let delay = deleting ? DELETE_MS : TYPE_MS
    if (!deleting && typed === word) delay = HOLD_MS
    if (deleting && typed === "") delay = PAUSE_MS

    const timer = setTimeout(() => {
      if (!deleting && typed === word) setDeleting(true)
      else if (deleting && typed === "") {
        setDeleting(false)
        setIndex((i) => (i + 1) % languages.length)
      } else
        setTyped(
          deleting
            ? word.slice(0, typed.length - 1)
            : word.slice(0, typed.length + 1),
        )
    }, delay)
    return () => clearTimeout(timer)
  }, [typed, deleting, word, reduceMotion])

  const jumpTo = (i: number) => {
    setIndex(i)
    setTyped("")
    setDeleting(false)
  }

  return (
    <section>
      <h2 className="flex items-center gap-3 text-[1.75rem] sm:text-3xl font-medium text-coffee-300 mb-5 sm:mb-4">
        {/* Short coffee line in front, so the heading is easy to spot */}
        <span aria-hidden className="h-px w-6 sm:w-8 bg-coffee-300/60" />
        Languages
      </h2>

      {/* Plain list for screen readers; the typing greeting is decorative */}
      <ul className="sr-only">
        {languages.map(({ name, level }) => (
          <li key={name}>
            {name}: {level}
          </li>
        ))}
      </ul>

      <div aria-hidden>
        {/* The greeting types itself out above the cards, lined up with the heading */}
        <p className="mb-6 sm:mb-8 text-4xl sm:text-6xl min-h-[1.2em]">
          {/* Warm cream-to-latte gradient, echoing the wave at the top */}
          <span className="bg-gradient-to-r from-coffee-50 to-coffee-200 bg-clip-text text-transparent">
            {reduceMotion ? word : typed}
          </span>
          <span className="ml-1 inline-block w-[3px] h-[0.85em] align-[-0.08em] bg-coffee-300 animate-pulse motion-reduce:hidden" />
        </p>

        {/* The same cards as before; the one being greeted in is highlighted */}
        <div className="grid gap-4 sm:grid-cols-3 text-lg sm:text-xl">
          {languages.map(({ name, level }, i) => (
            <div
              key={name}
              // On phones only the language being greeted shows, fading in as it changes
              className={`relative ${i === index ? "max-sm:animate-[lang-fade_0.5s_ease-out]" : "max-sm:hidden"}`}
            >
              {/* Each card's warm glow fades in and out in place (fading opacity is
                  smoother than animating the shadow). It sits outside the card
                  because the card clips anything inside its edges. */}
              <div
                aria-hidden
                className={`pointer-events-none absolute inset-0 rounded-2xl shadow-[0_0_30px_color-mix(in_srgb,var(--color-glow)_24%,transparent)] transition-opacity duration-1000 ease-in-out ${
                  i === index ? "opacity-100" : "opacity-0"
                }`}
              />
              <button
                type="button"
                tabIndex={-1}
                onClick={() => jumpTo(i)}
                className={`glass-card relative h-full w-full p-5 cursor-pointer text-left transition-[color,opacity] duration-1000 ease-in-out ${
                  i === index ? "text-white" : "opacity-75 hover:opacity-90"
                }`}
              >
                <span className="relative">
                  {name}
                  <span className="block text-sm sm:text-base text-stone-400">
                    {level}
                  </span>
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
