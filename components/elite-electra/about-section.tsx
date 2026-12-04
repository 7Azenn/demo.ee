"use client"

import { motion, useReducedMotion } from "framer-motion"
import { BookOpenCheck, Cpu, Lightbulb, Wrench } from "lucide-react"

const pillars = [
  {
    number: "01",
    label: "LEARN",
    description:
      "Explore electrical engineering, electronics, embedded systems, and emerging technologies.",
    icon: BookOpenCheck,
  },
  {
    number: "02",
    label: "BUILD",
    description:
      "Turn theoretical knowledge into practical projects, prototypes, and working systems.",
    icon: Wrench,
  },
  {
    number: "03",
    label: "INNOVATE",
    description:
      "Collaborate, experiment, solve problems, and develop ideas that make a difference.",
    icon: Lightbulb,
  },
]

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/5 bg-[#101827] py-12 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-circuit-dots opacity-35"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12">
          {/* Left narrative + Technical schematic badge */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/25 bg-[#141F30] px-3 py-1 text-xs font-semibold tracking-[0.18em] text-[#00D4FF] uppercase">
              About Elite Electra
            </span>

            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight tracking-tight text-[#F4F7FC] sm:text-4xl">
              MORE THAN A CLUB.{" "}
              <span className="text-[#00D4FF]">A CULTURE OF INNOVATION.</span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#9AA9BC]">
              Elite Electra is the Electrical and Electronics Engineering student club of RVS
              College of Engineering and Technology, Jamshedpur. It is a collaborative platform
              where passionate students explore emerging technologies, develop practical
              engineering skills, experiment with innovative ideas, and transform concepts into
              real-world solutions.
            </p>

            {/* Technical Circuit Illustration Panel */}
            <div className="mt-8 hidden rounded-2xl border border-[#00D4FF]/20 bg-[#080D18]/80 p-5 sm:block">
              <div className="flex items-center justify-between text-xs text-[#9AA9BC]">
                <span className="inline-flex items-center gap-2 font-heading font-semibold tracking-wider text-[#F4F7FC] uppercase">
                  <Cpu className="h-4 w-4 text-[#00D4FF]" />
                  EEE Student Innovation Lab
                </span>
                <span className="font-mono text-[11px] text-[#00D4FF]">RVSCET // JSR</span>
              </div>

              <svg
                viewBox="0 0 420 96"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="mt-4 w-full"
                aria-hidden="true"
              >
                <path
                  d="M12 48H68L86 24H142L160 48H218L236 72H292L310 48H408"
                  stroke="#00D4FF"
                  strokeOpacity="0.55"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 72H112L130 48H188"
                  stroke="#3678FF"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <path
                  d="M236 24H336L354 48"
                  stroke="#3678FF"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                {[
                  { cx: 12, cy: 48 },
                  { cx: 114, cy: 24 },
                  { cx: 189, cy: 48 },
                  { cx: 264, cy: 72 },
                  { cx: 354, cy: 48 },
                  { cx: 408, cy: 48 },
                ].map((pt, idx) => (
                  <g key={idx}>
                    <circle cx={pt.cx} cy={pt.cy} r="5" fill="#080D18" stroke="#00D4FF" strokeWidth="2" />
                    <circle cx={pt.cx} cy={pt.cy} r="2" fill="#00D4FF" />
                  </g>
                ))}
              </svg>
            </div>
          </motion.div>

          {/* Right 3 Feature Cards: 01 LEARN, 02 BUILD, 03 INNOVATE */}
          <div className="grid gap-3.5 sm:grid-cols-1 sm:gap-5 lg:col-span-7">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon
              return (
                <motion.div
                  key={pillar.number}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="group relative overflow-hidden rounded-2xl border border-[#00D4FF]/15 bg-[#141F30] p-4 transition-all duration-300 hover:border-[#00D4FF]/50 hover:shadow-[0_0_28px_rgba(0,212,255,0.12)] sm:p-7"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#00D4FF]/30 bg-[#080D18] text-[#00D4FF] transition-colors group-hover:border-[#00D4FF] group-hover:bg-[#00D4FF]/10">
                        <Icon className="h-5 w-5" />
                      </div>

                      <div>
                        <div className="flex items-center gap-3">
                          <span className="font-display text-xs font-semibold tracking-[0.2em] text-[#00D4FF]">
                            {pillar.number}
                          </span>
                          <span className="h-px w-6 bg-[#00D4FF]/40" />
                          <h3 className="font-heading text-xl font-bold tracking-wide text-[#F4F7FC]">
                            {pillar.label}
                          </h3>
                        </div>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#9AA9BC] sm:text-base">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
