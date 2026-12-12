"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { HiArrowUp, HiCheck } from "react-icons/hi2"

type Status = "idle" | "sending" | "error"
// "message": the box takes a message. "email": after a message, the box asks for an email.
type Step = "message" | "email"
type Bubble = { id: number; from: "me" | "visitor"; text: string }

const ASK_EMAIL =
  "Thanks, got it! Want me to write back? Leave your email below, or skip."
const GOT_EMAIL = "Perfect, I'll get back to you soon ☕"
const SKIPPED = "No problem, thanks for saying hi!"

// A simple check that an email looks right (something@something.something)
const looksLikeEmail = (value: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

// A small chat. The visitor writes a message; it is sent straight away and shows as a
// bubble on the right. Albina's bubble then asks for an email so she can reply, and the
// same box takes it (or the visitor skips). The email is sent as a second submission
// together with the message, so the message arrives even if they leave without answering.
// Messages go to Albina through Netlify Forms. Netlify learns about the form from
// public/__forms.html, and this posts to that file. Only the live Netlify site really
// sends; on the local dev server sending is only pretended (see post below).
export default function Contact() {
  const [draft, setDraft] = useState("")
  const [step, setStep] = useState<Step>("message")
  const [lastMessage, setLastMessage] = useState("")
  const [status, setStatus] = useState<Status>("idle")
  const [emailError, setEmailError] = useState(false)
  const [bubbles, setBubbles] = useState<Bubble[]>([])
  const [justSent, setJustSent] = useState(false)
  const boxRef = useRef<HTMLTextAreaElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  // How many of Albina's replies are still being "typed": while any are, three dots bounce
  const [pendingReplies, setPendingReplies] = useState(0)
  const typing = pendingReplies > 0
  const reduceMotion = useReducedMotion()

  // Adds a bubble. Albina's replies come after a short "typing…" moment, like a real chat
  const addBubble = (from: Bubble["from"], text: string, delay = 0) => {
    const add = () =>
      setBubbles((b) => [...b, { id: Date.now() + Math.random(), from, text }])
    if (!delay) return add()
    setPendingReplies((n) => n + 1)
    setTimeout(() => {
      setPendingReplies((n) => n - 1)
      add()
    }, delay)
  }

  // After each step of the chat, put the cursor back in the box so the visitor can keep
  // typing (only once they have started chatting, so the page never jumps here on load)
  const started = bubbles.length > 0
  useEffect(() => {
    if (!started) return
    if (step === "email") emailRef.current?.focus()
    else boxRef.current?.focus()
  }, [step, started])

  const post = async (
    form: HTMLFormElement,
    fields: Record<string, string>,
  ) => {
    // On the local dev server there is no Netlify to receive it, so pretend it was sent
    // (after a short pause), to be able to try the whole chat. The live site sends for real.
    if (process.env.NODE_ENV === "development") {
      await new Promise((resolve) => setTimeout(resolve, 600))
      return
    }
    // "bot-field" is a hidden trap: people never fill it in, spam bots do
    const botField = new FormData(form).get("bot-field") ?? ""
    const res = await fetch("/__forms.html", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        "form-name": "contact",
        "bot-field": String(botField),
        ...fields,
      }).toString(),
    })
    if (!res.ok) throw new Error(`Status ${res.status}`)
  }

  const send = async (form: HTMLFormElement) => {
    const text = draft.trim()
    if (!text || status === "sending") return
    if (step === "email" && !looksLikeEmail(text)) {
      setEmailError(true)
      return
    }
    setStatus("sending")
    try {
      if (step === "message") {
        await post(form, { message: text })
        setLastMessage(text)
        addBubble("visitor", text)
        addBubble("me", ASK_EMAIL, 1100)
        setStep("email")
      } else {
        // Send the email together with the message it belongs to
        await post(form, { email: text, message: lastMessage })
        addBubble("visitor", text)
        addBubble("me", GOT_EMAIL, 1100)
        setStep("message")
      }
      setDraft("")
      // Shrink the box back to its starting size (one line on phones, two on wider screens)
      if (boxRef.current) boxRef.current.style.height = ""
      setStatus("idle")
      // The send button shows a check mark for a moment
      setJustSent(true)
      setTimeout(() => setJustSent(false), 1600)
    } catch {
      setStatus("error")
    }
  }

  const skip = () => {
    addBubble("me", SKIPPED, 700)
    setDraft("")
    setEmailError(false)
    setStep("message")
  }

  const askingEmail = step === "email"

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
                initial={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 12, scale: 0.96 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className={`max-w-[85%] px-5 py-3.5 sm:px-6 sm:py-4 text-lg sm:text-xl ${
                  from === "me"
                    ? // Albina's bubbles: glass, on the left
                      "glass-card self-start rounded-2xl rounded-bl-md text-coffee-100"
                    : // The visitor's bubbles: warm coffee, on the right
                      "self-end rounded-2xl rounded-br-md bg-coffee-300/85 text-black whitespace-pre-wrap break-words"
                }`}
              >
                {text}
              </motion.li>
            ))}
            {typing && (
              // Albina is typing: three dots that bounce one after another
              <motion.li
                key="typing"
                aria-label="Albina is typing"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="glass-card self-start flex items-center gap-1.5 rounded-2xl rounded-bl-md px-5 py-5 sm:px-6 sm:py-6"
              >
                {[0, 150, 300].map((delay) => (
                  <span
                    key={delay}
                    className="h-2.5 w-2.5 rounded-full bg-coffee-200/80 animate-bounce motion-reduce:animate-none"
                    style={{ animationDelay: `${delay}ms` }}
                  />
                ))}
              </motion.li>
            )}
          </AnimatePresence>
        </ul>

        {/* The message box */}
        <form
          name="contact"
          noValidate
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
            {askingEmail ? "Your email" : "Your message"}
          </label>
          {/* Glass box like the cards; its edge glows warm while someone is typing */}
          <div className="glass-card flex items-end gap-2 rounded-[1.75rem] p-2 pl-5 sm:rounded-3xl sm:p-3 sm:pl-6 transition-shadow duration-500 focus-within:shadow-[0_0_24px_color-mix(in_srgb,var(--color-glow)_30%,transparent)]">
            {askingEmail ? (
              // While asking for an email: a one-line email field
              <input
                id="contact-message"
                type="email"
                inputMode="email"
                autoComplete="email"
                ref={emailRef}
                value={draft}
                onChange={(e) => {
                  setDraft(e.target.value)
                  setEmailError(false)
                  if (status === "error") setStatus("idle")
                }}
                placeholder="Your email…"
                className="block min-w-0 flex-1 self-center bg-transparent py-2.5 sm:py-3 text-base sm:text-xl text-coffee-100 placeholder:text-stone-500 outline-none"
              />
            ) : (
              <textarea
                ref={boxRef}
                id="contact-message"
                rows={1}
                value={draft}
                onChange={(e) => {
                  setDraft(e.target.value)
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
            )}
            {askingEmail && (
              <button
                type="button"
                onClick={skip}
                disabled={status === "sending"}
                className="self-center px-2 text-sm sm:text-base text-stone-400 transition-colors hover:text-coffee-100 cursor-pointer disabled:opacity-40 disabled:cursor-default"
              >
                Skip
              </button>
            )}
            <button
              type="submit"
              aria-label={askingEmail ? "Send email" : "Send message"}
              disabled={status === "sending" || (!draft.trim() && !justSent)}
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
            className="mt-2 pl-5 sm:pl-6 text-sm sm:text-base text-stone-400 min-h-[1.25rem]"
          >
            {emailError && "That email doesn't look quite right."}
            {status === "error" &&
              "Something went wrong. Please try again in a moment."}
          </p>
        </form>
      </div>
    </section>
  )
}
