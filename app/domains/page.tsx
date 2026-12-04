import type { Metadata } from "next"
import { PageShell } from "@/components/elite-electra/page-shell"
import { PageBanner } from "@/components/elite-electra/page-banner"
import { DomainsSection } from "@/components/elite-electra/domains-section"
import { JoinSection } from "@/components/elite-electra/join-section"

export const metadata: Metadata = {
  title: "Technical Domains",
  description:
    "Explore Elite Electra's six engineering domains: Electrical Systems, Circuit Design, Robotics, Embedded & IoT, Renewable Energy, and AI & Smart Technologies.",
}

export default function DomainsPage() {
  return (
    <PageShell>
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
