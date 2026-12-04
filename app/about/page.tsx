import type { Metadata } from "next"
import { PageShell } from "@/components/elite-electra/page-shell"
import { PageBanner } from "@/components/elite-electra/page-banner"
import { AboutSection } from "@/components/elite-electra/about-section"
import { JoinSection } from "@/components/elite-electra/join-section"
import { buildPageMetadata, getBreadcrumbJsonLd, serializeJsonLd } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description:
    "Learn about Elite Electra, the Electrical and Electronics Engineering (EEE) student club at RVS College of Engineering and Technology, Jamshedpur.",
  path: "/about",
  keywords: [
    "About Elite Electra",
    "RVSCET EEE Club",
    "Electrical Engineering Student Club Jamshedpur",
  ],
})

export default function AboutPage() {
  const breadcrumbJsonLd = serializeJsonLd(
    getBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
    ]),
  )

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />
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
