"use client"

import { motion, useReducedMotion } from "framer-motion"
import {
  Bot,
  BrainCircuit,
  CircuitBoard,
  Cpu,
  SunMedium,
  Zap,
  type LucideIcon,
} from "lucide-react"
import { technicalDomains, type DomainIconKey } from "@/lib/data/domains"

const domainIcons: Record<DomainIconKey, LucideIcon> = {
  electrical: Zap,
  circuit: CircuitBoard,
  robotics: Bot,
  embedded: Cpu,
  renewable: SunMedium,
  ai: BrainCircuit,
}

export function DomainsSection({
  showFocusChipsOnMobile = false,
}: { showFocusChipsOnMobile?: boolean } = {}) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="domains" className="relative bg-[#080D18] py-12 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-circuit-grid opacity-40"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/25 bg-[#101827] px-3.5 py-1 text-xs font-semibold tracking-[0.18em] text-[#00D4FF] uppercase">
            Our Technical Domains
          </span>
          <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight text-[#F4F7FC] sm:mt-4 sm:text-4xl lg:text-5xl">
            EXPLORE THE WORLD OF{" "}
            <span className="text-[#00D4FF]">ENGINEERING.</span>
          </h2>
          <p className="mt-3 hidden text-base text-[#9AA9BC] sm:mt-4 sm:block sm:text-lg">
            Six core disciplines bridging foundational electrical engineering with modern
            embedded hardware, robotics, and intelligent systems.
          </p>
        </div>

        <div className="mt-7 grid gap-2.5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {technicalDomains.map((domain, index) => {
            const Icon = domainIcons[domain.icon]
            return (
              <motion.article
                key={domain.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="group relative flex h-full flex-col justify-between rounded-2xl border border-[#00D4FF]/15 bg-[#141F30] p-3.5 transition-all duration-300 hover:border-[#00D4FF]/60 hover:shadow-[0_12px_36px_rgba(0,212,255,0.14)] sm:p-6"
              >
                <div className="flex items-start gap-3.5 sm:block">
                  <div className="flex shrink-0 items-center justify-between sm:w-full">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00D4FF]/30 bg-[#080D18] text-[#00D4FF] transition-all duration-300 group-hover:scale-105 group-hover:border-[#00D4FF] group-hover:shadow-[0_0_18px_rgba(0,212,255,0.3)] sm:h-12 sm:w-12">
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                    <span className="hidden font-mono text-[11px] font-medium tracking-widest text-[#9AA9BC]/80 sm:inline">
                      {domain.code}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-heading text-base font-bold text-[#F4F7FC] transition-colors group-hover:text-[#00D4FF] sm:mt-6 sm:text-xl">
                      {domain.title}
                    </h3>

                    <p className="mt-1 text-xs leading-relaxed text-[#9AA9BC] sm:mt-3 sm:text-sm">
                      {domain.description}
                    </p>
                  </div>
                </div>

                <div
                  className={`mt-4 flex-wrap gap-2 border-t border-white/10 pt-3.5 sm:mt-6 sm:pt-4 ${
                    showFocusChipsOnMobile ? "flex" : "hidden sm:flex"
                  }`}
                >
                  {domain.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-lg border border-[#3678FF]/25 bg-[#101827] px-2.5 py-1 text-[11px] font-medium text-[#9AA9BC] transition-colors group-hover:border-[#00D4FF]/30 group-hover:text-[#F4F7FC]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
