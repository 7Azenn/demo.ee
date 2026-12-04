import type { Metadata } from "next"
import { PageShell } from "@/components/elite-electra/page-shell"
import { PageBanner } from "@/components/elite-electra/page-banner"
import { TeamSection } from "@/components/elite-electra/team-section"
import { JoinSection } from "@/components/elite-electra/join-section"
import { buildPageMetadata, getBreadcrumbJsonLd, serializeJsonLd } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Team",
  description:
    "Meet the faculty coordinators and student technical leads behind Elite Electra at RVS College of Engineering and Technology, Jamshedpur.",
  path: "/team",
  keywords: [
    "Elite Electra Team",
    "RVSCET EEE Faculty Advisors",
    "Student Technical Leads",
  ],
})

export default function TeamPage() {
  const breadcrumbJsonLd = serializeJsonLd(
    getBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Team", path: "/team" },
    ]),
  )

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />
      <PageBanner
        breadcrumb="Team"
        eyebrow="Leadership & Mentors"
        title="OUR"
        highlight="TEAM."
        description="The faculty advisors and student engineers guiding workshops, hardware labs, and interdisciplinary innovation at Elite Electra."
      />
      <TeamSection />
      <JoinSection />
    </PageShell>
  )
}
