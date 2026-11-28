import type { Metadata } from "next"
import { Space_Grotesk } from "next/font/google"
import "./globals.css"

const grotesk = Space_Grotesk({
  variable: "--font-grotesk-sans",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Albina | Web Developer",
  description: "Portfolio page",
  metadataBase: new URL("https://albeans.netlify.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Albina | Web Developer",
    siteName: "My portfolio page",
    // The link preview image comes from opengraph-image.jpg next to this file
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${grotesk.variable} antialiased bg-white dark:bg-black min-h-screen`}
      >
        {children}
      </body>
    </html>
  )
}
