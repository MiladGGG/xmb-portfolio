import toast from "react-hot-toast"
import { getMuted } from "@/components/xmb/mute"
import { playConfirm } from "@/components/xmb/sounds"
import type { ItemActionContext, PreviewComponent } from "@/content/site"

export function copyText(text: string) {
  return () => {
    playConfirm(getMuted())
    void navigator.clipboard.writeText(text).then(
      () => {
        toast.success(`${text} was copied to the clipboard`)
      },
      () => {
        toast.error("Could not copy")
      },
    )
  }
}

export function openPreview(preview: PreviewComponent) {
  return ({ item, present }: ItemActionContext) => {
    playConfirm(getMuted())
    present(preview, item)
  }
}
