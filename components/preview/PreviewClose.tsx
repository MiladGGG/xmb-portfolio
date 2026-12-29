"use client"

type PreviewCloseProps = {
  close: () => void
}

export function PreviewClose({ close }: PreviewCloseProps) {
  return (
    <span className="flex items-center gap-2">
      <span className="text-[11px] tracking-[0.14em] text-white/40 uppercase">Esc</span>
      <button
        type="button"
        data-preview-close=""
        aria-label="Close"
        onClick={close}
        className="grid h-[6vh] w-[6vh] cursor-pointer place-items-center rounded-full text-4xl leading-none text-white/80 hover:text-white"
      >
        ×
      </button>
    </span>
  )
}
