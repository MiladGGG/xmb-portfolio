function IconPlaceholder() {
  return <span aria-hidden className="size-4 shrink-0 bg-current opacity-40" />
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
          className="inline-flex items-center gap-2 bg-white px-5 py-3 text-sm text-black"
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
          className="inline-flex items-center gap-2 bg-[#3d6df2] px-5 py-3 text-sm text-white"
        >
          <IconPlaceholder />
          Open source
        </a>
      ) : null}
    </div>
  )
}
