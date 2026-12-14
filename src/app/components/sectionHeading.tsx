// The heading at the top of every section page, so they all look the same
export default function SectionHeading({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <h2 className="text-[1.75rem] sm:text-3xl font-medium text-heading mb-5 sm:mb-4">
      {children}
    </h2>
  )
}
