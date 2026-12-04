"use client"

import { useEffect, useRef, useState } from "react"
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion"
import { ArrowUp } from "lucide-react"
import { EASE_GENTLE } from "./motion-primitives"

export function ScrollChrome() {
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  })
  const progressValue = prefersReducedMotion ? scrollYProgress : smoothProgress

  const [showTop, setShowTop] = useState(false)
  const showTopRef = useRef(false)
  const glowRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 480
      if (next !== showTopRef.current) {
        showTopRef.current = next
        setShowTop(next)
      }
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // GPU-composited pointer glow on fine-pointer desktops without React re-renders
  useEffect(() => {
    if (prefersReducedMotion) return
    if (typeof window === "undefined" || !window.matchMedia("(pointer: fine)").matches) {
      return
    }

    let rafId = 0
    let latestX = -360
    let latestY = -360
    let visible = false

    const applyTransform = () => {
      rafId = 0
      const el = glowRef.current
      if (!el) return
      el.style.transform = `translate3d(${latestX - 180}px, ${latestY - 180}px, 0)`
      el.style.opacity = visible ? "1" : "0"
    }

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyTransform)
      }
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      latestX = event.clientX
      latestY = event.clientY
      visible = true
      schedule()
    }

    const onMouseLeave = () => {
      visible = false
      schedule()
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true })
    document.addEventListener("mouseleave", onMouseLeave)

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener("pointermove", onPointerMove)
      document.removeEventListener("mouseleave", onMouseLeave)
    }
  }, [prefersReducedMotion])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    })
  }

  return (
    <>
      {/* Top Scroll Progress Rail */}
      <div
        className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-white/[0.04]"
        aria-hidden="true"
      >
        <motion.div
          className="h-full w-full origin-left bg-gradient-to-r from-[#3678FF] via-[#00D4FF] to-[#80E9FF] will-change-transform"
          style={{ scaleX: progressValue }}
        />
      </div>

      {/* GPU-Composited Ambient Pointer Glow (Desktop fine pointer only) */}
      {!prefersReducedMotion && (
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-30 hidden h-[360px] w-[360px] rounded-full opacity-0 transition-opacity duration-200 will-change-transform md:block"
          style={{
            background:
              "radial-gradient(circle, rgba(0, 212, 255, 0.055) 0%, rgba(0, 212, 255, 0.015) 45%, transparent 72%)",
          }}
        />
      )}

      {/* Back to Top Button with Circular Scroll Progress Ring */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.94 }}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            transition={{ duration: 0.2, ease: EASE_GENTLE }}
            className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#101827]/95 text-[#00D4FF] shadow-[0_6px_24px_rgba(0,212,255,0.22)] transition-colors duration-200 hover:bg-[#141F30] hover:text-[#F4F7FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
          >
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
              viewBox="0 0 44 44"
              aria-hidden="true"
            >
              <circle
                cx="22"
                cy="22"
                r="20"
                fill="none"
                stroke="rgba(0, 212, 255, 0.2)"
                strokeWidth="1.5"
              />
              <motion.circle
                cx="22"
                cy="22"
                r="20"
                fill="none"
                stroke="#00D4FF"
                strokeWidth="1.75"
                strokeLinecap="round"
                style={{
                  pathLength: progressValue,
                }}
              />
            </svg>
            <ArrowUp className="relative z-10 h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}
