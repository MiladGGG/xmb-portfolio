"use client"

import type { PreviewProps } from "@/content/site"
import { ClearPreview } from "@/components/preview/ClearPreview"
import { ProjectActions } from "@/components/preview/projects/ProjectActions"

export function ProjectPreview({ close, item, column }: PreviewProps) {
  return (
    <ClearPreview close={close}>
      <p className="xmb-kicker">{item.summary ?? item.year ?? column.label}</p>
      <h2 className="xmb-heading">{item.label}</h2>
      {item.description ? (
        <p className="xmb-prose mt-4 max-w-md text-center">{item.description}</p>
      ) : null}
      {item.tags && item.tags.length > 0 ? (
        <p className="xmb-quiet">{item.tags.join("   ")}</p>
      ) : null}
      <ProjectActions link={item.href} source={item.source} />
    </ClearPreview>
  )
}
