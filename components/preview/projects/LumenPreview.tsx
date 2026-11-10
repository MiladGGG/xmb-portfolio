"use client"

import type { PreviewProps } from "@/content/site"
import { ClearPreview } from "@/components/preview/ClearPreview"
import { ProjectActions } from "@/components/preview/projects/ProjectActions"

export function LumenPreview({ close }: PreviewProps) {
  return (
    <ClearPreview close={close}>
      <h2 className="xmb-heading is-plain">Lumen</h2>
      <ProjectActions link="https://example.com/lumen" source="https://github.com/example/lumen" />
    </ClearPreview>
  )
}
