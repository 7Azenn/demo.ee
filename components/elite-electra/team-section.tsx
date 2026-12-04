"use client"

import { motion, useReducedMotion } from "framer-motion"
import { ExternalLink, Linkedin, UserCheck } from "lucide-react"
import { teamMembers } from "@/lib/data/team"

function MemberAvatar({
  name,
  photoUrl,
  index,
}: {
  name: string
  photoUrl: string | null
  index: number
}) {
  if (photoUrl) {
    return (
      <img
        src={photoUrl}
        alt={name}
        className="h-12 w-12 rounded-xl border border-[#00D4FF]/35 object-cover sm:h-20 sm:w-20 sm:rounded-2xl"
        loading="lazy"
      />
    )
  }

  return (
    <div
      aria-hidden="true"
      className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border border-[#00D4FF]/30 bg-[#080D18] sm:h-20 sm:w-20 sm:rounded-2xl"
    >
      <div className="absolute inset-0 bg-circuit-dots opacity-50" />
      <div className="relative z-10 flex flex-col items-center">
        <UserCheck className="h-5 w-5 text-[#00D4FF] sm:h-7 sm:w-7" />
        <span className="mt-0.5 hidden font-mono text-[10px] tracking-widest text-[#9AA9BC] sm:mt-1 sm:block">
          EE-0{index + 1}
        </span>
      </div>
    </div>
  )
}

export function TeamSection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="team"
      className="relative border-t border-white/5 bg-[#101827] py-12 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/25 bg-[#141F30] px-3.5 py-1 text-xs font-semibold tracking-[0.18em] text-[#00D4FF] uppercase">
              Our Team
            </span>
            <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight text-[#F4F7FC] sm:mt-4 sm:text-4xl lg:text-5xl">
              THE PEOPLE BEHIND{" "}
              <span className="text-[#00D4FF]">THE INNOVATION.</span>
            </h2>
          </div>

          <p className="hidden max-w-md text-sm text-[#9AA9BC] sm:block">
            Managed centrally via <code className="text-[#00D4FF]">lib/data/team.ts</code>.
            Replace placeholder role cards with verified office-bearer names, photos, and
            LinkedIn links.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-3">
          {teamMembers.map((member, index) => (
            <motion.article
              key={member.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group flex h-full flex-col justify-between rounded-2xl border border-[#00D4FF]/15 bg-[#141F30] p-3.5 transition-all duration-300 hover:border-[#00D4FF]/55 hover:shadow-[0_12px_32px_rgba(0,212,255,0.12)] sm:p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-2 sm:gap-4">
                  <MemberAvatar
                    name={member.name}
                    photoUrl={member.photoUrl}
                    index={index}
                  />
                  {member.isPlaceholder && (
                    <span className="hidden rounded-md border border-white/10 bg-[#080D18] px-2.5 py-1 text-[10px] font-medium tracking-wider text-[#9AA9BC] uppercase sm:inline-block">
                      Role Slot
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-heading text-sm font-bold text-[#F4F7FC] sm:mt-5 sm:text-lg">
                  {member.name}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-[#00D4FF] sm:mt-1 sm:text-sm">
                  {member.designation}
                </p>
                <p className="mt-1 text-[11px] text-[#9AA9BC] sm:mt-1.5 sm:text-xs">
                  {member.departmentYear}
                </p>
                <p className="mt-3 hidden text-xs font-medium text-[#F4F7FC]/85 sm:block">
                  Focus: <span className="text-[#9AA9BC]">{member.focusDomain}</span>
                </p>
              </div>

              <div className="mt-3 border-t border-white/10 pt-2.5 sm:mt-6 sm:pt-4">
                {member.linkedinUrl ? (
                  <a
                    href={member.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#00D4FF] transition-colors hover:text-[#F4F7FC] sm:gap-2 sm:text-xs"
                  >
                    <Linkedin className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    <span>LinkedIn</span>
                    <ExternalLink className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#9AA9BC]/70 sm:gap-2 sm:text-xs">
                    <Linkedin className="h-3.5 w-3.5 shrink-0 text-[#3678FF]/70 sm:h-4 sm:w-4" />
                    <span className="truncate">LinkedIn Pending</span>
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
