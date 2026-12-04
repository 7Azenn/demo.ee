"use client"

import React, { Component, Suspense, lazy, useCallback, useEffect, useRef, useState } from "react"
import type { Application, SPEObject } from "@splinetool/runtime"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { Cpu } from "lucide-react"
import { EASE_GENTLE } from "./motion-primitives"

const ORIGINAL_ROBOT_SCENE =
  "https://prod.spline.design/UbM7F-HZcyTbZ4y3/scene.splinecode"

const Spline = lazy(() => import("@splinetool/react-spline"))

const CYBER_CYAN_FINISH = {
  armorColor: "#0EA5E9",
  chassisColor: "#0F1E36",
  visorColor: "#040812",
  keyLightColor: "#00D4FF",
  rimLightColor: "#3678FF",
} as const

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

function RobotFallback({ message }: { message: string }) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center rounded-2xl border border-[#00D4FF]/20 bg-[#101827]/70 p-6 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#00D4FF]/35 bg-[#141F30] text-[#00D4FF] shadow-[0_0_30px_rgba(0,212,255,0.18)]">
        <Cpu className="h-8 w-8" />
      </div>
      <p className="font-heading text-sm font-semibold tracking-wider text-[#F4F7FC] uppercase">
        Elite Electra Interactive Unit
      </p>
      <p className="mt-2 max-w-xs text-xs text-[#9AA9BC]">{message}</p>
    </div>
  )
}

