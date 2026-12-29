const steps = [
  { keys: "⬅ ➡", label: "Categories", detail: "Arrow keys or swipe to navigate" },
  { keys: "⬆ ⬇", label: "Items", detail: "Arrow keys or scroll/swipe through the items in a category" },
  { keys: "Enter", label: "Open", detail: "Press Enter, or click the selected item or the side panel for more information" },
]

export const overviewTutorial = (
  <div className="mt-4 w-full text-left">
    <p className="xmb-text-faint text-[11px] tracking-[0.16em] uppercase">How to use this site</p>
    <ul className="mt-3 flex flex-col gap-2">
      {steps.map((step) => (
        <li key={step.keys} className="flex items-start gap-3">
          <span className="xmb-keycap mt-0.5">{step.keys}</span>
          <span className="min-w-0">
            <span className="xmb-text block text-sm">{step.label}</span>
            <span className="xmb-text-dim block text-xs leading-relaxed">{step.detail}</span>
          </span>
        </li>
      ))}
    </ul>
    <p className="xmb-text-dim mt-3 text-xs leading-relaxed">
      You can also exclusively use your mouse to navigate the site. <br />
      On mobile, tapping and scrolling will also work.
    </p>
  </div>
)
