"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { BrandLogo } from "./brand-logo"

export function Preloader() {
  const [visible, setVisible] = useState(true)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const delay = prefersReducedMotion ? 120 : 550
    const timer = window.setTimeout(() => {
      setVisible(false)
    }, delay)

    return () => window.clearTimeout(timer)
  }, [prefersReducedMotion])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: "easeOut" } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080D18] px-6"
          aria-hidden="true"
        >
          <div className="relative flex flex-col items-center gap-5">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <BrandLogo size="lg" showSubtitle />
            </motion.div>

            <div className="h-[2px] w-48 overflow-hidden rounded-full bg-[#141F30]">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{
                  duration: prefersReducedMotion ? 0.1 : 0.48,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full w-full bg-gradient-to-r from-[#3678FF] via-[#00D4FF] to-[#3678FF]"
              />
            </div>

            <p className="font-display text-xs tracking-[0.22em] text-[#9AA9BC] uppercase">
              Empowering Ideas, Energising Innovations
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
