"use client"

import { useEffect, useState } from "react"
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion"
import { ArrowUp } from "lucide-react"

export function ScrollChrome() {
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  })

  const [showTop, setShowTop] = useState(false)
  const [pointer, setPointer] = useState<{ x: number; y: number; visible: boolean }>({
    x: -200,
    y: -200,
    visible: false,
  })

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 480)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) return

    let rafId = 0
    const updatePointer = (x: number, y: number) => {
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        setPointer({ x, y, visible: true })
      })
    }

    const onPointerMove = (event: PointerEvent) => {
      updatePointer(event.clientX, event.clientY)
    }
    const onPointerDown = (event: PointerEvent) => {
      updatePointer(event.clientX, event.clientY)
    }
    const onTouchMove = (event: TouchEvent) => {
      if (event.touches.length > 0) {
        updatePointer(event.touches[0].clientX, event.touches[0].clientY)
      }
    }
    const onMouseLeave = () => {
      setPointer((prev) => ({ ...prev, visible: false }))
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true })
    window.addEventListener("pointerdown", onPointerDown, { passive: true })
    window.addEventListener("touchmove", onTouchMove, { passive: true })
    document.addEventListener("mouseleave", onMouseLeave)
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerdown", onPointerDown)
      window.removeEventListener("touchmove", onTouchMove)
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
      {/* Top Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#3678FF] via-[#00D4FF] to-[#3678FF]"
        style={{ scaleX }}
        aria-hidden="true"
      />

      {/* Lightweight Ambient Pointer Glow (Desktop fine pointer only) */}
      {!prefersReducedMotion && pointer.visible && (
        <div
          className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
          style={{
            background: `radial-gradient(360px circle at ${pointer.x}px ${pointer.y}px, rgba(0, 212, 255, 0.045), transparent 70%)`,
          }}
          aria-hidden="true"
        />
      )}

      {/* Back to Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#00D4FF]/35 bg-[#101827]/90 text-[#00D4FF] shadow-[0_0_24px_rgba(0,212,255,0.2)] backdrop-blur-md transition-all duration-300 hover:border-[#00D4FF] hover:bg-[#141F30] hover:text-[#F4F7FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] ${
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </>
  )
}
