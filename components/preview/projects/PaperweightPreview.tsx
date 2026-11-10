"use client"

import type { PreviewProps } from "@/content/site"
import { ClearPreview } from "@/components/preview/ClearPreview"
import { ProjectActions } from "@/components/preview/projects/ProjectActions"

export function PaperweightPreview({ close }: PreviewProps) {
  return (
    <ClearPreview close={close}>
      <h2 className="xmb-heading is-plain">Paperweight</h2>
      <ProjectActions link="https://example.com/paperweight" source="https://github.com/example/paperweight" />
    </ClearPreview>
  )
}
