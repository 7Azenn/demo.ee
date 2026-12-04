"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Calendar,
  CircuitBoard,
  Compass,
  Cpu,
  FolderGit2,
  SunMedium,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react"
import { technicalDomains, type DomainIconKey } from "@/lib/data/domains"
import { siteConfig } from "@/lib/data/site-config"
import { navigateToContactWithSubject } from "./navbar"

const domainIcons: Record<DomainIconKey, LucideIcon> = {
  electrical: Zap,
  circuit: CircuitBoard,
  robotics: Bot,
  embedded: Cpu,
  renewable: SunMedium,
  ai: BrainCircuit,
}

const quickDestinations = [
  {
    href: "/about",
    eyebrow: "01 // Culture",
    title: "About Elite Electra",
    description: "Learn, Build, and Innovate with RVSCET's EEE engineering community.",
    icon: Compass,
  },
  {
    href: "/projects",
    eyebrow: "02 // Hardware",
    title: "Projects Showcase",
    description: "Explore sample IoT nodes, MPPT trackers, PCBs, and autonomous rovers.",
    icon: FolderGit2,
  },
  {
    href: "/events",
    eyebrow: "03 // Campus",
    title: "Events & Workshops",
    description: "Technical workshops, hardware expos, robotics arenas, and seminars.",
    icon: Calendar,
  },
  {
    href: "/team",
    eyebrow: "04 // People",
    title: "Meet Our Team",
    description: "Faculty mentors and student leads driving club initiatives forward.",
    icon: Users,
  },
]

export function HomeInteractiveHub() {
  const router = useRouter()
  const [selectedDomainId, setSelectedDomainId] = useState(technicalDomains[0].id)

  const handleJoin = () => {
    if (siteConfig.membershipRegistrationUrl) {
      window.open(siteConfig.membershipRegistrationUrl, "_blank", "noopener,noreferrer")
      return
    }
    navigateToContactWithSubject("Club Membership Inquiry", router)
  }

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = -1
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % technicalDomains.length
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + technicalDomains.length) % technicalDomains.length
    } else if (event.key === "Home") {
      nextIndex = 0
    } else if (event.key === "End") {
      nextIndex = technicalDomains.length - 1
    }
    if (nextIndex >= 0) {
      event.preventDefault()
      const nextDomain = technicalDomains[nextIndex]
      setSelectedDomainId(nextDomain.id)
      document.getElementById(`domain-tab-${nextDomain.id}`)?.focus()
    }
  }

  return (
    <section
      id="explore"
      className="relative border-t border-white/10 bg-[#080D18] py-14 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-circuit-dots opacity-30"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Interactive Domain Explorer */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#101827]/90 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#00D4FF]/55 to-transparent"
          />
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-[#00D4FF] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF]" />
                Interactive Domain Explorer
              </span>
              <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-[#F4F7FC] sm:text-3xl">
                Six Core Engineering Tracks
              </h2>
            </div>

            <Link
              href="/domains"
              className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#00D4FF]/35 bg-[#141F30] px-4 py-2 text-xs font-semibold text-[#00D4FF] transition-colors hover:border-[#00D4FF] hover:bg-[#00D4FF]/10 lg:self-auto"
            >
              All Technical Domains
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Interactive Selector Pills */}
          <div
            role="tablist"
            aria-label="Engineering Domains"
            className="mt-6 flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
          >
            {technicalDomains.map((domain, index) => {
              const Icon = domainIcons[domain.icon]
              const isSelected = domain.id === selectedDomainId
              return (
                <button
                  key={domain.id}
                  id={`domain-tab-${domain.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`domain-panel-${domain.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setSelectedDomainId(domain.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
                    isSelected
                      ? "border-[#00D4FF] bg-[#00D4FF]/15 text-[#F4F7FC] shadow-[0_0_18px_rgba(0,212,255,0.2)]"
                      : "border-white/10 bg-[#080D18]/70 text-[#9AA9BC] hover:border-[#00D4FF]/40 hover:text-[#F4F7FC]"
                  }`}
                >
                  <Icon
                    className={`h-3.5 w-3.5 ${
                      isSelected ? "text-[#00D4FF]" : "text-[#9AA9BC]"
                    }`}
                  />
                  <span>{domain.title}</span>
                </button>
              )
            })}
          </div>

          {/* All 6 Domain Tabpanels rendered in SSR DOM for SEO & Accessibility */}
          <div className="mt-5">
            {technicalDomains.map((domain) => {
              const Icon = domainIcons[domain.icon]
              const isSelected = domain.id === selectedDomainId
              return (
                <div
                  key={domain.id}
                  id={`domain-panel-${domain.id}`}
                  role="tabpanel"
                  aria-labelledby={`domain-tab-${domain.id}`}
                  hidden={!isSelected}
                  className={
                    isSelected
                      ? "grid gap-5 rounded-2xl border border-[#00D4FF]/20 bg-[#141F30]/90 p-5 sm:grid-cols-12 sm:items-center sm:p-6"
                      : "hidden"
                  }
                >
                  <div className="flex items-start gap-4 sm:col-span-8">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#00D4FF]/40 bg-[#080D18] text-[#00D4FF] shadow-[0_0_20px_rgba(0,212,255,0.18)]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] tracking-widest text-[#00D4FF]">
                        {domain.code}
                      </span>
                      <h3 className="mt-0.5 font-heading text-xl font-bold text-[#F4F7FC]">
                        {domain.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#9AA9BC]">
                        {domain.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:col-span-4 sm:justify-end">
                    {domain.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-lg border border-[#3678FF]/30 bg-[#080D18] px-2.5 py-1 text-xs font-medium text-[#F4F7FC]/90"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Minimal Bento Navigation Cards */}
        <h2 className="sr-only">Explore Elite Electra</h2>
        <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 lg:grid-cols-4">
          {quickDestinations.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex h-full flex-col justify-between rounded-2xl border border-[#00D4FF]/15 bg-[#101827] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#00D4FF]/55 hover:bg-[#141F30] hover:shadow-[0_12px_32px_rgba(0,212,255,0.12)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00D4FF]/30 bg-[#080D18] text-[#00D4FF] transition-transform duration-200 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#9AA9BC] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00D4FF]" />
                  </div>

                  <p className="mt-4 font-mono text-[10px] font-semibold tracking-[0.18em] text-[#00D4FF] uppercase">
                    {item.eyebrow}
                  </p>
                  <h3 className="mt-1 font-heading text-lg font-bold text-[#F4F7FC] transition-colors group-hover:text-[#00D4FF]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#9AA9BC] sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </Link>
            )
          })}
        </div>

        {/* Compact Modern Join / Connect Bar */}
        <div className="relative mt-6 flex flex-col items-start justify-between gap-5 overflow-hidden rounded-3xl border border-white/10 bg-[#101827]/90 p-6 sm:mt-8 sm:flex-row sm:items-center sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#00D4FF]/50 to-transparent"
          />
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#00D4FF] uppercase">
              RVSCET Jamshedpur • Dept. of EEE
            </p>
            <h2 className="mt-1.5 font-heading text-2xl font-bold text-[#F4F7FC] sm:text-3xl">
              Your ideas deserve a circuit.
            </h2>
          </div>

          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={handleJoin}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00D4FF] to-[#3678FF] px-6 py-3 text-sm font-semibold text-[#080D18] shadow-[0_0_24px_rgba(0,212,255,0.28)] transition-all hover:brightness-110"
            >
              Become a Member
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-[#080D18]/80 px-5 py-3 text-sm font-semibold text-[#F4F7FC] transition-colors hover:border-[#00D4FF] hover:text-[#00D4FF]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
