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

// Only the year is shown; the month is still used to work out the duration
function formatYear([year]: number[]) {
  return `${year}`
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
  // Worked out on the server; the page is rebuilt daily (see revalidate in page.tsx)
  const now = new Date()

  return (
    <section>
      <h2 className="flex items-center gap-3 text-[1.75rem] sm:text-3xl font-medium text-coffee-300 mb-5 sm:mb-4">
        {/* Short coffee line in front, so the heading is easy to spot */}
        <span aria-hidden className="h-px w-6 sm:w-8 bg-coffee-300/60" />
        Experience
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 text-lg sm:text-xl">
        {jobs.map((job) => (
          <div key={job.company} className="glass-card p-5">
            <h3>{job.title}</h3>
            <p className="text-stone-300">{job.company}</p>
            <p className="mt-2 text-sm sm:text-base text-stone-400">
              {formatYear(job.start)} –{" "}
              {job.end ? formatYear(job.end) : "Present"}
              <span className="mx-1.5">·</span>
              <span className="text-coffee-300">
                {duration(job.start, job.end, now)}
              </span>
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
