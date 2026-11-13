"use client"

import type { PreviewProps } from "@/content/site"
import { ClearPreview } from "@/components/preview/ClearPreview"
import { models, type ModelCredit } from "@/content/models"

function CreditLine({ credit }: { credit: ModelCredit }) {
  const title = credit.sourceUrl ? (
    <a href={credit.sourceUrl} target="_blank" rel="noreferrer" className="xmb-link">
      {credit.title}
    </a>
  ) : (
    credit.title
  )
  const license = credit.licenseUrl ? (
    <a href={credit.licenseUrl} target="_blank" rel="noreferrer" className="xmb-link">
      {credit.license}
    </a>
  ) : (
    credit.license
  )

  return (
    <p className="xmb-prose">
      “{title}” by {credit.author} is licensed under {license}.
    </p>
  )
}

export function CreditsPreview({ close, item, column }: PreviewProps) {
  const credited = models.filter((model) => model.credit)

  return (
    <ClearPreview close={close}>
      <div className="w-full">
        <p className="xmb-kicker text-center">{item.year ?? column.label}</p>
        <h2 className="xmb-heading text-center">{item.label}</h2>
        <h3 className="xmb-section">3D Models</h3>
        {credited.length === 0 ? (
          <p className="xmb-quiet">No model credits yet.</p>
        ) : (
          <ul className="mt-6 flex flex-col gap-4">
            {credited.map((model) => (
              <li key={model.id}>{model.credit ? <CreditLine credit={model.credit} /> : null}</li>
            ))}
          </ul>
        )}
        <h3 className="xmb-section">Software</h3>
        <p className="xmb-prose">
          “
          <a
            href="https://reactbits.dev/backgrounds/ghost-fibers"
            target="_blank"
            rel="noreferrer"
            className="xmb-link"
          >
            Ghost Fibers
          </a>
          ” by David Haz, from{" "}
          <a href="https://reactbits.dev" target="_blank" rel="noreferrer" className="xmb-link">
            React Bits
          </a>
          , is licensed under the{" "}
          <a
            href="https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md"
            target="_blank"
            rel="noreferrer"
            className="xmb-link"
          >
            MIT License with the Commons Clause
          </a>
          . There is no warranty.
        </p>
        <p className="xmb-prose">
          “
          <a
            href="https://github.com/official-stockfish/Stockfish"
            target="_blank"
            rel="noreferrer"
            className="xmb-link"
          >
            Stockfish 19 lite
          </a>
          ” by the Stockfish authors, via{" "}
          <a
            href="https://github.com/nmrugg/stockfish.js"
            target="_blank"
            rel="noreferrer"
            className="xmb-link"
          >
            Stockfish.js
          </a>{" "}
          by Nathan Rugg, is licensed under the{" "}
          <a href="/engine/Copying.txt" target="_blank" rel="noreferrer" className="xmb-link">
            GNU General Public License v3.0
          </a>
          . There is no warranty. The license text is included with the engine.
        </p>
      </div>
    </ClearPreview>
  )
}
