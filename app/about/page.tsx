import type { Metadata } from "next"
import { PageShell } from "@/components/elite-electra/page-shell"
import { PageBanner } from "@/components/elite-electra/page-banner"
import { AboutSection } from "@/components/elite-electra/about-section"
import { JoinSection } from "@/components/elite-electra/join-section"

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Elite Electra, the Electrical and Electronics Engineering (EEE) student club at RVS College of Engineering and Technology, Jamshedpur.",
}

export default function AboutPage() {
  return (
    <PageShell>
      <PageBanner
        breadcrumb="About"
        eyebrow="Who We Are"
        title="ABOUT"
        highlight="ELITE ELECTRA."
        description="The Electrical and Electronics Engineering student club of RVS College of Engineering and Technology, Jamshedpur — Empowering Ideas, Energising Innovations."
      />
      <AboutSection />
      <JoinSection />
    </PageShell>
  )
}
