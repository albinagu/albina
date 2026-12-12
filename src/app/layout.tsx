import type { Metadata, Viewport } from "next"
import { Space_Grotesk } from "next/font/google"
import "./globals.css"

const grotesk = Space_Grotesk({
  variable: "--font-grotesk-sans",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Albina Guseynova | Web Developer",
  description:
    "Albina Guseynova, a web developer in Reykjavík, Iceland. Experience, education, skills and a few photos.",
  metadataBase: new URL("https://albinagu.netlify.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Albina Guseynova | Web Developer",
    siteName: "Albina Guseynova",
    // The link preview image comes from opengraph-image.jpg next to this file
  },
  twitter: { card: "summary_large_image" },
}

// Black browser bar on phones, so it blends into the page
export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${grotesk.variable} antialiased bg-black min-h-screen`}>
        {children}
      </body>
    </html>
  )
}
