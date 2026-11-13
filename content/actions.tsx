import toast from "react-hot-toast"
import type { ItemActionContext, PreviewComponent } from "@/content/site"
import { getMuted } from "@/components/xmb/mute"
import { playConfirm } from "@/components/xmb/sounds"

export function copyText(text: string) {
  return () => {
    playConfirm(getMuted())
    void navigator.clipboard.writeText(text).then(
      () => {
        toast.custom(
          (t) => (
            <div
              className={`${
                t.visible ? "animate-custom-enter" : "animate-custom-leave"
              } pointer-events-auto rounded-2xl border border-white/10 bg-[#161616] px-4 py-3 text-white shadow-2xl`}
            >
              <p className="text-sm">{text} was copied to the clipboard</p>
            </div>
          ),
          { duration: 2200, position: "top-center" },
        )
      },
      () => {
        toast.error("Could not copy")
      },
    )
  }
}

export function setColor(color: string) {
  return ({ update }: ItemActionContext) => {
    update({ color })
  }
}

export function openPreview(preview: PreviewComponent) {
  return ({ item, present }: ItemActionContext) => {
    playConfirm(getMuted())
    present(preview, item)
  }
}
