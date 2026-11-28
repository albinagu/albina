const languages = [
  { name: "English", level: "Professional proficiency" },
  { name: "Icelandic", level: "Professional proficiency" },
  { name: "Russian", level: "Native / bilingual proficiency" },
]

export default function Languages() {
  return (
    <section>
      <h2 className="text-2xl font-semibold text-coffee-700 dark:text-coffee-300 mb-4">
        Languages
      </h2>
      <div className="grid gap-y-4 sm:grid-cols-3 sm:text-lg">
        {languages.map(({ name, level }) => (
          <div key={name}>
            <h3>{name}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{level}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
