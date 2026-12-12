"use client"

import { useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { HiArrowUp, HiCheck } from "react-icons/hi2"

type Status = "idle" | "sending" | "error"
type Bubble = { id: number; from: "me" | "visitor"; text: string }

const THANKS = "Thanks, got it! I'll get back to you soon."

// A small chat: the visitor's sent messages as bubbles on the right, Albina's
// thank-you reply on the left, and a message box with a round send button at the bottom.
// Messages go to Albina through Netlify Forms. Netlify learns about the form from
// public/__forms.html, and this posts to that file. It only works on the live
// Netlify site, not on the local dev server.
export default function Contact() {
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState<Status>("idle")
  const [bubbles, setBubbles] = useState<Bubble[]>([])
  const [justSent, setJustSent] = useState(false)
  const boxRef = useRef<HTMLTextAreaElement>(null)

  const send = async (form: HTMLFormElement) => {
    const text = message.trim()
    if (!text || status === "sending") return
    setStatus("sending")
    // "bot-field" is a hidden trap: people never fill it in, spam bots do
    const botField = new FormData(form).get("bot-field") ?? ""
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          "form-name": "contact",
          "bot-field": String(botField),
          message: text,
        }).toString(),
      })
      if (!res.ok) throw new Error(`Status ${res.status}`)
      setMessage("")
      // Shrink the box back to its starting size (one line on phones, two on wider screens)
      if (boxRef.current) boxRef.current.style.height = ""
      setStatus("idle")
      setBubbles((b) => [...b, { id: Date.now(), from: "visitor", text }])
      // The send button shows a check mark for a moment
      setJustSent(true)
      setTimeout(() => setJustSent(false), 1600)
      // Albina's thank-you bubble follows shortly after
      setTimeout(
        () =>
          setBubbles((b) => [
            ...b,
            { id: Date.now() + 1, from: "me", text: THANKS },
          ]),
        900,
      )
    } catch {
      setStatus("error")
    }
  }

  return (
    <section>
      <h2 className="flex items-center gap-3 text-[1.75rem] sm:text-3xl font-medium text-coffee-300 mb-5 sm:mb-4">
        {/* Short coffee line in front, so the heading is easy to spot */}
        <span aria-hidden className="h-px w-6 sm:w-8 bg-coffee-300/60" />
        Say hi
      </h2>

      <div className="flex flex-col">
        {/* The conversation. Always on the page (so screen readers announce new bubbles),
            and only takes up space once it has bubbles in it. */}
        <ul
          className="flex flex-col gap-3 [&:not(:empty)]:mb-4"
          aria-live="polite"
        >
          <AnimatePresence initial={false}>
            {bubbles.map(({ id, from, text }) => (
              <motion.li
                key={id}
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className={`max-w-[85%] px-4 py-3 text-base sm:text-lg ${
                  from === "me"
                    ? // Albina's bubbles: glass, on the left
                      "glass-card self-start rounded-2xl rounded-bl-md text-coffee-100"
                    : // The visitor's bubbles: warm coffee, on the right
                      "self-end rounded-2xl rounded-br-md bg-coffee-300/85 text-black whitespace-pre-wrap"
                }`}
              >
                {text}
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {/* The message box */}
        <form
          name="contact"
          onSubmit={(e) => {
            e.preventDefault()
            send(e.currentTarget)
          }}
        >
          {/* Hidden spam trap, see above */}
          <p className="hidden">
            <label>
              Leave this empty:{" "}
              <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </p>

          <label htmlFor="contact-message" className="sr-only">
            Your message
          </label>
          {/* Glass box like the cards; its edge glows warm while someone is typing */}
          <div className="glass-card flex items-end gap-2 rounded-[1.75rem] p-2 pl-5 sm:rounded-3xl sm:p-3 sm:pl-6 transition-shadow duration-500 focus-within:shadow-[0_0_24px_color-mix(in_srgb,var(--color-glow)_30%,transparent)]">
            <textarea
              ref={boxRef}
              id="contact-message"
              name="message"
              required
              rows={1}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value)
                if (status === "error") setStatus("idle")
                // Grow with the text, up to about eight lines
                e.target.style.height = "auto"
                e.target.style.height = `${Math.min(e.target.scrollHeight, 240)}px`
              }}
              onKeyDown={(e) => {
                // Enter sends, Shift + Enter makes a new line, like in chat apps
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault()
                  send(e.currentTarget.form!)
                }
              }}
              placeholder="Write me a message…"
              className="block flex-1 resize-none self-center bg-transparent py-2.5 sm:py-3 sm:min-h-[5.25rem] text-base sm:text-xl text-coffee-100 placeholder:text-stone-500 outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              disabled={status === "sending" || (!message.trim() && !justSent)}
              className="grid h-11 w-11 sm:h-12 sm:w-12 shrink-0 place-items-center rounded-full bg-coffee-300 text-black transition-[filter,scale,opacity] duration-200 hover:brightness-110 hover:scale-105 active:scale-95 disabled:opacity-40 disabled:hover:brightness-100 disabled:hover:scale-100 cursor-pointer disabled:cursor-default"
            >
              {justSent ? (
                <HiCheck className="h-6 w-6" />
              ) : (
                <HiArrowUp
                  className={`h-6 w-6 ${status === "sending" ? "animate-pulse" : ""}`}
                />
              )}
            </button>
          </div>

          <p
            role="status"
            className="mt-2 pl-5 sm:pl-6 text-sm text-stone-400 min-h-[1.25rem]"
          >
            {status === "error" &&
              "Something went wrong. Please try again in a moment."}
          </p>
        </form>
      </div>
    </section>
  )
}
