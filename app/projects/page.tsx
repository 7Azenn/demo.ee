import type { Metadata } from "next"
import { PageShell } from "@/components/elite-electra/page-shell"
import { PageBanner } from "@/components/elite-electra/page-banner"
import { ProjectsSection } from "@/components/elite-electra/projects-section"
import { JoinSection } from "@/components/elite-electra/join-section"

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Browse student hardware concepts, embedded IoT prototypes, power electronics builds, and robotics projects at Elite Electra.",
}

export default function ProjectsPage() {
  return (
    <PageShell>
      <PageBanner
        breadcrumb="Projects"
        eyebrow="Hardware & Systems"
        title="CLUB"
        highlight="PROJECTS."
        description="Explore engineering builds, prototype concepts, and technical architectures across power systems, PCB design, IoT, and robotics."
      />
      <ProjectsSection defaultShowAll />
      <JoinSection />
    </PageShell>
  )
}
