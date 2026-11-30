"use client"

import { useEffect, useState } from "react"

const jobs = [
  {
    title: "Web Developer",
    company: "Kosmos & Kaos / Júní",
    start: [2019, 2], // year, month (1 = January)
    end: null, // null means still working there
  },
  {
    title: "Software Developer",
    company: "Novomatic Lottery Solutions",
    start: [2017, 5],
    end: [2019, 1],
  },
]

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

function formatMonth([year, month]: number[]) {
  return `${monthNames[month - 1]} ${year}`
}

// Counts both the first and last month, the way LinkedIn does (e.g. "7 yrs 10 mos")
function duration(start: number[], end: number[] | null, now: Date) {
  const [endYear, endMonth] = end ?? [now.getFullYear(), now.getMonth() + 1]
  const total = (endYear - start[0]) * 12 + (endMonth - start[1]) + 1
  const years = Math.floor(total / 12)
  const months = total % 12
  const parts = []
  if (years) parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`)
  if (months) parts.push(`${months} ${months === 1 ? "mo" : "mos"}`)
  return parts.join(" ")
}

export default function Experience() {
  // Today's date is only known in the browser; until then the current job shows no length,
  // so the page built ahead of time matches what the browser first draws
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => setNow(new Date()), [])

  return (
    <section>
      <h2 className="text-2xl sm:text-3xl text-coffee-700 dark:text-coffee-300 mb-4">
        Experience
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 text-lg sm:text-xl">
        {jobs.map((job) => (
          <div key={job.company} className="glass-card p-5">
            <h3>{job.title}</h3>
            <p>{job.company}</p>
            <p className="mt-2 text-sm sm:text-base text-gray-500 dark:text-gray-400">
              {formatMonth(job.start)} – {job.end ? formatMonth(job.end) : "Present"}
              {(job.end || now) && (
                <>
                  <span className="mx-1.5">·</span>
                  <span className="text-coffee-600 dark:text-coffee-300">
                    {duration(job.start, job.end, now ?? new Date())}
                  </span>
                </>
              )}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
