export default function Education() {
  return (
    <section>
      <h2 className="flex items-center gap-3 text-[1.75rem] sm:text-3xl font-medium text-coffee-300 mb-5 sm:mb-4">
        {/* Short coffee line in front, so the heading is easy to spot */}
        <span aria-hidden className="h-px w-6 sm:w-8 bg-coffee-300/60" />
        Education
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 text-lg sm:text-xl">
        <div className="glass-card p-5">
          <h3>Computer Science (B. Sc.)</h3>
          <p className="text-stone-300">Reykjavík University</p>
          <p className="mt-2 text-sm sm:text-base text-stone-400">
            2014 – 2017
          </p>
        </div>
        <div className="glass-card p-5">
          <h3>International Baccalaureate</h3>
          <p className="text-stone-300">Menntaskólinn við Hamrahlíð</p>
          <p className="mt-2 text-sm sm:text-base text-stone-400">
            2010 – 2014
          </p>
        </div>
      </div>
    </section>
  )
}
