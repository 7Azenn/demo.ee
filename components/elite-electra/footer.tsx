import Link from "next/link"
import { Instagram, Linkedin, Mail, Phone } from "lucide-react"
import { siteConfig } from "@/lib/data/site-config"
import { BrandLogo } from "./brand-logo"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-[#00D4FF]/15 bg-[#080D18] pt-10 pb-20 sm:py-14">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:gap-10 md:grid-cols-12">
          {/* Brand & Tagline */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex max-w-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
            >
              <BrandLogo size="md" showSubtitle />
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#9AA9BC] sm:mt-4">
              {siteConfig.department} student club at {siteConfig.institutionShort},{" "}
              {siteConfig.location}.
            </p>
            <p className="mt-1.5 text-xs font-medium text-[#00D4FF] sm:mt-2">
              {siteConfig.footerMotto}
            </p>
          </div>

          {/* Quick Navigation (visible across mobile & desktop for UX and SEO) */}
          <nav aria-label="Footer navigation" className="md:col-span-3">
            <h2 className="font-heading text-xs font-semibold tracking-[0.18em] text-[#F4F7FC] uppercase">
              Navigation
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="text-[#9AA9BC] transition-colors hover:text-[#00D4FF]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* College Identity & Links */}
          <div className="md:col-span-4">
            <h2 className="font-heading text-xs font-semibold tracking-[0.18em] text-[#F4F7FC] uppercase">
              Institution &amp; Connect
            </h2>
            <p className="mt-4 text-sm font-medium text-[#F4F7FC]">
              {siteConfig.department}
            </p>
            <p className="mt-1 text-sm text-[#9AA9BC]">
              {siteConfig.institution}
            </p>
            <p className="mt-0.5 text-xs text-[#9AA9BC]/85">
              {siteConfig.location}
            </p>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                aria-label="Email Elite Electra"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#101827] text-[#9AA9BC] transition-colors hover:border-[#00D4FF] hover:text-[#00D4FF]"
              >
                <Mail className="h-4 w-4" />
              </a>

              {siteConfig.contact.phone && (
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                  aria-label="Call Elite Electra"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#101827] text-[#9AA9BC] transition-colors hover:border-[#00D4FF] hover:text-[#00D4FF]"
                >
                  <Phone className="h-4 w-4" />
                </a>
              )}

              {siteConfig.socials.instagram.href && (
                <a
                  href={siteConfig.socials.instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Elite Electra Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#101827] text-[#9AA9BC] transition-colors hover:border-[#00D4FF] hover:text-[#00D4FF]"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              )}

              {siteConfig.socials.linkedin.href && (
                <a
                  href={siteConfig.socials.linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Elite Electra LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#101827] text-[#9AA9BC] transition-colors hover:border-[#00D4FF] hover:text-[#00D4FF]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-[#9AA9BC] sm:mt-12 sm:flex-row sm:gap-4 sm:pt-7 sm:text-left">
          <p>
            &copy; {currentYear} {siteConfig.clubName} &mdash;{" "}
            {`${siteConfig.institution}. All rights reserved.`}
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-[#00D4FF]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-[#00D4FF]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
