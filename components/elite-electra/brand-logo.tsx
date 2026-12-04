import React from "react"
import { cn } from "@/lib/utils"

interface BrandLogoProps {
  className?: string
  showSubtitle?: boolean
  size?: "sm" | "md" | "lg"
}

export function BrandLogo({
  className,
  showSubtitle = false,
  size = "md",
}: BrandLogoProps) {
  const iconDimensions =
    size === "sm" ? "h-8 w-8" : size === "lg" ? "h-11 w-11" : "h-9 w-9"

  return (
    <div className={cn("inline-flex items-center gap-3 select-none", className)}>
      <div
        className={cn(
          "relative flex shrink-0 items-center justify-center rounded-xl border border-[#00D4FF]/35 bg-[#101827] shadow-[0_0_20px_rgba(0,212,255,0.16)]",
          iconDimensions,
        )}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-5/6 w-5/6"
          aria-hidden="true"
        >
          <path
            d="M7 11H12L15 14"
            stroke="#3678FF"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M33 29H28L25 26"
            stroke="#3678FF"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="7" cy="11" r="1.75" fill="#00D4FF" />
          <circle cx="33" cy="29" r="1.75" fill="#00D4FF" />
          <path
            d="M22.2 6.5L12.5 21H19.6L17.4 33.5L27.8 18.4H20.5L22.2 6.5Z"
            fill="url(#brand-bolt-grad)"
          />
          <defs>
            <linearGradient
              id="brand-bolt-grad"
              x1="12.5"
              y1="6.5"
              x2="27.8"
              y2="33.5"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#00D4FF" />
              <stop offset="1" stopColor="#3678FF" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span className="font-heading text-base font-bold tracking-[0.12em] text-[#F4F7FC] whitespace-nowrap">
          ELITE <span className="text-[#00D4FF]">ELECTRA</span>
        </span>
        {showSubtitle && (
          <span className="mt-1 text-[10px] font-medium tracking-[0.2em] text-[#9AA9BC] uppercase whitespace-nowrap">
            EEE Club • RVSCET
          </span>
        )}
      </div>
    </div>
  )
}
