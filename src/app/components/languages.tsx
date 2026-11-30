const languages = [
  { name: "English", level: "Professional proficiency" },
  { name: "Icelandic", level: "Professional proficiency" },
  { name: "Russian", level: "Native / bilingual proficiency" },
]

export default function Languages() {
  return (
    <section>
      <h2 className="text-2xl sm:text-3xl text-coffee-700 dark:text-coffee-300 mb-4">
        Languages
      </h2>
      <div className="grid gap-y-4 sm:grid-cols-3 text-lg sm:text-xl">
        {languages.map(({ name, level }) => (
          <div key={name}>
            <h3>{name}</h3>
            <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">{level}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
