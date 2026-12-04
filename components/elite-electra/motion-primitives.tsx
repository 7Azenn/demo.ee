"use client"

import type React from "react"
import { MotionConfig } from "framer-motion"

/** Smooth deceleration curve suited for subtle, restrained UI motion. */
export const EASE_GENTLE = [0.22, 1, 0.36, 1] as const

/** Shared viewport reveal threshold so elements animate cleanly once on entry. */
export const VIEWPORT_ONCE = { once: true, amount: 0.1 } as const

/**
 * Global Framer Motion configuration wrapper.
 * Automatically honors the user's OS `prefers-reduced-motion` preference.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: EASE_GENTLE }}>
      {children}
    </MotionConfig>
  )
}
