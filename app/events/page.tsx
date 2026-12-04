import type { Metadata } from "next"
import { PageShell } from "@/components/elite-electra/page-shell"
import { PageBanner } from "@/components/elite-electra/page-banner"
import { EventsSection } from "@/components/elite-electra/events-section"
import { JoinSection } from "@/components/elite-electra/join-section"

export const metadata: Metadata = {
  title: "Events & Activities",
  description:
    "Technical workshops, electronics exhibitions, robotics competitions, seminars, and lab demonstrations hosted by Elite Electra at RVSCET Jamshedpur.",
}

export default function EventsPage() {
  return (
    <PageShell>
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