export function HeroRobot() {
  const prefersReducedMotion = useReducedMotion()
  const [webglAvailable, setWebglAvailable] = useState<boolean | null>(null)
  const [loaded, setLoaded] = useState(false)
  const [stageVisible, setStageVisible] = useState(true)

  const stageRef = useRef<HTMLDivElement | null>(null)
  const splineRef = useRef<Application | null>(null)
  const isVisibleRef = useRef(true)
  const lastSizeRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 })
  const botBaseRef = useRef<{
    scale: { x: number; y: number; z: number }
    pos: { x: number; y: number; z: number }
  } | null>(null)
  const armorUuidsRef = useRef<Set<string>>(new Set())
  const chassisUuidsRef = useRef<Set<string>>(new Set())
  const visorUuidRef = useRef<string | null>(null)
  const extraLightsRef = useRef<{ key?: SPEObject; rim?: SPEObject }>({})

  const syncPlaybackState = useCallback(() => {
    const app = splineRef.current
    if (!app) return
    const shouldPlay = isVisibleRef.current && !document.hidden
    try {
      if (shouldPlay) {
        if (app.isStopped && typeof app.play === "function") {
          app.play()
        }
      } else if (!app.isStopped && typeof app.stop === "function") {
        app.stop()
      }
    } catch {
      // Ignore runtime pause/resume errors gracefully
    }
  }, [])

  const applyResponsiveFraming = useCallback((splineApp: Application) => {
    try {
      const bot = splineApp.findObjectByName("Bot")
      if (bot) {
        if (!botBaseRef.current) {
          botBaseRef.current = {
            scale: { x: bot.scale.x, y: bot.scale.y, z: bot.scale.z },
            pos: { x: bot.position.x, y: bot.position.y, z: bot.position.z },
          }
        }
        const base = botBaseRef.current
        const width = window.innerWidth
        const rect = stageRef.current?.getBoundingClientRect()
        let factor = 0.76
        let yOffset = 10

        if (rect && rect.width > 0 && rect.height > 0) {
          lastSizeRef.current = { w: rect.width, h: rect.height }
          if (width < 640) {
            const fit = Math.min(rect.width / 235, rect.height / 300)
            factor = Math.max(0.66, Math.min(0.8, fit))
            yOffset = 18
          } else if (width < 1024) {
            factor = 0.86
            yOffset = 16
          } else {
            factor = 0.96
            yOffset = 14
          }
        }

        bot.scale.x = base.scale.x * factor
        bot.scale.y = base.scale.y * factor
        bot.scale.z = base.scale.z * factor
        bot.position.x = base.pos.x
        bot.position.y = base.pos.y + yOffset
      }

      if (typeof splineApp.requestRender === "function") {
        splineApp.requestRender()
      }
    } catch {
      // Keep default framing if runtime object transform is unavailable
    }
  }, [])

  const classifyOriginalParts = useCallback((splineApp: Application) => {
    const armorSet = new Set<string>()
    const chassisSet = new Set<string>()
    let visorUuid: string | null = null

    try {
      const objects = splineApp.getAllObjects()
      for (const obj of objects) {
        if (obj.name === "Head 2") {
          visorUuid = obj.uuid
          continue
        }
        const mat = obj.material as
          | { layers?: Array<{ type?: string; color?: { r?: number } }> }
          | undefined
        const colorLayer = mat?.layers?.find((layer) => layer.type === "color")
        const red = colorLayer?.color?.r
        if (typeof red === "number") {
          if (red > 0.15) {
            armorSet.add(obj.uuid)
          } else {
            chassisSet.add(obj.uuid)
          }
        }
      }
    } catch {
      // Fallback safely if object classification is unavailable
    }

    armorUuidsRef.current = armorSet
    chassisUuidsRef.current = chassisSet
    visorUuidRef.current = visorUuid
  }, [])

  const applyCyberCyanFinish = useCallback((splineApp: Application) => {
    try {
      const objects = splineApp.getAllObjects()
      for (const obj of objects) {
        if (obj.uuid === visorUuidRef.current) {
          obj.color = CYBER_CYAN_FINISH.visorColor
        } else if (armorUuidsRef.current.has(obj.uuid)) {
          obj.color = CYBER_CYAN_FINISH.armorColor
        } else if (chassisUuidsRef.current.has(obj.uuid)) {
          obj.color = CYBER_CYAN_FINISH.chassisColor
        } else if (obj.name === "Point Light") {
          obj.color = CYBER_CYAN_FINISH.keyLightColor
        }
      }

      if (extraLightsRef.current.key) {
        extraLightsRef.current.key.color = CYBER_CYAN_FINISH.keyLightColor
      }
      if (extraLightsRef.current.rim) {
        extraLightsRef.current.rim.color = CYBER_CYAN_FINISH.rimLightColor
      }

      if (typeof splineApp.requestRender === "function") {
        splineApp.requestRender()
      }
    } catch {
      // Ignore runtime material styling errors gracefully
    }
  }, [])

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas")
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl")
      setWebglAvailable(Boolean(gl))
    } catch {
      setWebglAvailable(false)
    }

    return () => {
      splineRef.current = null
    }
  }, [])

  // Pause 3D WebGL loop when stage scrolls off-screen or browser tab is hidden
  useEffect(() => {
    const el = stageRef.current
    if (!el || typeof IntersectionObserver === "undefined") return

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        const nextVisible = Boolean(entry?.isIntersecting)
        isVisibleRef.current = nextVisible
        setStageVisible(nextVisible)
        syncPlaybackState()
      },
      { rootMargin: "120px 0px" },
    )

    io.observe(el)
    const onVisibilityChange = () => syncPlaybackState()
    document.addEventListener("visibilitychange", onVisibilityChange)

    return () => {
      io.disconnect()
      document.removeEventListener("visibilitychange", onVisibilityChange)
    }
  }, [syncPlaybackState])

  // Reframe only on meaningful container size changes (avoids mobile scroll/URL-bar jitter)
  useEffect(() => {
    const el = stageRef.current
    if (!el || typeof ResizeObserver === "undefined") return

    let timerId = 0
    const observer = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect
      if (!rect) return
      const dw = Math.abs(rect.width - lastSizeRef.current.w)
      const dh = Math.abs(rect.height - lastSizeRef.current.h)
      if (dw < 4 && dh < 4) return

      window.clearTimeout(timerId)
      timerId = window.setTimeout(() => {
        if (splineRef.current) {
          applyResponsiveFraming(splineRef.current)
        }
      }, 120)
    })

    observer.observe(el)
    return () => {
      window.clearTimeout(timerId)
      observer.disconnect()
    }
  }, [applyResponsiveFraming])

  // Throttled touch forwarding directly to Spline canvas while hero is visible
  useEffect(() => {
    let rafId = 0
    let pendingX = 0
    let pendingY = 0

    const dispatchTouch = () => {
      rafId = 0
      const canvas = splineRef.current?.canvas
      if (!canvas || !isVisibleRef.current) return
      canvas.dispatchEvent(
        new MouseEvent("mousemove", {
          clientX: pendingX,
          clientY: pendingY,
          bubbles: false,
        }),
      )
    }

    const onTouch = (event: TouchEvent) => {
      if (!isVisibleRef.current || !splineRef.current?.canvas || event.touches.length === 0) {
        return
      }
      const touch = event.touches[0]
      pendingX = touch.clientX
      pendingY = touch.clientY
      if (!rafId) {
        rafId = window.requestAnimationFrame(dispatchTouch)
      }
    }

    window.addEventListener("touchstart", onTouch, { passive: true })
    window.addEventListener("touchmove", onTouch, { passive: true })
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener("touchstart", onTouch)
      window.removeEventListener("touchmove", onTouch)
    }
  }, [])

  const handleLoad = async (splineApp: Application) => {
    splineRef.current = splineApp
    try {
      if (typeof splineApp.setGlobalEvents === "function") {
        splineApp.setGlobalEvents(true)
      }
    } catch {
      // ignore if global events method unavailable
    }

    classifyOriginalParts(splineApp)

    try {
      if (typeof splineApp.createObject === "function") {
        const [keyLight, rimLight] = await Promise.all([
          splineApp.createObject("PointLight", {
            name: "EE_CyanKeyLight",
            position: [260, 220, 280],
            color: CYBER_CYAN_FINISH.keyLightColor,
            intensity: 2.2,
            distance: 1600,
          }),
          splineApp.createObject("PointLight", {
            name: "EE_ElectricRimLight",
            position: [-280, 120, 180],
            color: CYBER_CYAN_FINISH.rimLightColor,
            intensity: 1.9,
            distance: 1500,
          }),
        ])
        extraLightsRef.current = { key: keyLight, rim: rimLight }
      }
    } catch {
      // Scene lights stay untouched if createObject is unsupported
    }

    applyCyberCyanFinish(splineApp)
    applyResponsiveFraming(splineApp)
    setLoaded(true)
    syncPlaybackState()
  }

  return (
    <div
      ref={stageRef}
      className="relative mx-auto flex h-[305px] w-full max-w-[680px] items-center justify-center sm:h-[460px] lg:h-[620px] xl:h-[660px]"
    >
      {/* GPU-friendly Atmospheric Radial Studio Lighting (no expensive CSS blur filter) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_46%,rgba(0,212,255,0.22)_0%,rgba(54,120,255,0.1)_42%,transparent_72%)]"
      />

      {/* Delicate Concentric Orbital Arcs */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-65"
        }`}
      >
        <div className="h-[172px] w-[172px] rounded-full border border-[#00D4FF]/16 sm:h-[360px] sm:w-[360px] lg:h-[520px] lg:w-[520px]" />
        <div
          className={`absolute h-[136px] w-[136px] rounded-full border border-dashed border-[#3678FF]/24 sm:h-[290px] sm:w-[290px] lg:h-[430px] lg:w-[430px] ${
            !prefersReducedMotion && stageVisible ? "animate-orbit-slow" : ""
          }`}
        />
      </div>

      {/* 3D Robot Canvas Stage */}
      <div className="robot-stage-mask relative z-10 h-full w-full overflow-hidden rounded-2xl">
        {webglAvailable === false ? (
          <RobotFallback message="3D WebGL view is unavailable on this device or network. Explore our domains and engineering builds below." />
        ) : webglAvailable === null ? (
          <div className="flex h-full w-full items-center justify-center">
            <div className="h-1 w-28 overflow-hidden rounded-full bg-[#141F30]">
              <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#3678FF] to-[#00D4FF]" />
            </div>
          </div>
        ) : (
          <WebGLErrorBoundary
            fallback={
              <RobotFallback message="3D WebGL view encountered an error on this browser. Explore our technical domains below." />
            }
          >
            <AnimatePresence>
              {!loaded && (
                <motion.div
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.3, ease: EASE_GENTLE } }}
                  className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-[#080D18]/45"
                >
                  <div className="h-[2.5px] w-36 overflow-hidden rounded-full bg-[#141F30] ring-1 ring-white/5">
                    <motion.div
                      initial={{ x: "-60%" }}
                      animate={prefersReducedMotion ? { x: "0%" } : { x: ["-60%", "110%"] }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 1.35, repeat: Infinity, ease: "easeInOut" }
                      }
                      className="h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#00D4FF] to-[#3678FF]"
                    />
                  </div>
                  <span className="font-heading text-[10px] tracking-[0.22em] text-[#9AA9BC] uppercase">
                    Initializing Unit
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
            <div
              className={`h-full w-full transition-opacity duration-500 ${
                loaded ? "opacity-100" : "opacity-0"
              }`}
            >
              <Suspense fallback={null}>
                <Spline
                  scene={ORIGINAL_ROBOT_SCENE}
                  onLoad={handleLoad}
                  className="h-full w-full"
                />
              </Suspense>
            </div>
          </WebGLErrorBoundary>
        )}
      </div>
    </div>
  )
}
