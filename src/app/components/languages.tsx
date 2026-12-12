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
const PAUSE_MS = 900 // typing dots show for this long before the next greeting

// Styled like the "Say hi" chat: a greeting types itself out in one of Albina's glass chat
// bubbles, in each language in turn, with the same bouncing typing dots between words.
// A small caption under the bubble names the language and level.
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

  const current = languages[index]
  const shown = reduceMotion ? word : typed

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

      <div aria-hidden className="flex flex-col items-start">
        {/* The greeting, in a chat bubble like Albina's replies in "Say hi" */}
        <div className="glass-card rounded-2xl rounded-bl-md px-5 py-3.5 sm:px-6 sm:py-4 min-h-[3.75rem] sm:min-h-[4.25rem] flex items-center">
          {shown ? (
            <p className="text-lg sm:text-xl text-coffee-100">
              {shown}
              <span className="ml-0.5 inline-block w-0.5 h-[1em] align-[-0.08em] bg-coffee-300 animate-pulse motion-reduce:hidden" />
            </p>
          ) : (
            // Between greetings: the same typing dots as the chat
            <span className="flex items-center gap-1.5">
              {[0, 150, 300].map((delay) => (
                <span
                  key={delay}
                  className="h-2.5 w-2.5 rounded-full bg-coffee-200/80 animate-bounce"
                  style={{ animationDelay: `${delay}ms` }}
                />
              ))}
            </span>
          )}
        </div>
        {/* Small caption under the bubble, like a chat's sender line */}
        <p className="mt-2 pl-2 text-sm sm:text-base text-stone-400">
          {current.name} · {current.level}
        </p>
      </div>
    </section>
  )
}
