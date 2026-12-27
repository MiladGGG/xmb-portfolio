export function ItemIcon() {
  return (
    <svg width="48" height="48" viewBox="-10.4 -10.4 532.8 532.8" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        transform="translate(64 34.346667)"
        d="M192,0 L384,110.851252 L384,332.553755 L192,443.405007 L0,332.553755 L0,110.851252 L192,0 Z M42.666,157.654 L42.6666667,307.920144 L170.666,381.82 L170.666,231.555 L42.666,157.654 Z M341.333,157.655 L213.333,231.555 L213.333,381.82 L341.333333,307.920144 L341.333,157.655 Z M192,49.267223 L66.1333333,121.936377 L192,194.605531 L317.866667,121.936377 L192,49.267223 Z"
      />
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


export function OverviewIcon() {
  return (
    <svg width="48" height="48" viewBox="-0.04 -0.04 24.07 24.07" fill="none" aria-hidden="true">
      <path
        d="M14.9348 13.1725C15.3654 13.3446 15.5817 13.8402 15.3237 14.2255C15.0294 14.665 14.6493 15.0442 14.2032 15.3386C13.522 15.7881 12.7196 16.0185 11.9037 15.9988C11.0878 15.9792 10.2975 15.7104 9.6387 15.2287C9.20726 14.9131 8.8458 14.5161 8.573 14.0629C8.33384 13.6656 8.57376 13.181 9.01216 13.0299C9.45056 12.8788 9.91919 13.1274 10.2157 13.4839C10.3367 13.6294 10.4756 13.7603 10.63 13.8732C11.0122 14.1527 11.4708 14.3087 11.9441 14.3201C12.4175 14.3315 12.883 14.1978 13.2782 13.937C13.4379 13.8316 13.583 13.7076 13.7108 13.5681C14.0241 13.2262 14.5042 13.0005 14.9348 13.1725Z"
        fill="currentColor"
      />
      <path
        d="M15 9V10M9 9V10M7 21H17C19.2091 21 21 19.2091 21 17V7C21 4.79086 19.2091 3 17 3H7C4.79086 3 3 4.79086 3 7V17C3 19.2091 4.79086 21 7 21Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function EducationIcon() {
  return (
    <svg width="48" height="48" viewBox="-1.22 -1.22 26.44 26.44" fill="none" aria-hidden="true">
      <path
        d="M22 9L12 4L2 9L12 14L22 9ZM22 9V15M19 10.5V16.5L12 20L5 16.5V10.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function WorkIcon() {
  return (
    <svg width="48" height="48" viewBox="3.2 3.2 1017.6 1017.6" fill="currentColor" aria-hidden="true">
      <path d="M271.488 314.176a38.4 38.4 0 0 1 54.336 54.272L182.208 511.936l143.616 143.552a38.4 38.4 0 0 1-54.336 54.272L100.864 539.2a38.4 38.4 0 0 1 0-54.4L271.488 314.24zM698.24 314.176a38.336 38.336 0 0 1 54.208 0l170.688 170.624a38.4 38.4 0 0 1 0 54.336l-170.688 170.688a38.4 38.4 0 0 1-54.272-54.336l143.488-143.552-143.488-143.488a38.336 38.336 0 0 1 0-54.272zM606.656 133.44a38.4 38.4 0 0 1 27.904 46.528L463.872 862.72a38.4 38.4 0 0 1-74.496-18.56L560.064 161.28a38.4 38.4 0 0 1 46.592-27.904z" />
    </svg>
  )
}

export function SuitcaseIcon() {
  return (
    <svg width="48" height="48" viewBox="3.57 3.33 28.86 28.86" fill="currentColor" aria-hidden="true">
      <path d="M14 6.5h8c1.1 0 2 .9 2 2V11h3.5c1.4 0 2.5 1.1 2.5 2.5v13c0 1.4-1.1 2.5-2.5 2.5h-19C7.1 29 6 27.9 6 26.5v-13C6 12.1 7.1 11 8.5 11H12V8.5c0-1.1.9-2 2-2zm0 2.2V11h8V8.7h-8zM8.5 13.2c-.2 0-.3.1-.3.3v13c0 .2.1.3.3.3h19c.2 0 .3-.1.3-.3v-13c0-.2-.1-.3-.3-.3h-19z" />
    </svg>
  )
}

export function ChessIcon() {
  return (
    <svg width="48" height="48" viewBox="0.03 -0.07 50.84 50.84" fill="none" aria-hidden="true">
      <path
        d="m29.084 17.202 4.752 3.087c.037 1.357-.699 2.623-.699 2.623H29.09c-.883 6.963 6.255 11.358 6.255 11.358 3.9 3.11 3.385 8.283 3.385 8.283s-.055.867-3.476 1.66c0 0-2.98.96-12.944.69"
        stroke="currentColor"
        strokeWidth="3.175"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m21.82 17.256-4.72 3.033c-.036 1.357.7 2.623.7 2.623h4.047c.883 6.963-6.255 11.358-6.255 11.358-3.9 3.11-3.385 8.283-3.385 8.283s.055.867 3.476 1.66c0 0 2.979.96 12.944.69"
        stroke="currentColor"
        strokeWidth="3.175"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.13-25.59a6.26 6.352 0 0 1-6.122 4.238A6.26 6.352 0 0 1-.81-26.011a6.26 6.352 0 0 1 2.64-7.027 6.26 6.352 0 0 1 7.397.453"
        stroke="currentColor"
        strokeWidth="3.17506"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="matrix(-.26297 .9648 -.96701 -.25472 0 0)"
      />
    </svg>
  )
}

export function TrophyIcon() {
  return (
    <svg width="48" height="48" viewBox="-0.04 -0.04 24.07 24.07" fill="none" aria-hidden="true">
      <path
        d="M12 14V17M12 14C9.58104 14 7.56329 12.2822 7.10002 10M12 14C14.419 14 16.4367 12.2822 16.9 10M17 5H19.75C19.9823 5 20.0985 5 20.1951 5.01921C20.5918 5.09812 20.9019 5.40822 20.9808 5.80491C21 5.90151 21 6.01767 21 6.25C21 6.94698 21 7.29547 20.9424 7.58527C20.7056 8.77534 19.7753 9.70564 18.5853 9.94236C18.2955 10 17.947 10 17.25 10H17H16.9M7 5H4.25C4.01767 5 3.90151 5 3.80491 5.01921C3.40822 5.09812 3.09812 5.40822 3.01921 5.80491C3 5.90151 3 6.01767 3 6.25C3 6.94698 3 7.29547 3.05764 7.58527C3.29436 8.77534 4.22466 9.70564 5.41473 9.94236C5.70453 10 6.05302 10 6.75 10H7H7.10002M12 17C12.93 17 13.395 17 13.7765 17.1022C14.8117 17.3796 15.6204 18.1883 15.8978 19.2235C16 19.605 16 20.07 16 21H8C8 20.07 8 19.605 8.10222 19.2235C8.37962 18.1883 9.18827 17.3796 10.2235 17.1022C10.605 17 11.07 17 12 17ZM7.10002 10C7.03443 9.67689 7 9.34247 7 9V4.57143C7 4.03831 7 3.77176 7.09903 3.56612C7.19732 3.36201 7.36201 3.19732 7.56612 3.09903C7.77176 3 8.03831 3 8.57143 3H15.4286C15.9617 3 16.2282 3 16.4339 3.09903C16.638 3.19732 16.8027 3.36201 16.901 3.56612C17 3.77176 17 4.03831 17 4.57143V9C17 9.34247 16.9656 9.67689 16.9 10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function EmailIcon() {
  return (
    <svg width="48" height="48" viewBox="-1.78 -1.78 27.56 27.56" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="2.86" stroke="currentColor" strokeWidth="1.91" strokeMiterlimit="10" />
      <path
        d="M14.86,8.18v6a1.67,1.67,0,0,0,1.67,1.67h0a1.64,1.64,0,0,0,1.48-.9,6.65,6.65,0,0,0,.63-3.67,6.69,6.69,0,1,0-4.23,7"
        stroke="currentColor"
        strokeWidth="1.91"
        strokeMiterlimit="10"
      />
      <rect x="1.5" y="1.5" width="21" height="21" rx="3.82" stroke="currentColor" strokeWidth="1.91" strokeMiterlimit="10" />
    </svg>
  )
}

export function GithubIcon() {
  return (
    <svg width="48" height="48" viewBox="3.31 3.07 29.87 29.87" fill="none" aria-hidden="true">
      <circle cx="12" cy="9" r="2.4" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="27" r="2.4" stroke="currentColor" strokeWidth="2" />
      <circle cx="24.5" cy="18" r="2.4" stroke="currentColor" strokeWidth="2" />
      <path d="M12 11.4v13.2M12 18h8.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function LinkedinIcon() {
  return (
    <svg width="48" height="48" viewBox="-1.22 -1.22 26.44 26.44" fill="currentColor" aria-hidden="true">
      <path d="M6.314,18.022l5,4.707a1,1,0,0,0,1.372,0l5-4.707a1,1,0,0,0,.28-.985L15.091,6.212,17.8,2.6A1,1,0,0,0,17,1H7a1,1,0,0,0-.8,1.6L8.909,6.212,6.034,17.037A1,1,0,0,0,6.314,18.022ZM15,3,13.5,5h-3L9,3ZM10.769,7h2.462l2.649,9.975L12,20.627,8.12,16.975Z" />
    </svg>
  )
}

export function SettingsIcon() {
  return (
    <svg width="48" height="48" viewBox="-0.8 -0.8 33.6 33.6" fill="none" aria-hidden="true">
      <path
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M13.905 3.379A.5.5 0 0114.39 3h3.22a.5.5 0 01.485.379l.689 2.757a.515.515 0 00.341.362c.383.126.755.274 1.115.443a.515.515 0 00.449-.003l2.767-1.383a.5.5 0 01.577.093l2.319 2.319a.5.5 0 01.093.577l-1.383 2.767a.515.515 0 00-.003.449c.127.271.243.549.346.833.053.148.17.265.319.315l2.934.978a.5.5 0 01.342.474v3.28a.5.5 0 01-.342.474l-2.934.978a.515.515 0 00-.32.315 9.937 9.937 0 01-.345.833.515.515 0 00.003.449l1.383 2.767a.5.5 0 01-.093.577l-2.319 2.319a.5.5 0 01-.577.093l-2.767-1.383a.515.515 0 00-.449-.003c-.271.127-.549.243-.833.346a.515.515 0 00-.315.319l-.978 2.934a.5.5 0 01-.474.342h-3.28a.5.5 0 01-.474-.342l-.978-2.934a.515.515 0 00-.315-.32 9.95 9.95 0 01-1.101-.475.515.515 0 00-.498.014l-2.437 1.463a.5.5 0 01-.611-.075l-2.277-2.277a.5.5 0 01-.075-.61l1.463-2.438a.515.515 0 00.014-.498 9.938 9.938 0 01-.573-1.383.515.515 0 00-.362-.341l-2.757-.69A.5.5 0 013 17.61v-3.22a.5.5 0 01.379-.485l2.757-.689a.515.515 0 00.362-.341c.157-.478.35-.94.573-1.383a.515.515 0 00-.014-.498L5.594 8.557a.5.5 0 01.075-.611l2.277-2.277a.5.5 0 01.61-.075l2.438 1.463c.152.091.34.094.498.014a9.938 9.938 0 011.382-.573.515.515 0 00.342-.362l.69-2.757z"
      />
      <circle cx="16" cy="16" r="5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  )
}

export function CreditsIcon() {
  return (
    <svg width="48" height="48" viewBox="3.57 3.57 28.86 28.86" fill="none" aria-hidden="true">
      <circle cx="18" cy="18" r="11" stroke="currentColor" strokeWidth="2" />
      <circle cx="18" cy="12.4" r="1.5" fill="currentColor" />
      <path d="M18 16.4v8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}
