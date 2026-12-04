import type { Metadata } from "next"
import { PageShell } from "@/components/elite-electra/page-shell"
import { PageBanner } from "@/components/elite-electra/page-banner"
import { ContactSection } from "@/components/elite-electra/contact-section"

export const metadata: Metadata = {
  title: "Contact & Membership",
  description:
    "Connect with Elite Electra at RVS College of Engineering and Technology, Jamshedpur for club membership, workshops, and project collaboration.",
}

export default function ContactPage() {
  return (
    <PageShell>
      <PageBanner
        breadcrumb="Contact"
        eyebrow="Reach Out"
        title="CONTACT &"
        highlight="MEMBERSHIP."
        description="Have an idea, workshop inquiry, or interest in joining Elite Electra? Connect with our EEE department student team."
      />
      <ContactSection />
    </PageShell>
  )
}
