import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { PageShell } from "@/components/elite-electra/page-shell"
import { siteConfig } from "@/lib/data/site-config"
import { buildPageMetadata, getBreadcrumbJsonLd, serializeJsonLd } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description:
    "Terms and Conditions for the Elite Electra website, RVS College of Engineering and Technology, Jamshedpur.",
  path: "/terms",
})

export default function TermsPage() {
  const breadcrumbJsonLd = serializeJsonLd(
    getBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Terms & Conditions", path: "/terms" },
    ]),
  )

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />
      <div className="pt-28 pb-20">
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-[#00D4FF]/25 bg-[#101827] px-4 py-2 text-sm font-medium text-[#00D4FF] transition-colors hover:border-[#00D4FF] hover:bg-[#141F30]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <div className="mt-8 rounded-3xl border border-[#00D4FF]/15 bg-[#101827] p-6 sm:p-10">
            <h1 className="font-heading text-3xl font-bold text-[#F4F7FC] sm:text-4xl">
              Terms &amp; Conditions
            </h1>
            <p className="mt-2 text-sm text-[#9AA9BC]">
              {siteConfig.clubName} — {siteConfig.institution}, {siteConfig.location}
            </p>

            <div className="mt-8 space-y-8 text-sm leading-relaxed text-[#9AA9BC] sm:text-base">
              <section>
                <h2 className="font-heading text-xl font-bold text-[#F4F7FC]">
                  1. Website Purpose
                </h2>
                <p className="mt-3">
                  This portal serves as the official digital identity of {siteConfig.clubName},
                  the Electrical and Electronics Engineering student club at{" "}
                  {siteConfig.institution}. Content published here is intended for academic,
                  technical, and student community engagement.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-xl font-bold text-[#F4F7FC]">
                  2. Club Activities &amp; Safety
                </h2>
                <p className="mt-3">
                  Participation in laboratory builds, hardware demonstrations, and workshops
                  requires adherence to departmental safety protocols and faculty supervision
                  guidelines established by the Department of EEE.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-xl font-bold text-[#F4F7FC]">
                  3. Content &amp; Attribution
                </h2>
                <p className="mt-3">
                  Concept build tracks and upcoming event schedules published on this portal
                  are maintained and updated as official club initiatives are announced.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-xl font-bold text-[#F4F7FC]">
                  4. Contact
                </h2>
                <p className="mt-3">
                  Questions regarding these terms may be directed to{" "}
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-[#00D4FF] underline underline-offset-4 hover:text-[#F4F7FC]"
                  >
                    {siteConfig.contact.email}
                  </a>
                  .
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  )
}
