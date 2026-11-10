"use client"

import type { PreviewProps } from "@/content/site"
import { PreviewClose } from "@/components/preview/PreviewClose"

const url = "https://www.linkedin.com"

export function LinkedinPreview({ close }: PreviewProps) {
  return (
    <div className="absolute inset-0 bg-black/10" onClick={close}>
      <div className="absolute top-6 right-6 z-10">
        <PreviewClose close={close} />
      </div>
      <div className="grid h-full place-items-center">
        <div
          className="w-[min(320px,calc(100vw-32px))] rounded-2xl bg-[#161616] px-5 py-4 text-white"
          onClick={(event) => event.stopPropagation()}
        >
          <p className="text-sm">Open my LinkedIn in a new tab?</p>
          <button
            type="button"
            autoFocus
            className="mt-4 cursor-pointer rounded-lg bg-white px-3 py-2 text-sm text-black"
            onClick={() => {
              window.open(url, "_blank", "noopener,noreferrer")
              close()
            }}
          >
            Open
          </button>
        </div>
      </div>
    </div>
  )
}
