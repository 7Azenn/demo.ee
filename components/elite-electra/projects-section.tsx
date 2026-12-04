"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowRight, ExternalLink, Info, Layers, X } from "lucide-react"
import {
  clubProjects,
  projectCategories,
  type ClubProject,
  type ProjectCategory,
} from "@/lib/data/projects"
import { navigateToContactWithSubject } from "./navbar"
import { EASE_GENTLE } from "./motion-primitives"

function ProjectBlueprintVisual({
  code,
  variant,
}: {
  code: string
  variant: "cyan" | "blue"
}) {
  const stroke = variant === "cyan" ? "#00D4FF" : "#3678FF"
  return (
    <div className="relative h-24 w-full overflow-hidden rounded-t-2xl border-b border-white/10 bg-[#080D18] sm:h-40">
      <div className="absolute inset-0 bg-circuit-grid opacity-75" />
      <svg
        viewBox="0 0 360 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M20 96H82L108 60H176L200 84H268L296 44H342"
          stroke={stroke}
          strokeOpacity="0.65"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M44 40H136L158 60"
          stroke="#9AA9BC"
          strokeOpacity="0.3"
          strokeWidth="1.25"
          strokeDasharray="4 4"
        />
        <rect
          x="148"
          y="42"
          width="64"
          height="52"
          rx="8"
          fill="#101827"
          stroke={stroke}
          strokeOpacity="0.6"
          strokeWidth="1.5"
        />
        <circle cx="180" cy="68" r="10" stroke={stroke} strokeWidth="1.5" />
        <circle cx="180" cy="68" r="3" fill={stroke} />
        <circle cx="82" cy="96" r="3.5" fill={stroke} />
        <circle cx="296" cy="44" r="3.5" fill={stroke} />
      </svg>
      <span className="absolute top-3 left-3 z-20 rounded-md border border-white/10 bg-[#101827]/90 px-2.5 py-1 font-mono text-[10px] tracking-widest text-[#9AA9BC]">
        {code}
      </span>
    </div>
  )
}

