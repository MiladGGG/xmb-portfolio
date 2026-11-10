"use client"

import GhostFibers from "@/components/xmb/GhostFibers"

type SiteBackgroundProps = {
  color: string
  depthOfField: number
}

export function SiteBackground({ color, depthOfField }: SiteBackgroundProps) {
  return (
    <div className="xmb-fibers">
      <GhostFibers
        glowColor={color}
        secondaryColor={color}
        lineColor={color}
        layers={2}
        twist={1.2}
        threads={100}
        fiberStyle="dashes"
        depthOfField={depthOfField}
        focusDepth={1}
        sparkle={1}
        brightness={2.6}
        vignette={0}
        glow={0}
        hoverEffect="none"
        intro={true}
        mouseInteraction={false}
      />
    </div>
  )
}
