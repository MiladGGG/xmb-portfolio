import { OpenLinkIcon } from "@/components/preview/OpenLinkIcon"

type ProjectActionsProps = {
  link?: string
  source?: string
}

export function ProjectActions({ link, source }: ProjectActionsProps) {
  if (!link && !source) return null

  return (
    <div className="mt-8 flex flex-wrap justify-center gap-3">
      {link ? (
        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          className="xmb-button"
        >
          <OpenLinkIcon />
          Open link
        </a>
      ) : null}
      {source ? (
        <a
          href={source}
          target="_blank"
          rel="noreferrer"
          className="xmb-button is-source"
        >
          <OpenLinkIcon />
          Open source
        </a>
      ) : null}
    </div>
  )
}
