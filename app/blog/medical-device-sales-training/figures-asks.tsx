'use client'

import { useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { stampStyle, printStyle, useReplay } from './fx'
import { ASKS } from './requests'

// ------------------------------------------------------------------------------
// six requests from people in the room: help, or decline and say what?
// ------------------------------------------------------------------------------
type Picks = Record<number, boolean>

export function RoomRequests() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const [i, setI] = useState(0)
  const [picks, setPicks] = useState<Picks>({})
  const live = useReplay(inView, String(i))
  const a = ASKS[i]
  const pick = picks[i]
  const answered = pick !== undefined
  const right = Object.entries(picks).filter(([k, v]) => ASKS[Number(k)].help === v).length
  const count = Object.keys(picks).length

  return (
    <Figure
      title="Someone in the room asks you for a favor. Help, or decline?"
      caption="Requests and replies are examples written for this guide. The rules behind them come from the sources below, and the hospital’s own policy wins wherever it is stricter."
      source="American College of Surgeons, revised statement, October 2016; AORN position statement, reaffirmed March 2025; Pennsylvania Patient Safety Advisory, March 2006."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="flex gap-1.5">
            {ASKS.map((q, k) => (
              <button
                key={q.ask}
                type="button"
                onClick={() => setI(k)}
                aria-label={`Request ${k + 1}`}
                aria-pressed={k === i}
                className={`h-8 w-8 cursor-pointer border-2 border-ink font-mono text-[13px] font-bold text-ink transition-colors ${
                  picks[k] === undefined ? (k === i ? 'bg-butter' : 'bg-sheet') : picks[k] === q.help ? 'bg-mint' : 'bg-peach'
                } ${k === i ? 'shadow-[3px_3px_0_var(--color-ink)]' : ''}`}
              >
                {k + 1}
              </button>
            ))}
          </div>
          <p className="tl-mono shrink-0 text-[11px] font-semibold text-ink-2">
            {count === 0 ? `${ASKS.length} requests` : `${right} of ${count} right`}
          </p>
        </div>

        <div
          className={`border-2 border-ink bg-paper p-4 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none sm:p-5 ${
            live ? 'translate-x-0 opacity-100' : 'translate-x-5 opacity-0'
          }`}
        >
          <p className="tl-mono inline-block border-2 border-ink bg-sky px-2 py-1 text-[10.5px] font-semibold text-ink">{a.who}</p>
          <p
            key={i}
            className="mt-3 min-h-[56px] text-[19px] font-semibold leading-snug text-ink motion-reduce:![clip-path:none] sm:text-[22px]"
            style={printStyle(live, 0.25)}
          >
            “{a.ask}”
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <PickButton label="Help" on={pick === true} fill="bg-mint" onClick={() => setPicks({ ...picks, [i]: true })} />
            <PickButton label="Decline" on={pick === false} fill="bg-peach" onClick={() => setPicks({ ...picks, [i]: false })} />
          </div>
        </div>

        <div className="mt-3 min-h-[190px] border-2 border-ink bg-sheet p-4 sm:min-h-[150px] sm:p-5">
          {answered ? (
            <div key={`${i}-${pick}`} className="blog-fade-up">
              <span
                className={`tl-stamp text-[11px] ${pick === a.help ? 'text-stamp-green' : 'text-stamp-red'}`}
                style={stampStyle(true, 0.1, '-3deg')}
              >
                {a.help ? 'Help' : 'Decline'}
              </span>
              <p className="mt-4 text-[16px] leading-snug text-ink">
                Say: <strong>“{a.say}”</strong>
              </p>
              <p className="mt-2 text-[13.5px] leading-snug text-ink-2">{a.why}</p>
              {i < ASKS.length - 1 && (
                <button type="button" onClick={() => setI(i + 1)} className="tl-btn tl-btn-sm mt-4 bg-butter">
                  Next request →
                </button>
              )}
            </div>
          ) : (
            <p className="text-[14.5px] leading-snug text-ink-2">
              Answer out loud before you press a button. In the room you get about a second, and everyone is wearing a mask.
            </p>
          )}
        </div>
      </div>
    </Figure>
  )
}

type PickButtonProps = { label: string; on: boolean; fill: string; onClick: () => void }

function PickButton({ label, on, fill, onClick }: PickButtonProps) {
  return (
    <button type="button" onClick={onClick} aria-pressed={on} className={`tl-btn min-w-[116px] ${on ? fill : ''}`}>
      {label}
    </button>
  )
}
