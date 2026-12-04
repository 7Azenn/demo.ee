import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { PageShell } from "@/components/elite-electra/page-shell"
import { siteConfig } from "@/lib/data/site-config"
import { buildPageMetadata, getBreadcrumbJsonLd, serializeJsonLd } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Policy for Elite Electra, the Electrical and Electronics Engineering Club at RVS College of Engineering and Technology, Jamshedpur.",
  path: "/privacy",
})

export default function PrivacyPolicyPage() {
  const breadcrumbJsonLd = serializeJsonLd(
    getBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Privacy Policy", path: "/privacy" },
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
              Privacy Policy
            </h1>
            <p className="mt-2 text-sm text-[#9AA9BC]">
              {siteConfig.clubName} — {siteConfig.institution}, {siteConfig.location}
            </p>

            <div className="mt-8 space-y-8 text-sm leading-relaxed text-[#9AA9BC] sm:text-base">
              <section>
                <h2 className="font-heading text-xl font-bold text-[#F4F7FC]">
                  1. Information Collected
                </h2>
                <p className="mt-3">
                  When you submit an inquiry or membership interest through the Elite Electra
                  website, we only request the details you voluntarily provide—such as your
                  name, email address, subject, and message.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-xl font-bold text-[#F4F7FC]">
                  2. Purpose of Information
                </h2>
                <p className="mt-3">
                  Information submitted to {siteConfig.clubName} is used solely for student
                  club communication, workshop or event coordination, technical project
                  collaboration, and membership onboarding within the Department of
                  Electrical and Electronics Engineering.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-xl font-bold text-[#F4F7FC]">
                  3. Data Sharing &amp; Storage
                </h2>
                <p className="mt-3">
                  Elite Electra does not sell, rent, or trade student contact details with
                  third parties. Access is restricted to authorized student coordinators and
                  faculty advisors at {siteConfig.institution}.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-xl font-bold text-[#F4F7FC]">
                  4. Contact
                </h2>
                <p className="mt-3">
                  For questions or deletion requests regarding club communications, reach out
                  via{" "}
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
