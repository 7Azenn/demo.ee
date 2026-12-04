import type { Metadata } from "next"
import { ScrollChrome } from "@/components/elite-electra/scroll-chrome"
import { Navbar } from "@/components/elite-electra/navbar"
import { HeroSection } from "@/components/elite-electra/hero-section"
import { HomeInteractiveHub } from "@/components/elite-electra/home-interactive-hub"
import { Footer } from "@/components/elite-electra/footer"
import { SITE_URL, siteConfig } from "@/lib/data/site-config"

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: siteConfig.clubName,
    title: "ELITE ELECTRA | Electrical & Electronics Engineering Club — RVSCET Jamshedpur",
    description: siteConfig.description,
  },
}

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#080D18] text-[#F4F7FC]">
      <ScrollChrome />
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <HomeInteractiveHub />
      </main>

      <Footer />
    </div>
  )
}
