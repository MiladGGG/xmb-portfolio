"use client"

import GhostFibers from "@/components/xmb/GhostFibers"
import { useSettings } from "@/content/settings"

type SiteBackgroundProps = {
  color: string
  depthOfField: number
  introHold?: boolean
  onReady?: () => void
}

export function SiteBackground({ color, depthOfField, introHold = false, onReady }: SiteBackgroundProps) {
  const { slow } = useSettings()

  return (
    <div className="xmb-fibers">
      <GhostFibers
        dpr={slow ? 0.5 : 1}
        glowColor={color}
        secondaryColor={color}
        lineColor={color}
        layers={2}
        twist={1.2}
        threads={48}
        density={0.65}
        rotation={5}
        fiberStyle="dashes"
        depthOfField={depthOfField}
        focusDepth={1}
        sparkle={1}
        brightness={2.6}
        vignette={0}
        glow={0}
        hoverEffect="none"
        intro={true}
        introHold={introHold}
        onReady={onReady}
        mouseInteraction={false}
      />
    </div>
  )
}