export function ProjectsSection({ defaultShowAll = false }: { defaultShowAll?: boolean } = {}) {
  const router = useRouter()
  const prefersReducedMotion = useReducedMotion()
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All")
  const [showAll, setShowAll] = useState(defaultShowAll)
  const [activeProject, setActiveProject] = useState<ClubProject | null>(null)

  const filtered =
    selectedCategory === "All"
      ? clubProjects
      : clubProjects.filter((project) => project.category === selectedCategory)

  const visibleProjects = showAll ? filtered : filtered.slice(0, 3)

  useEffect(() => {
    if (!activeProject) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveProject(null)
      }
    }
    window.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [activeProject])

  const handleCollaborate = (projectName: string) => {
    setActiveProject(null)
    navigateToContactWithSubject(`Project Collaboration: ${projectName}`, router)
  }

  return (
    <section
      id="projects"
      className="relative border-t border-white/5 bg-[#101827] py-12 sm:py-24 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/25 bg-[#141F30] px-3.5 py-1 text-xs font-semibold tracking-[0.18em] text-[#00D4FF] uppercase">
              Projects Showcase
            </span>
            <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight text-[#F4F7FC] sm:mt-4 sm:text-4xl lg:text-5xl">
              IDEAS THAT TURN{" "}
              <span className="text-[#00D4FF]">INTO REALITY.</span>
            </h2>
            <p className="mt-2.5 hidden text-base text-[#9AA9BC] sm:mt-3 sm:block">
              Structured showcase for student hardware prototypes, circuit designs, and
              embedded engineering builds.
            </p>
          </div>

          <div className="hidden items-start gap-2.5 rounded-xl border border-[#3678FF]/30 bg-[#080D18]/80 px-4 py-3 text-xs text-[#9AA9BC] max-w-md sm:inline-flex">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" />
            <span>
              Illustrative <strong className="text-[#F4F7FC]">concept architectures</strong>{" "}
              representing Elite Electra&apos;s core hardware, power, and robotics build tracks.
            </span>
          </div>
        </div>

        {/* Category Filters */}
        <div className="mt-6 flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:mt-10 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {projectCategories.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedCategory(category)
                  setShowAll(defaultShowAll)
                }}
                className={`relative shrink-0 rounded-xl border px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors duration-200 sm:px-4 sm:py-2 sm:text-sm ${
                  active
                    ? "border-[#00D4FF] bg-[#00D4FF]/15 text-[#00D4FF]"
                    : "border-white/10 bg-[#141F30]/70 text-[#9AA9BC] hover:border-[#00D4FF]/40 hover:text-[#F4F7FC]"
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="mt-6 grid gap-4 sm:mt-8 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group flex h-full flex-col justify-between rounded-2xl border border-[#00D4FF]/15 bg-[#141F30] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00D4FF]/55 hover:shadow-[0_12px_36px_rgba(0,212,255,0.14)]"
            >
              <div>
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt={project.name}
                    width={640}
                    height={320}
                    decoding="async"
                    className="h-28 w-full rounded-t-2xl border-b border-white/10 object-cover sm:h-40"
                    loading="lazy"
                  />
                ) : (
                  <ProjectBlueprintVisual
                    code={project.blueprintCode}
                    variant={project.accentVariant}
                  />
                )}

                <div className="p-4 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md border border-[#3678FF]/35 bg-[#080D18] px-2.5 py-0.5 text-[10px] font-semibold text-[#00D4FF] sm:py-1 sm:text-[11px]">
                      {project.category}
                    </span>
                    {project.isConceptTrack && (
                      <span className="text-[10px] font-medium text-[#9AA9BC]/80 sm:text-[11px]">
                        Concept Track
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-heading text-lg font-bold text-[#F4F7FC] transition-colors group-hover:text-[#00D4FF] sm:mt-4 sm:text-xl">
                    {project.name}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-[#9AA9BC] sm:mt-2.5 sm:text-sm">
                    {project.shortDescription}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 sm:px-6 sm:pb-6">
                <div className="hidden flex-wrap gap-1.5 border-t border-white/10 pt-4 sm:flex">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[#080D18]/80 px-2.5 py-1 text-[11px] font-medium text-[#9AA9BC]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#00D4FF]/35 bg-[#080D18] px-4 py-2 text-xs font-semibold text-[#F4F7FC] transition-all duration-200 hover:border-[#00D4FF] hover:bg-[#00D4FF]/10 hover:text-[#00D4FF] sm:mt-5 sm:py-2.5 sm:text-sm"
                >
                  View Project
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* View All Projects Toggle */}
        {filtered.length > 3 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#00D4FF]/40 bg-[#080D18] px-6 py-3 text-sm font-semibold text-[#00D4FF] transition-all duration-200 hover:border-[#00D4FF] hover:bg-[#00D4FF]/10"
            >
              <Layers className="h-4 w-4" />
              {showAll ? "Show Fewer Projects" : `View All Projects (${filtered.length})`}
            </button>
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_GENTLE }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#080D18]/85 p-4 backdrop-blur-md"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22, ease: EASE_GENTLE }}
              className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#00D4FF]/35 bg-[#141F30] p-6 shadow-2xl sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#101827] text-[#9AA9BC] transition-colors hover:border-[#00D4FF] hover:text-[#F4F7FC]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center gap-2 pr-10">
                <span className="rounded-md border border-[#00D4FF]/30 bg-[#080D18] px-2.5 py-1 text-xs font-semibold text-[#00D4FF]">
                  {activeProject.category}
                </span>
                <span className="font-mono text-xs text-[#9AA9BC]">
                  {activeProject.blueprintCode}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-4 font-heading text-2xl font-bold text-[#F4F7FC]"
              >
                {activeProject.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#9AA9BC] sm:text-base">
                {activeProject.fullDescription}
              </p>

              <div className="mt-6">
                <p className="text-xs font-semibold tracking-wider text-[#F4F7FC] uppercase">
                  Technology Stack
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#3678FF]/30 bg-[#080D18] px-3 py-1 text-xs font-medium text-[#00D4FF]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row">
                {activeProject.repoOrDocUrl ? (
                  <a
                    href={activeProject.repoOrDocUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#3678FF] px-4 py-2.5 text-sm font-semibold text-[#080D18]"
                  >
                    Open Documentation
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleCollaborate(activeProject.name)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#3678FF] px-4 py-2.5 text-sm font-semibold text-[#080D18]"
                  >
                    Build or Inquire With Us
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="rounded-xl border border-white/15 bg-[#101827] px-4 py-2.5 text-sm font-semibold text-[#F4F7FC] hover:border-[#00D4FF]/40"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
