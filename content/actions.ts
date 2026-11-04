import type { ItemActionContext } from "@/content/site"
import { getMuted } from "@/components/xmb/mute"
import { playConfirm } from "@/components/xmb/sounds"

export function openLink(url: string) {
  return () => {
    playConfirm(getMuted())
    window.open(url, "_blank", "noopener,noreferrer")
  }
}

export function setColor(color: string) {
  return ({ update }: ItemActionContext) => {
    update({ color })
  }
}
