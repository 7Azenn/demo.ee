import type { Metadata } from "next"
import { PageShell } from "@/components/elite-electra/page-shell"
import { PageBanner } from "@/components/elite-electra/page-banner"
import { ContactSection } from "@/components/elite-electra/contact-section"
import { buildPageMetadata, getBreadcrumbJsonLd, serializeJsonLd } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Membership",
  description:
    "Connect with Elite Electra at RVS College of Engineering and Technology, Jamshedpur for club membership, workshops, and project collaboration.",
  path: "/contact",
  keywords: [
    "Join Elite Electra",
    "RVSCET EEE Club Contact",
    "Student Club Membership Jamshedpur",
  ],
})

export default function ContactPage() {
  const breadcrumbJsonLd = serializeJsonLd(
    getBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Contact & Membership", path: "/contact" },
    ]),
  )

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />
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
