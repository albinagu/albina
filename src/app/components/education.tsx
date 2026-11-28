export default function Education() {
  return (
    <section>
      <h2 className="text-2xl font-semibold text-coffee-700 dark:text-coffee-300 mb-4">
        Education
      </h2>
      <div className="grid gap-y-4 sm:grid-cols-3 sm:text-lg">
        <div>
          <h3>Computer Science (B. Sc.)</h3>
          <p>Reykjavík University</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            2014 – 2017
          </p>
        </div>
        <div>
          <h3>International Baccalaureate</h3>
          <p>Menntaskólinn við Hamrahlíð</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            2010 – 2014
          </p>
        </div>
      </div>
    </section>
  )
}
