import React from "react"
import { cn } from "@/lib/utils"

interface BrandLogoProps {
  className?: string
  showSubtitle?: boolean
  size?: "sm" | "md" | "lg"
  variant?: "compact" | "full" | "icon"
}

const COMPACT_HEIGHT_CLASSES: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  sm: "h-6 sm:h-7",
  md: "h-8 sm:h-9",
  lg: "h-10 sm:h-11",
}

const ICON_SIZE_CLASSES: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  sm: "h-7 w-7",
  md: "h-9 w-9",
  lg: "h-11 w-11",
}

/**
 * Renders the official Elite Electra brand mark from /public/brand/ using the dark-theme SVG variants.
 */
export function BrandLogo({
  className,
  showSubtitle = false,
  size = "md",
  variant,
}: BrandLogoProps) {
  const resolvedVariant = variant ?? (showSubtitle ? "full" : "compact")

  if (resolvedVariant === "icon") {
    return (
      <img
        src="/brand/elite-electra-icon-dark.svg"
        alt="Elite Electra"
        width={512}
        height={512}
        decoding="async"
        className={cn("shrink-0 select-none", ICON_SIZE_CLASSES[size], className)}
      />
    )
  }

  if (resolvedVariant === "full") {
    return (
      <img
        src="/brand/elite-electra-logo-dark.svg"
        alt="Elite Electra: Empowering Ideas, Energising Innovations."
        width={1515}
        height={196}
        decoding="async"
        className={cn(
          "h-auto w-full max-w-[360px] select-none sm:max-w-[420px]",
          className,
        )}
      />
    )
  }

  return (
    <img
      src="/brand/elite-electra-logo-compact-dark.svg"
      alt="Elite Electra"
      width={1342}
      height={196}
      decoding="async"
      className={cn("w-auto shrink-0 select-none", COMPACT_HEIGHT_CLASSES[size], className)}
    />
  )
}
