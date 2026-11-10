"use client"

import type { PreviewProps } from "@/content/site"
import { ClearPreview } from "@/components/preview/ClearPreview"
import { models, type ModelCredit } from "@/content/models"

function CreditLine({ credit }: { credit: ModelCredit }) {
  const title = credit.sourceUrl ? (
    <a href={credit.sourceUrl} target="_blank" rel="noreferrer" className="underline decoration-white/30">
      {credit.title}
    </a>
  ) : (
    credit.title
  )
  const license = credit.licenseUrl ? (
    <a href={credit.licenseUrl} target="_blank" rel="noreferrer" className="underline decoration-white/30">
      {credit.license}
    </a>
  ) : (
    credit.license
  )

  return (
    <p className="text-sm leading-relaxed text-white/75">
      “{title}” by {credit.author} is licensed under {license}.
    </p>
  )
}

export function CreditsPreview({ close }: PreviewProps) {
  const credited = models.filter((model) => model.credit)

  return (
    <ClearPreview close={close}>
      <div className="w-full">
        <p className="text-center text-sm tracking-[0.18em] text-white/45 uppercase">System</p>
        <h2 className="mt-3 text-center text-4xl font-medium">Credits</h2>
        <h3 className="mt-8 text-sm tracking-[0.16em] text-white/45 uppercase">3D Models</h3>
        {credited.length === 0 ? (
          <p className="mt-4 text-sm text-white/60">No model credits yet.</p>
        ) : (
          <ul className="mt-6 flex flex-col gap-4">
            {credited.map((model) => (
              <li key={model.id}>{model.credit ? <CreditLine credit={model.credit} /> : null}</li>
            ))}
          </ul>
        )}
        <h3 className="mt-8 text-sm tracking-[0.16em] text-white/45 uppercase">Software</h3>
        <p className="mt-4 text-sm leading-relaxed text-white/75">
          “
          <a
            href="https://reactbits.dev/backgrounds/ghost-fibers"
            target="_blank"
            rel="noreferrer"
            className="underline decoration-white/30"
          >
            Ghost Fibers
          </a>
          ” by David Haz, from{" "}
          <a href="https://reactbits.dev" target="_blank" rel="noreferrer" className="underline decoration-white/30">
            React Bits
          </a>
          , is licensed under the{" "}
          <a
            href="https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md"
            target="_blank"
            rel="noreferrer"
            className="underline decoration-white/30"
          >
            MIT License with the Commons Clause
          </a>
          . There is no warranty.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-white/75">
          “
          <a
            href="https://github.com/official-stockfish/Stockfish"
            target="_blank"
            rel="noreferrer"
            className="underline decoration-white/30"
          >
            Stockfish 19 lite
          </a>
          ” by the Stockfish authors, via{" "}
          <a
            href="https://github.com/nmrugg/stockfish.js"
            target="_blank"
            rel="noreferrer"
            className="underline decoration-white/30"
          >
            Stockfish.js
          </a>{" "}
          by Nathan Rugg, is licensed under the{" "}
          <a href="/engine/Copying.txt" target="_blank" rel="noreferrer" className="underline decoration-white/30">
            GNU General Public License v3.0
          </a>
          . There is no warranty. The license text is included with the engine.
        </p>
      </div>
    </ClearPreview>
  )
}
