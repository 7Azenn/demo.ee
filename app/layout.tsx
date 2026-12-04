import type React from "react"
import type { Metadata, Viewport } from "next"
import { Space_Grotesk, Inter, Sora } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
})

const sora = Sora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-sora",
  display: "swap",
})

export const viewport: Viewport = {
  themeColor: "#080D18",
  colorScheme: "dark",
}

export const metadata: Metadata = {
  title: {
    default: "ELITE ELECTRA | Electrical & Electronics Engineering Club — RVSCET Jamshedpur",
    template: "%s | ELITE ELECTRA",
  },
  description:
    "Official website of Elite Electra, the Electrical and Electronics Engineering (EEE) student club at RVS College of Engineering and Technology, Jamshedpur. Empowering Ideas, Energising Innovations.",
  keywords: [
    "Elite Electra",
    "RVS College of Engineering and Technology",
    "RVSCET Jamshedpur",
    "Electrical and Electronics Engineering Club",
    "EEE Club",
    "Robotics",
    "Embedded Systems",
    "IoT",
    "Renewable Energy",
    "Circuit Design",
  ],
  authors: [{ name: "ELITE ELECTRA — Dept. of EEE, RVSCET Jamshedpur" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "ELITE ELECTRA",
    title: "ELITE ELECTRA — Empowering Ideas, Energising Innovations.",
    description:
      "Electrical & Electronics Engineering Club at RVS College of Engineering and Technology, Jamshedpur, Jharkhand, India.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ELITE ELECTRA — RVS College of Engineering & Technology",
    description:
      "Empowering Ideas, Energising Innovations. Explore technical domains, hardware builds, workshops, and robotics at Elite Electra.",
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable} ${inter.variable} ${sora.variable}`}
    >
      <body className="min-h-screen bg-[#080D18] text-[#F4F7FC] font-sans antialiased">
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
