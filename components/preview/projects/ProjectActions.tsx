function IconPlaceholder() {
  return <span aria-hidden className="xmb-button-icon" />
}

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
          <IconPlaceholder />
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
          <IconPlaceholder />
          Open source
        </a>
      ) : null}
    </div>
  )
}
