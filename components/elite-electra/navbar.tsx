"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { siteConfig } from "@/lib/data/site-config"
import { BrandLogo } from "./brand-logo"
import { EASE_GENTLE } from "./motion-primitives"

export function navigateToContactWithSubject(
  subject: string,
  router?: ReturnType<typeof useRouter>,
) {
  if (typeof window === "undefined") return

  const contactEl = document.getElementById("contact")
  if (contactEl && window.location.pathname === "/contact") {
    window.dispatchEvent(
      new CustomEvent("elite-electra:contact-prefill", {
        detail: { subject },
      }),
    )
    contactEl.scrollIntoView({ behavior: "smooth" })
    return
  }

  const target = `/contact?subject=${encodeURIComponent(subject)}`
  if (router) {
    router.push(target)
  } else {
    window.location.href = target
  }
}

export function Navbar({ isSubPage: _isSubPage }: { isSubPage?: boolean } = {}) {
  const pathname = usePathname()
  const router = useRouter()
  const prefersReducedMotion = useReducedMotion()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const scrolledRef = useRef(false)

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 16
      if (next !== scrolledRef.current) {
        scrolledRef.current = next
        setScrolled(next)
      }
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const handleJoinClick = () => {
    setIsOpen(false)
    if (siteConfig.membershipRegistrationUrl) {
      window.open(siteConfig.membershipRegistrationUrl, "_blank", "noopener,noreferrer")
      return
    }
    navigateToContactWithSubject("Club Membership Inquiry", router)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-b from-[#080D18] via-[#080D18]/85 to-transparent px-4 pt-3 pb-2 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div
          className={`flex h-14 items-center justify-between rounded-full border px-4 transition-colors duration-200 backdrop-blur-md sm:h-16 sm:px-6 ${
            scrolled || isOpen
              ? "border-[#00D4FF]/30 bg-[#080D18]/94 shadow-[0_10px_36px_rgba(0,0,0,0.55)]"
              : "border-white/15 bg-[#080D18]/85 shadow-[0_6px_24px_rgba(0,0,0,0.35)]"
          }`}
        >
          {/* Left: Logo & Club Name */}
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
          >
            <BrandLogo size="sm" />
          </Link>

          {/* Center: Desktop Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {siteConfig.navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? "bg-[#00D4FF]/12 text-[#00D4FF] ring-1 ring-[#00D4FF]/35"
                      : "text-[#9AA9BC] hover:bg-white/5 hover:text-[#F4F7FC]"
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                </Link>
              )
            })}
          </nav>

          {/* Right: Join the Club CTA & Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleJoinClick}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#00D4FF] to-[#3678FF] px-4 py-2 text-sm font-semibold text-[#080D18] whitespace-nowrap shadow-[0_0_20px_rgba(0,212,255,0.28)] transition-all duration-200 hover:brightness-110 hover:shadow-[0_0_28px_rgba(0,212,255,0.45)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
            >
              Join the Club
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-menu"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#101827] text-[#F4F7FC] transition-colors hover:border-[#00D4FF]/40 hover:text-[#00D4FF] lg:hidden"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu (GPU transform/opacity only — no height layout thrashing) */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_GENTLE }}
              className="mt-2 lg:hidden"
            >
              <div className="rounded-3xl border border-[#00D4FF]/25 bg-[#080D18]/96 p-4 shadow-2xl backdrop-blur-md">
                <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                  {siteConfig.navLinks.map((link) => {
                    const isActive = pathname === link.href
                    return (
                      <Link
                        key={link.id}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex items-center justify-between rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? "border border-[#00D4FF]/30 bg-[#141F30] text-[#00D4FF]"
                            : "text-[#9AA9BC] hover:bg-[#141F30]/60 hover:text-[#F4F7FC]"
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF]" />
                        )}
                      </Link>
                    )
                  })}
                </nav>

                <div className="mt-4 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={handleJoinClick}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00D4FF] to-[#3678FF] px-4 py-2.5 text-sm font-semibold text-[#080D18]"
                  >
                    Join the Club
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
