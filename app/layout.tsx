import type React from "react"
import type { Metadata, Viewport } from "next"
import Script from "next/script"
import { Space_Grotesk, Inter, Sora } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { MotionProvider } from "@/components/elite-electra/motion-primitives"
import { CornerWatermark } from "@/components/elite-electra/corner-watermark"
import { SITE_URL, siteConfig } from "@/lib/data/site-config"
import { getOrganizationJsonLd, serializeJsonLd } from "@/lib/seo"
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

const rawGaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim()
const GA_MEASUREMENT_ID =
  rawGaId && /^G-[A-Z0-9]+$/i.test(rawGaId) ? rawGaId : null

const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080D18",
  colorScheme: "dark",
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ELITE ELECTRA | Electrical & Electronics Engineering Club — RVSCET Jamshedpur",
    template: "%s | ELITE ELECTRA",
  },
  description: siteConfig.description,
  applicationName: siteConfig.clubName,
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
    "PCB Design",
  ],
  authors: [{ name: "ELITE ELECTRA — Dept. of EEE, RVSCET Jamshedpur" }],
  creator: siteConfig.clubName,
  publisher: `${siteConfig.clubName} — ${siteConfig.institution}`,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: GOOGLE_SITE_VERIFICATION
    ? { google: GOOGLE_SITE_VERIFICATION }
    : undefined,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: siteConfig.clubName,
    title: "ELITE ELECTRA — Empowering Ideas, Energising Innovations.",
    description:
      "Electrical & Electronics Engineering Club at RVS College of Engineering and Technology, Jamshedpur, Jharkhand, India.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ELITE ELECTRA — Empowering Ideas, Energising Innovations.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ELITE ELECTRA — RVS College of Engineering & Technology",
    description:
      "Empowering Ideas, Energising Innovations. Explore technical domains, hardware builds, workshops, and robotics at Elite Electra.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const organizationJsonLd = serializeJsonLd(getOrganizationJsonLd())

  return (
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable} ${inter.variable} ${sora.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://prod.spline.design" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://prod.spline.design" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: organizationJsonLd }}
        />
      </head>
      <body className="min-h-screen bg-[#080D18] text-[#F4F7FC] font-sans antialiased">
        <MotionProvider>{children}</MotionProvider>
        <CornerWatermark />
        {process.env.VERCEL === "1" && <Analytics />}
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
