import type { Metadata } from "next"
import { PageShell } from "@/components/elite-electra/page-shell"
import { PageBanner } from "@/components/elite-electra/page-banner"
import { EventsSection } from "@/components/elite-electra/events-section"
import { JoinSection } from "@/components/elite-electra/join-section"
import { buildPageMetadata, getBreadcrumbJsonLd, serializeJsonLd } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Events & Activities",
  description:
    "Technical workshops, electronics exhibitions, robotics competitions, seminars, and lab demonstrations hosted by Elite Electra at RVSCET Jamshedpur.",
  path: "/events",
  keywords: [
    "RVSCET Workshops",
    "PCB Design Workshop Jamshedpur",
    "Robotics Competition RVSCET",
    "EEE Technical Seminars",
  ],
})

export default function EventsPage() {
  const breadcrumbJsonLd = serializeJsonLd(
    getBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Events & Activities", path: "/events" },
    ]),
  )

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />
      <PageBanner
        breadcrumb="Events"
        eyebrow="Campus Activities"
        title="EVENTS &"
        highlight="WORKSHOPS."
        description="Hands-on workshops, hardware exhibitions, robotics challenges, technical seminars, and weekly lab sessions for EEE innovators."
      />
      <EventsSection defaultShowAll />
      <JoinSection />
    </PageShell>
  )
}
