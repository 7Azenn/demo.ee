"use client"

import { useRouter } from "next/navigation"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, ExternalLink, Zap } from "lucide-react"
import { siteConfig } from "@/lib/data/site-config"
import { navigateToContactWithSubject } from "./navbar"

export function JoinSection() {
  const router = useRouter()
  const prefersReducedMotion = useReducedMotion()

  const handleBecomeMember = () => {
    if (siteConfig.membershipRegistrationUrl) {
      window.open(siteConfig.membershipRegistrationUrl, "_blank", "noopener,noreferrer")
      return
    }
    navigateToContactWithSubject("Club Membership Inquiry", router)
  }

  return (
    <section className="relative overflow-hidden bg-[#080D18] py-10 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-circuit-grid opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,212,255,0.16)_0%,rgba(54,120,255,0.08)_50%,transparent_75%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-[#00D4FF]/30 bg-[#101827]/90 p-6 text-center shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-12 lg:p-16"
        >
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/30 bg-[#141F30] px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-[#00D4FF] uppercase">
            <Zap className="h-3.5 w-3.5" />
            Join Elite Electra
          </div>

          <h2 className="mt-4 font-heading text-2xl font-bold tracking-tight text-[#F4F7FC] sm:mt-6 sm:text-4xl lg:text-5xl">
            YOUR IDEAS DESERVE{" "}
            <span className="text-[#00D4FF]">A CIRCUIT.</span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#9AA9BC] sm:mt-5 sm:text-lg">
            Have a passion for technology, electronics, and innovation? Join a community of
            curious minds and start building something extraordinary.
          </p>

          <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:mt-9 sm:flex-row">
            <button
              type="button"
              onClick={handleBecomeMember}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#3678FF] px-7 py-3 text-sm font-semibold text-[#080D18] shadow-[0_0_28px_rgba(0,212,255,0.32)] transition-all duration-200 hover:brightness-110 hover:shadow-[0_0_38px_rgba(0,212,255,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] sm:w-auto sm:py-3.5"
            >
              Become a Member
              {siteConfig.membershipRegistrationUrl ? (
                <ExternalLink className="h-4 w-4" />
              ) : (
                <ArrowRight className="h-4 w-4" />
              )}
            </button>
          </div>

          {!siteConfig.membershipRegistrationUrl && (
            <p className="mt-4 hidden text-xs text-[#9AA9BC] sm:block">
              Opens the membership inquiry form below — or configure an external registration
              form URL in <code className="text-[#00D4FF]">lib/data/site-config.ts</code>.
            </p>
          )}
        </motion.div>
      </div>
    </section>
  )
}
