export function ItemIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 36 36" fill="currentColor" aria-hidden="true">
      <rect x="2.5" y="2.5" width="31" height="31" rx="6" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="13" cy="14" r="2.6" />
      <path d="M8 27.5 14.2 19l4.4 4.2 3.6-4.4 5.8 8.7H8z" />
    </svg>
  )
}

export function SpeakerIcon({ muted }: { muted: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M3 7.2h2.4L9 4.2v9.6L5.4 10.8H3V7.2z" fill="currentColor" />
      {muted ? (
        <path d="M11 6.8 15.2 11m0-4.2L11 11" stroke="currentColor" strokeWidth="1.4" />
      ) : (
        <path
          d="M11.2 6.4a3.6 3.6 0 0 1 0 5.2M13.1 4.6a6 6 0 0 1 0 8.8"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      )}
    </svg>
  )
}
