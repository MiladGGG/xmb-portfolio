"use client"

import type { PreviewProps } from "@/content/site"
import { ClearPreview } from "@/components/preview/ClearPreview"
import { ProjectActions } from "@/components/preview/projects/ProjectActions"

export function HarborPreview({ close }: PreviewProps) {
  return (
    <ClearPreview close={close}>
      <h2 className="xmb-heading is-plain">Harbor</h2>
      <ProjectActions link="https://example.com/harbor" source="https://github.com/example/harbor" />
    </ClearPreview>
  )
}
