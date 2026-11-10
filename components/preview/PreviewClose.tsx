"use client"

type PreviewCloseProps = {
  close: () => void
  tone?: "light" | "dark"
}

export function PreviewClose({ close, tone = "light" }: PreviewCloseProps) {
  const color = tone === "light" ? "text-white/80 hover:text-white" : "text-black/70 hover:text-black"
  const hint = tone === "light" ? "text-white/40" : "text-black/40"

  return (
    <span className="flex items-center gap-2">
      <span className={`text-[11px] tracking-[0.14em] uppercase ${hint}`}>Esc</span>
    <button
      type="button"
      data-preview-close=""
      aria-label="Close"
      onClick={close}
      className={`grid h-[6vh] w-[6vh] cursor-pointer place-items-center rounded-full text-4xl leading-none ${color}`}
    >
      ×
    </button>
    </span>
  )
}
