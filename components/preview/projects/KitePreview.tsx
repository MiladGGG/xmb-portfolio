"use client"

import type { PreviewProps } from "@/content/site"
import { ClearPreview } from "@/components/preview/ClearPreview"
import { ProjectActions } from "@/components/preview/projects/ProjectActions"

export function KitePreview({ close }: PreviewProps) {
  return (
    <ClearPreview close={close}>
      <h2 className="xmb-heading is-plain">Kite</h2>
      <ProjectActions link="https://example.com/kite" source="https://github.com/example/kite" />
    </ClearPreview>
  )
}
