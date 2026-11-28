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
  metadataBase: new URL("https://bina.is"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://bina.is",
    title: "Albina | Web Developer",
    siteName: "My portfolio page",
    images: [
      {
        url: "https://bina.is/assets/personal/photo3.png",
        width: 200,
        alt: "my image",
      },
    ],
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
