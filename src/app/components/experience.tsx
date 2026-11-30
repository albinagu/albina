export default function Experience() {
  return (
    <section>
      <h2 className="text-2xl sm:text-3xl text-coffee-700 dark:text-coffee-300 mb-4">
        Experience
      </h2>
      <div className="grid gap-y-4 sm:grid-cols-3 text-lg sm:text-xl">
        <div>
          <h3>Web Developer</h3>
          <p>Kosmos & Kaos / Júní</p>
          <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">
            Feb 2019 – Present
          </p>
        </div>
        <div>
          <h3>Software Developer</h3>
          <p>Novomatic Lottery Solutions</p>
          <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">
            May 2017 – Jan 2019
          </p>
        </div>
      </div>
    </section>
  )
}
