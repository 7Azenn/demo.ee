import Link from "next/link"
import { ChevronRight } from "lucide-react"

interface PageBannerProps {
  breadcrumb: string
  eyebrow: string
  title: string
  highlight: string
  description: string
}

export function PageBanner({
  breadcrumb,
  eyebrow,
  title,
  highlight,
  description,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#080D18] pt-28 pb-12 sm:pt-32 sm:pb-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-circuit-grid opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#00D4FF]/12 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9AA9BC]"
        >
          <Link href="/" className="transition-colors hover:text-[#00D4FF]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#00D4FF]/60" />
          <span className="text-[#F4F7FC]">{breadcrumb}</span>
        </nav>

        <div className="mt-5 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/30 bg-[#101827] px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#00D4FF] uppercase">
            {eyebrow}
          </span>
          <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#F4F7FC] sm:text-5xl">
            {title} <span className="text-[#00D4FF]">{highlight}</span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#9AA9BC] sm:text-lg">
            {description}
          </p>
        </div>
      </div>
    </section>
  )
}
