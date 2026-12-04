'use client'

import * as React from 'react'
import * as ProgressPrimitive from '@radix-ui/react-progress'
import { motion, useReducedMotion } from 'framer-motion'

import { cn } from '@/lib/utils'

function Progress({
  className,
  value,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  const prefersReducedMotion = useReducedMotion()
  const clampedValue = Math.min(100, Math.max(0, value ?? 0))

  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={clampedValue}
      className={cn(
        'bg-primary/20 relative h-2 w-full overflow-hidden rounded-full',
        className,
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator asChild>
        <motion.div
          data-slot="progress-indicator"
          initial={prefersReducedMotion ? false : { scaleX: 0 }}
          animate={{ scaleX: clampedValue / 100 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
          }
          className="bg-primary relative h-full w-full origin-left overflow-hidden rounded-full"
        >
          {!prefersReducedMotion && clampedValue > 0 && clampedValue < 100 && (
            <motion.span
              aria-hidden="true"
              initial={{ x: '-100%', opacity: 0 }}
              animate={{ x: '200%', opacity: [0, 0.55, 0] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                repeatDelay: 1.6,
                ease: 'easeInOut',
              }}
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent"
            />
          )}
        </motion.div>
      </ProgressPrimitive.Indicator>
    </ProgressPrimitive.Root>
  )
}

export { Progress }
