"use client"

import type { PreviewProps } from "@/content/site"
import { ClearPreview } from "@/components/preview/ClearPreview"
import { ProjectActions } from "@/components/preview/projects/ProjectActions"

export function FieldnotePreview({ close }: PreviewProps) {
  return (
    <ClearPreview close={close}>
      <h2 className="text-4xl font-medium">Fieldnote</h2>
      <ProjectActions link="https://example.com/fieldnote" source="https://github.com/example/fieldnote" />
    </ClearPreview>
  )
}
