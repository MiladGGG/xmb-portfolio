"use client"

import { colord } from "colord"
import GhostFibers from "@/components/xmb/GhostFibers"
import { useSettings } from "@/content/settings"

type SiteBackgroundProps = {
  color: string
  preview: boolean
  introHold?: boolean
  onReady?: () => void
}

function fiberColors(color: string) {
  const source = colord(color)
  const vivid =
    source.toHsl().s === 0
      ? source.lighten(0.42)
      : source.lighten(0.36).saturate(0.45)

  return {
    glow: vivid.toHex(),
    secondary: vivid.rotate(-50).darken(0.06).toHex(),
    line: vivid.lighten(0.4).toHex(),
  }
}

export function SiteBackground({ color, preview, introHold = false, onReady }: SiteBackgroundProps) {
  const { slow } = useSettings()
  const fibers = fiberColors(color)

  return (
    <div className="xmb-fibers">
      <GhostFibers
        dpr={slow ? 0.4 : 1.0}
        grain={slow ? 0.1 : 0}
        glowColor={fibers.glow}
        secondaryColor={fibers.secondary}
        lineColor={fibers.line}
        gradient="along"
        layers={2}
        twist={0.9}
        threads={200}
        density={5}
        rotation={8}
        waves={1}
        spread={1}
        particles={0.2}
        fiberStyle="lines"
        depthOfField={preview? 1 : 0.8}
        focusDepth={0}
        sparkle={0}
        brightness={1}
        vignette={0}
        scale={1}
        foldGlow={1}
        glow={0}
        flow={0.1}
        rollSpeed={0.07}
        speed={0.7}
        volume={1}
        thickness={1}
        perspective={0.64}
        tips={0}
        hoverEffect="focus"
        pulseOnClick={false}
        intro
        introHold={introHold}
        onReady={onReady}
        lightMode={false}
        mouseInteraction={false}
      />
    </div>
  )
}
