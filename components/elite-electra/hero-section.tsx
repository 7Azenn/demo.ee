"use client"

import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, ChevronDown } from "lucide-react"
import { HeroRobot } from "./hero-robot"

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion()

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  return (
    <section
      id="home"
      className="relative flex items-center overflow-hidden bg-[#080D18] pt-20 pb-8 sm:pt-24 sm:pb-12 lg:min-h-[calc(100vh-20px)] lg:pt-24 lg:pb-10"
    >
      {/* Subtle Circuit Grid & Studio Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-circuit-grid opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 -left-40 h-[440px] w-[440px] rounded-full bg-[#3678FF]/12 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[460px] w-[460px] rounded-full bg-[#00D4FF]/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-12 items-start gap-x-1 gap-y-2 sm:gap-x-6 lg:items-center lg:gap-x-10 lg:gap-y-0">
          {/* 1. Straight Single-Line Eyebrow with RVSCET Logo */}
          <motion.div
            {...fadeUp(0.05)}
            className="col-span-12 mb-1 flex items-center gap-2 whitespace-nowrap text-[8.5px] font-semibold tracking-[0.1em] text-[#00D4FF] uppercase min-[380px]:text-[9.5px] sm:mb-2 sm:gap-3 sm:text-[11px] sm:tracking-[0.2em] lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:mb-4 lg:self-end"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-0.5 shadow-[0_0_14px_rgba(0,212,255,0.22)] ring-1 ring-[#00D4FF]/40 sm:h-8 sm:w-8">
              <img
                src="/rvscet-logo.jpg"
                alt="RVS College of Engineering and Technology Logo"
                className="h-full w-full object-contain"
              />
            </span>
            <span aria-hidden="true" className="hidden h-px w-4 shrink-0 bg-[#00D4FF] sm:block sm:w-5" />
            <span>RVS COLLEGE OF ENGINEERING &amp; TECHNOLOGY</span>
          </motion.div>

          {/* 2. Left Side: Editorial Typography */}
          <div className="col-span-6 flex flex-col items-start pt-1 lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start lg:pt-0">
            <motion.h1
              {...fadeUp(0.1)}
              className="font-heading text-[1.7rem] font-bold leading-[0.98] tracking-tight text-[#F4F7FC] min-[400px]:text-[1.92rem] sm:text-6xl md:text-[4.25rem] xl:text-[5.25rem]"
            >
              ENGINEERING
              <span className="block bg-gradient-to-r from-[#00D4FF] via-[#80E9FF] to-[#3678FF] bg-clip-text text-transparent">
                WHAT&apos;S NEXT.
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.18)}
              className="mt-2.5 max-w-xl text-[13.5px] leading-relaxed text-[#9AA9BC] sm:mt-5 sm:text-lg"
            >
              Where curiosity meets circuitry, ideas become innovations, and future engineers
              turn possibilities into reality.
            </motion.p>

            {/* Classy Left-Bordered Tagline */}
            <motion.div
              {...fadeUp(0.24)}
              className="mt-3 border-l-2 border-[#00D4FF] pl-2.5 sm:mt-6 sm:pl-3.5"
            >
              <p className="font-display text-[12.5px] font-medium leading-snug tracking-wide text-[#F4F7FC]/95 sm:text-sm">
                Empowering Ideas, Energising Innovations.
              </p>
            </motion.div>

            {/* Desktop Action Buttons (inline inside left column on sm+) */}
            <motion.div
              {...fadeUp(0.3)}
              className="mt-8 hidden w-auto flex-row items-center gap-3.5 sm:flex"
            >
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#00D4FF] to-[#3678FF] px-6 py-3.5 text-sm font-semibold text-[#080D18] shadow-[0_0_24px_rgba(0,212,255,0.28)] transition-all duration-200 hover:brightness-110 hover:shadow-[0_0_32px_rgba(0,212,255,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
              >
                <span>Explore Our Club</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-white/15 bg-[#101827]/75 px-6 py-3.5 text-sm font-semibold text-[#F4F7FC] transition-all duration-200 hover:border-[#00D4FF]/60 hover:bg-[#141F30] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
              >
                Discover Our Projects
              </Link>
            </motion.div>

            {/* Architectural Meta Line */}
            <motion.div
              {...fadeUp(0.36)}
              className="mt-7 hidden w-full items-center gap-5 border-t border-white/10 pt-5 text-xs tracking-wide text-[#9AA9BC] sm:flex"
            >
              <span className="font-semibold text-[#F4F7FC]">ELITE ELECTRA</span>
              <span aria-hidden="true" className="h-3 w-px bg-white/15" />
              <span>Electrical &amp; Electronics Engineering</span>
              <span aria-hidden="true" className="h-3 w-px bg-white/15" />
              <span>Jamshedpur, India</span>
            </motion.div>
          </div>

          {/* 3. Right Side: Single 3D Spline Robot Instance (spans both rows on desktop) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-6 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2 lg:self-center"
          >
            <HeroRobot />
          </motion.div>

          {/* 4. Mobile Action Buttons below the side-by-side split */}
          <motion.div
            {...fadeUp(0.3)}
            className="col-span-12 mt-2 flex w-full flex-row items-center gap-2.5 sm:hidden"
          >
            <Link
              href="/about"
              className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#00D4FF] to-[#3678FF] px-3.5 py-2.5 text-xs font-semibold text-[#080D18] shadow-[0_0_24px_rgba(0,212,255,0.28)]"
            >
              <span>Explore Our Club</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex flex-1 items-center justify-center whitespace-nowrap rounded-full border border-white/15 bg-[#101827]/75 px-3.5 py-2.5 text-xs font-semibold text-[#F4F7FC]"
            >
              Discover Projects
            </Link>
          </motion.div>
        </div>

        {/* Subtle Scroll Cue */}
        <div className="mt-6 hidden justify-center lg:flex">
          <a
            href="#explore"
            aria-label="Scroll to Explore Elite Electra"
            className="inline-flex flex-col items-center gap-1 text-[10px] font-medium tracking-[0.24em] text-[#9AA9BC]/75 uppercase transition-colors hover:text-[#00D4FF]"
          >
            <span>Explore</span>
            <ChevronDown className="h-3.5 w-3.5 animate-bounce text-[#00D4FF]" />
          </a>
        </div>
      </div>
    </section>
  )
}
