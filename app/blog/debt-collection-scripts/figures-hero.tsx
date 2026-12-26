'use client'

import { useEffect, useState } from 'react'
import { useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: one script, and the consumer's words switch it onto another track
// ------------------------------------------------------------------------------
type Track = 'hardship' | 'dispute' | 'stop'

const MAIN = ['Verify', 'Disclose', 'Ask', 'Pause', 'Listen'] as const

const TRACKS: Record<Track, { said: string; name: string; lines: string[]; stamp: string; fill: string }> = {
  hardship: {
    said: '“I lost my job in October.”',
    name: 'Hardship script',
    lines: ['“I’m sorry. Let’s set the balance aside for a minute.”', '“What could you manage each month and still cover rent and food?”'],
    stamp: 'Plan, not pressure',
    fill: 'bg-butter',
  },
  dispute: {
    said: '“That’s not my debt.”',
    name: 'Dispute script',
    lines: ['“Understood. I’m noting that you dispute this debt.”', '“If you put it in writing within your validation period, we stop collecting until we send verification.”'],
    stamp: 'Recorded, routed',
    fill: 'bg-sky',
  },
  stop: {
    said: '“Stop calling me.”',
    name: 'Stop-calls script',
    lines: ['“I’ll mark your account so we don’t call you again.”', '“We may still write to you. To stop all contact, send that in writing.”'],
    stamp: 'Calls stopped',
    fill: 'bg-mint',
  },
}

const ORDER: Track[] = ['dispute', 'hardship', 'stop']
const STEP_MS = 650
const LAST = MAIN.length + 4

export function SwitchTrackHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const [picked, setPicked] = useState<Track | null>(null)
  const [auto, setAuto] = useState(0)
  const track = picked ?? ORDER[auto % ORDER.length]
  const step = useStepper(inView, LAST, STEP_MS, track)
  const t = TRACKS[track]

  // until the reader picks a track, cycle through all three so a scroller sees the point
  useEffect(() => {
    if (!inView || picked || step < LAST) return
    const id = window.setTimeout(() => setAuto((a) => a + 1), 2600)
    return () => window.clearTimeout(id)
  }, [inView, picked, step])

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ One collection call script, three tracks: the consumer’s words throw the switch ]</p>

      <div className="mt-4 flex flex-wrap items-center gap-y-2">
        {MAIN.map((s, i) => (
          <div key={s} className="flex items-center">
            <span
              className={`tl-mono border-2 border-ink px-2 py-1 text-[10.5px] font-bold transition-colors duration-300 ${
                step >= i + 1 ? 'bg-ink text-sheet' : 'bg-paper text-ink-2'
              }`}
            >
              {s}
            </span>
            {i < MAIN.length - 1 && <span className="h-0.5 w-3 bg-ink sm:w-6" />}
          </div>
        ))}
      </div>

      <div className="mt-4 border-2 border-ink bg-paper p-3">
        <p className="tl-mono text-[10px] font-bold text-ink-2">Consumer says</p>
        <p
          className={`mt-1 text-[14px] font-semibold text-ink transition-opacity duration-300 ${step >= MAIN.length ? 'opacity-100' : 'opacity-0'}`}
        >
          {t.said}
        </p>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {ORDER.map((k) => {
          const on = k === track && step >= MAIN.length + 1
          const v = TRACKS[k]
          return (
            <button
              type="button"
              key={k}
              onClick={() => setPicked(k)}
              aria-pressed={k === track}
              className={`flex cursor-pointer flex-col border-2 border-ink p-3 text-left transition-all duration-300 ${
                on ? `${v.fill} shadow-[5px_5px_0_var(--color-ink)]` : 'bg-sheet opacity-60 hover:opacity-100'
              }`}
            >
              <span className="tl-mono text-[10.5px] font-bold text-ink">{v.name}</span>
              <span className="mt-2 min-h-[118px] space-y-1.5">
                {v.lines.map((l, i) => (
                  <span key={l} className="block text-[12.5px] leading-snug text-ink" style={printStyle(on && step >= MAIN.length + 2 + i, 0.05)}>
                    {l}
                  </span>
                ))}
              </span>
              <span className="tl-stamp mt-2 self-end text-stamp-green" style={stampStyle(on && step >= LAST, 0.05, '-4deg')}>
                {v.stamp}
              </span>
            </button>
          )
        })}
      </div>
      <p className="mt-3 text-[11px] leading-snug text-ink-2">
        Example lines written for this post, not legal advice. Tap a track to replay it. Rules behind each track: Regulation F, 12 CFR
        1006.14(h) and 1006.38.
      </p>
    </div>
  )
}
