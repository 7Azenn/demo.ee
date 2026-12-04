"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowUpRight, Calendar, MapPin, Radio } from "lucide-react"
import {
  clubEvents,
  eventCategories,
  type ClubEvent,
  type EventCategory,
} from "@/lib/data/events"
import { navigateToContactWithSubject } from "./navbar"

export function EventsSection({ defaultShowAll = false }: { defaultShowAll?: boolean } = {}) {
  const router = useRouter()
  const prefersReducedMotion = useReducedMotion()
  const [selectedCategory, setSelectedCategory] = useState<"All" | EventCategory>("All")
  const [showAllMobile, setShowAllMobile] = useState(defaultShowAll)

  const filteredEvents =
    selectedCategory === "All"
      ? clubEvents
      : clubEvents.filter((ev) => ev.category === selectedCategory)

  const handleEventInquiry = (eventItem: ClubEvent) => {
    if (eventItem.registrationUrl) {
      window.open(eventItem.registrationUrl, "_blank", "noopener,noreferrer")
      return
    }
    navigateToContactWithSubject(`Event Inquiry: ${eventItem.title}`, router)
  }

  return (
    <section id="events" className="relative bg-[#080D18] py-12 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-circuit-dots opacity-30"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/25 bg-[#101827] px-3.5 py-1 text-xs font-semibold tracking-[0.18em] text-[#00D4FF] uppercase">
            Events &amp; Activities
          </span>
          <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight text-[#F4F7FC] sm:mt-4 sm:text-4xl lg:text-5xl">
            LEARN. COMPETE.{" "}
            <span className="text-[#00D4FF]">EXPERIENCE.</span>
          </h2>
          <p className="mt-3 hidden text-base text-[#9AA9BC] sm:mt-4 sm:block sm:text-lg">
            Technical workshops, hardware exhibitions, robotics arenas, innovation challenges,
            seminars, and live lab demonstrations hosted by Elite Electra.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-6 flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:mt-10 sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0">
          {eventCategories.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category)
                  setShowAllMobile(false)
                }}
                className={`shrink-0 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 sm:py-2 sm:text-sm ${
                  active
                    ? "border-[#00D4FF] bg-[#00D4FF]/15 text-[#00D4FF]"
                    : "border-white/10 bg-[#101827] text-[#9AA9BC] hover:border-[#00D4FF]/40 hover:text-[#F4F7FC]"
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Events Grid */}
        <div className="mt-6 grid gap-4 sm:mt-10 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((eventItem, index) => (
            <motion.article
              key={eventItem.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className={`group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#00D4FF]/15 bg-[#141F30] transition-all duration-300 hover:border-[#00D4FF]/55 hover:shadow-[0_12px_32px_rgba(0,212,255,0.12)] ${
                !showAllMobile && index >= 3 ? "hidden sm:flex" : "flex"
              }`}
            >
              <div>
                {eventItem.imageUrl ? (
                  <img
                    src={eventItem.imageUrl}
                    alt={eventItem.title}
                    className="h-32 w-full border-b border-white/10 object-cover sm:h-40"
                    loading="lazy"
                  />
                ) : (
                  <div className="relative flex flex-col justify-between gap-2 overflow-hidden border-b border-white/10 bg-[#101827] p-4 sm:h-36 sm:p-5">
                    <div className="absolute inset-0 bg-circuit-grid opacity-60" />
                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="rounded-md border border-[#00D4FF]/30 bg-[#080D18] px-2.5 py-0.5 text-[10px] font-semibold text-[#00D4FF] sm:py-1 sm:text-[11px]">
                        {eventItem.category}
                      </span>
                      <Radio className="h-4 w-4 shrink-0 text-[#3678FF]" />
                    </div>
                    <div className="relative z-10 flex items-center gap-2 text-xs font-medium text-[#F4F7FC]">
                      <Calendar className="h-3.5 w-3.5 text-[#00D4FF]" />
                      <span>{eventItem.dateLabel}</span>
                    </div>
                  </div>
                )}

                <div className="p-4 sm:p-6">
                  <h3 className="font-heading text-lg font-bold text-[#F4F7FC] transition-colors group-hover:text-[#00D4FF] sm:text-xl">
                    {eventItem.title}
                  </h3>

                  <div className="mt-2 flex items-center gap-2 text-xs text-[#9AA9BC]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#3678FF]" />
                    <span>{eventItem.venue}</span>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-[#9AA9BC] sm:mt-3.5 sm:text-sm">
                    {eventItem.description}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 sm:px-6 sm:pb-6">
                <button
                  type="button"
                  onClick={() => handleEventInquiry(eventItem)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#00D4FF]/30 bg-[#080D18] px-4 py-2 text-xs font-semibold text-[#F4F7FC] transition-all duration-200 hover:border-[#00D4FF] hover:bg-[#00D4FF]/10 hover:text-[#00D4FF] sm:py-2.5 sm:text-sm"
                >
                  {eventItem.registrationUrl ? "Register Now" : "Request Event Updates"}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {filteredEvents.length > 3 && (
          <div className="mt-6 flex justify-center sm:hidden">
            <button
              type="button"
              onClick={() => setShowAllMobile((prev) => !prev)}
              className="rounded-xl border border-[#00D4FF]/35 bg-[#101827] px-5 py-2.5 text-xs font-semibold text-[#00D4FF]"
            >
              {showAllMobile ? "Show Fewer Events" : `View All Events (${filteredEvents.length})`}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
