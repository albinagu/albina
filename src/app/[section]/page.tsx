import type { Metadata } from "next"
import { notFound } from "next/navigation"
import HomeView, { SECTION_SLUGS } from "../components/homeView"

// A section's own address (e.g. /experience), so it can be shared: the same first
// screen, with that section's card already open

export const revalidate = 86400
export const dynamicParams = false

export function generateStaticParams() {
  return SECTION_SLUGS.map((section) => ({ section }))
}

const titleOf = (slug: string) =>
  slug.charAt(0).toUpperCase() + slug.slice(1).replace("-", " ")

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>
}): Promise<Metadata> {
  const { section } = await params
  return { title: `${titleOf(section)} | Albína Guseynova` }
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>
}) {
  const { section } = await params
  if (!(SECTION_SLUGS as readonly string[]).includes(section)) notFound()
  return <HomeView open={section} />
}
