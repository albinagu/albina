export default function Education() {
  return (
    <section>
      <h2 className="text-2xl sm:text-3xl text-coffee-700 dark:text-coffee-300 mb-4">
        Education
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 text-lg sm:text-xl">
        <div className="glass-card p-5">
          <h3>Computer Science (B. Sc.)</h3>
          <p>Reykjavík University</p>
          <p className="mt-2 text-sm sm:text-base text-gray-500 dark:text-gray-400">
            2014 – 2017
          </p>
        </div>
        <div className="glass-card p-5">
          <h3>International Baccalaureate</h3>
          <p>Menntaskólinn við Hamrahlíð</p>
          <p className="mt-2 text-sm sm:text-base text-gray-500 dark:text-gray-400">
            2010 – 2014
          </p>
        </div>
      </div>
    </section>
  )
}
