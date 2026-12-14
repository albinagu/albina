import SectionHeading from "./sectionHeading"

export default function Education() {
  return (
    <section>
      <SectionHeading>Education</SectionHeading>
      <div className="grid gap-4 sm:grid-cols-2 text-lg sm:text-xl">
        <div className="glass-card p-5">
          <h3>Computer Science (B. Sc.)</h3>
          <p className="text-zinc-300">Reykjavík University</p>
          <p className="mt-2 font-mono text-xs sm:text-sm text-zinc-400">
            2014 – 2017
          </p>
        </div>
        <div className="glass-card p-5">
          <h3>International Baccalaureate</h3>
          <p className="text-zinc-300">Menntaskólinn við Hamrahlíð</p>
          <p className="mt-2 font-mono text-xs sm:text-sm text-zinc-400">
            2010 – 2014
          </p>
        </div>
      </div>
    </section>
  )
}
