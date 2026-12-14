import type { Metadata, Viewport } from "next"
import { JetBrains_Mono, Sora } from "next/font/google"
import "./globals.css"

// Code-style font for small labels and details: dates, places, card captions
const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin", "latin-ext", "cyrillic"],
})

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Albína Guseynova | Web Developer",
  description:
    "Albína Guseynova, a web developer in Reykjavík, Iceland. Experience, education, skills and a few photos.",
  metadataBase: new URL("https://albinagu.netlify.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Albína Guseynova | Web Developer",
    siteName: "Albína Guseynova",
    // The link preview image comes from opengraph-image.jpg next to this file
  },
  twitter: { card: "summary_large_image" },
}

// Browser bar on phones in the page background colour (--color-page in globals.css),
// so it blends into the page
export const viewport: Viewport = {
  themeColor: "#030204",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${sora.variable} ${mono.variable} antialiased bg-page min-h-screen`}
      >
        {children}
      </body>
    </html>
  )
}
