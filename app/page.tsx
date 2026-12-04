import { Preloader } from "@/components/elite-electra/preloader"
import { ScrollChrome } from "@/components/elite-electra/scroll-chrome"
import { Navbar } from "@/components/elite-electra/navbar"
import { HeroSection } from "@/components/elite-electra/hero-section"
import { HomeInteractiveHub } from "@/components/elite-electra/home-interactive-hub"
import { Footer } from "@/components/elite-electra/footer"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#080D18] text-[#F4F7FC]">
      <Preloader />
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
