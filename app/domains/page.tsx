import type { Metadata } from "next"
import { PageShell } from "@/components/elite-electra/page-shell"
import { PageBanner } from "@/components/elite-electra/page-banner"
import { DomainsSection } from "@/components/elite-electra/domains-section"
import { JoinSection } from "@/components/elite-electra/join-section"
import { technicalDomains } from "@/lib/data/domains"
import {
  buildPageMetadata,
  getBreadcrumbJsonLd,
  getItemListJsonLd,
  serializeJsonLd,
} from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Technical Domains",
  description:
    "Explore Elite Electra's six engineering domains: Electrical Systems, Circuit Design, Robotics, Embedded & IoT, Renewable Energy, and AI & Smart Technologies.",
  path: "/domains",
  keywords: [
    "Electrical Systems",
    "PCB Design",
    "Robotics and Automation",
    "Embedded Systems IoT",
    "Renewable Energy Solar MPPT",
    "AI Smart Technologies",
  ],
})

export default function DomainsPage() {
  const breadcrumbJsonLd = serializeJsonLd(
    getBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Technical Domains", path: "/domains" },
    ]),
  )
  const domainsListJsonLd = serializeJsonLd(
    getItemListJsonLd(
      "Elite Electra Technical Domains",
      technicalDomains.map((d) => ({ name: d.title, description: d.description })),
    ),
  )

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: domainsListJsonLd }}
      />
      <PageBanner
        breadcrumb="Domains"
        eyebrow="Engineering Focus Areas"
        title="TECHNICAL"
        highlight="DOMAINS."
        description="Six specialized tracks uniting power engineering, PCB hardware, embedded firmware, robotics, renewables, and intelligent automation."
      />
      <DomainsSection showFocusChipsOnMobile />
      <JoinSection />
    </PageShell>
  )
}
