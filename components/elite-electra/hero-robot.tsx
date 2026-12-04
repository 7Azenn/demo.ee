"use client"

import React, { Component, Suspense, lazy, useCallback, useEffect, useRef, useState } from "react"
import type { Application, SPEObject } from "@splinetool/runtime"
import { Cpu } from "lucide-react"

// Preserve the exact Spline 3D robot asset from the original reference site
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
  const [webglAvailable, setWebglAvailable] = useState<boolean | null>(null)
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  const stageRef = useRef<HTMLDivElement | null>(null)
  const splineRef = useRef<Application | null>(null)
  const botBaseRef = useRef<{
    scale: { x: number; y: number; z: number }
    pos: { x: number; y: number; z: number }
  } | null>(null)
  const armorUuidsRef = useRef<Set<string>>(new Set())
  const chassisUuidsRef = useRef<Set<string>>(new Set())
  const visorUuidRef = useRef<string | null>(null)
  const extraLightsRef = useRef<{ key?: SPEObject; rim?: SPEObject }>({})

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
  }, [])

  useEffect(() => {
    let timerId = 0
    const scheduleFraming = () => {
      window.clearTimeout(timerId)
      timerId = window.setTimeout(() => {
        if (splineRef.current) {
          applyResponsiveFraming(splineRef.current)
        }
      }, 100)
    }

    const observer =
      typeof ResizeObserver !== "undefined" && stageRef.current
        ? new ResizeObserver(scheduleFraming)
        : null
    if (observer && stageRef.current) {
      observer.observe(stageRef.current)
    }
    window.addEventListener("resize", scheduleFraming, { passive: true })

    return () => {
      window.clearTimeout(timerId)
      observer?.disconnect()
      window.removeEventListener("resize", scheduleFraming)
    }
  }, [applyResponsiveFraming])

  // Forward mobile touch/drag anywhere on the website so the 3D robot tracks touch globally
  useEffect(() => {
    let forwarding = false
    const forwardTouchToRobot = (event: TouchEvent) => {
      if (forwarding || event.touches.length === 0) return
      const touch = event.touches[0]
      const target = splineRef.current?.canvas ?? window
      forwarding = true
      try {
        target.dispatchEvent(
          new MouseEvent("mousemove", {
            clientX: touch.clientX,
            clientY: touch.clientY,
            bubbles: true,
          }),
        )
      } finally {
        forwarding = false
      }
    }

    window.addEventListener("touchstart", forwardTouchToRobot, { passive: true })
    window.addEventListener("touchmove", forwardTouchToRobot, { passive: true })
    return () => {
      window.removeEventListener("touchstart", forwardTouchToRobot)
      window.removeEventListener("touchmove", forwardTouchToRobot)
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
    applyResponsiveFraming(splineApp)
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
    setLoaded(true)
    window.setTimeout(() => applyResponsiveFraming(splineApp), 100)
  }

  return (
    <div
      ref={stageRef}
      className="relative mx-auto flex h-[305px] w-full max-w-[680px] items-center justify-center sm:h-[460px] lg:h-[620px] xl:h-[660px]"
    >
      {/* Classy Atmospheric Radial Studio Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 sm:inset-4 rounded-full bg-[radial-gradient(circle_at_50%_46%,rgba(0,212,255,0.26)_0%,rgba(54,120,255,0.12)_42%,transparent_72%)] blur-2xl"
      />

      {/* Delicate Concentric Orbital Arcs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <div className="h-[172px] w-[172px] rounded-full border border-[#00D4FF]/16 sm:h-[360px] sm:w-[360px] lg:h-[520px] lg:w-[520px]" />
        <div className="absolute h-[136px] w-[136px] rounded-full border border-dashed border-[#3678FF]/24 sm:h-[290px] sm:w-[290px] lg:h-[430px] lg:w-[430px]" />
      </div>

      {/* 3D Robot Canvas Stage */}
      <div className="robot-stage-mask relative z-10 h-full w-full overflow-hidden rounded-2xl">
        {webglAvailable === false || failed ? (
          <RobotFallback message="3D WebGL view is unavailable on this device or network. Explore our domains and engineering builds below." />
        ) : webglAvailable === null ? (
          <div className="flex h-full w-full items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#00D4FF]/25 border-t-[#00D4FF]" />
          </div>
        ) : (
          <WebGLErrorBoundary
            fallback={
              <RobotFallback message="3D WebGL view encountered an error on this browser. Explore our technical domains below." />
            }
          >
            {!loaded && (
              <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-2.5 bg-[#080D18]/45 backdrop-blur-[2px]">
                <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#00D4FF]/20 border-t-[#00D4FF]" />
                <span className="font-heading text-[10px] tracking-[0.22em] text-[#9AA9BC] uppercase">
                  Initializing Unit
                </span>
              </div>
            )}
            <Suspense fallback={null}>
              <Spline
                scene={ORIGINAL_ROBOT_SCENE}
                onLoad={handleLoad}
                onError={() => setFailed(true)}
                className="h-full w-full"
              />
            </Suspense>
          </WebGLErrorBoundary>
        )}
      </div>
    </div>
  )
}
