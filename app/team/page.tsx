import type { Metadata } from "next"
import { PageShell } from "@/components/elite-electra/page-shell"
import { PageBanner } from "@/components/elite-electra/page-banner"
import { TeamSection } from "@/components/elite-electra/team-section"
import { JoinSection } from "@/components/elite-electra/join-section"

export const metadata: Metadata = {
  title: "Team",
  description:
    "Meet the faculty coordinators and student technical leads behind Elite Electra at RVS College of Engineering and Technology, Jamshedpur.",
}

export default function TeamPage() {
  return (
    <PageShell>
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
