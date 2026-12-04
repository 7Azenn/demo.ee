import type { Metadata } from "next"
import { PageShell } from "@/components/elite-electra/page-shell"
import { PageBanner } from "@/components/elite-electra/page-banner"
import { ProjectsSection } from "@/components/elite-electra/projects-section"
import { JoinSection } from "@/components/elite-electra/join-section"
import { clubProjects } from "@/lib/data/projects"
import {
  buildPageMetadata,
  getBreadcrumbJsonLd,
  getItemListJsonLd,
  serializeJsonLd,
} from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Projects",
  description:
    "Browse student hardware concepts, embedded IoT prototypes, power electronics builds, and robotics projects at Elite Electra.",
  path: "/projects",
  keywords: [
    "EEE Student Projects",
    "ESP32 IoT Projects",
    "Solar MPPT Tracker",
    "KiCad BMS PCB",
    "PID Autonomous Rover",
  ],
})

export default function ProjectsPage() {
  const breadcrumbJsonLd = serializeJsonLd(
    getBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects" },
    ]),
  )
  const projectsListJsonLd = serializeJsonLd(
    getItemListJsonLd(
      "Elite Electra Engineering Projects",
      clubProjects.map((p) => ({ name: p.name, description: p.shortDescription })),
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
        dangerouslySetInnerHTML={{ __html: projectsListJsonLd }}
      />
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
