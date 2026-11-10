"use client"

import type { PreviewProps } from "@/content/site"
import { ClearPreview } from "@/components/preview/ClearPreview"
import { ProjectActions } from "@/components/preview/projects/ProjectActions"

export function NorthwindPreview({ close }: PreviewProps) {
  return (
    <ClearPreview close={close}>
      <h2 className="xmb-heading is-plain">Northwind</h2>
      <ProjectActions link="https://example.com/northwind" source="https://github.com/example/northwind" />
    </ClearPreview>
  )
}
