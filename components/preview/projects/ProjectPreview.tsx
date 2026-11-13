"use client"

import type { PreviewProps } from "@/content/site"
import { ClearPreview } from "@/components/preview/ClearPreview"
import { ProjectActions } from "@/components/preview/projects/ProjectActions"

export function ProjectPreview({ close, item }: PreviewProps) {
  return (
    <ClearPreview close={close}>
      <h2 className="xmb-heading is-plain">{item.label}</h2>
      <ProjectActions link={item.href} source={item.source} />
    </ClearPreview>
  )
}
