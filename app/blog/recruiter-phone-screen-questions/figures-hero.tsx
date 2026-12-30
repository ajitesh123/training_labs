'use client'

import { useState } from 'react'
import { CountUp, useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: a 20-minute screen runs; each question gets a pass, a score or a note
// ------------------------------------------------------------------------------
type Kind = 'knockout' | 'score' | 'note'
type Row = { label: string; minutes: number; kind: Kind; score?: number; note: string }

const ROWS: Row[] = [
  { label: 'Nights, yard, pay range', minutes: 2, kind: 'knockout', note: 'Works for him' },
  { label: 'Authorized to work', minutes: 1, kind: 'knockout', note: 'Yes' },
  { label: 'Why this job, why now', minutes: 2, kind: 'note', note: 'Wants a lead title' },
  { label: 'Crew he has led', minutes: 4, kind: 'score', score: 4, note: '6 dispatchers, covered 2 call-outs' },
  { label: 'His worst night', minutes: 4, kind: 'score', score: 3, note: 'Re-routed a breakdown alone' },
  { label: 'Nights record', minutes: 2, kind: 'score', score: 3, note: '14 months of nights' },
  { label: 'Pay and start date', minutes: 3, kind: 'note', note: '$74,000; two weeks’ notice' },
  { label: 'His questions, next step', minutes: 2, kind: 'note', note: 'Panel Tuesday, 10:00' },
]
const TOTAL_MIN = ROWS.reduce((s, r) => s + r.minutes, 0)
const MAX_SCORE = ROWS.filter((r) => r.kind === 'score').length * 4

const minutesAt = (step: number) => ROWS.slice(0, step).reduce((s, r) => s + r.minutes, 0)
const scoreAt = (step: number) => ROWS.slice(0, step).reduce((s, r) => s + (r.score ?? 0), 0)

function Result({ row, on }: { row: Row; on: boolean }) {
  if (row.kind === 'knockout') {
    return (
      <span className="tl-stamp text-stamp-green" style={stampStyle(on, 0.15, '-4deg')}>
        Pass
      </span>
    )
  }
  if (row.kind === 'score') {
    return (
      <span className="flex gap-0.5" aria-label={`Score ${row.score} of 4`}>
        {[1, 2, 3, 4].map((n) => (
          <span
            key={n}
            className={`h-4 w-3.5 border-2 border-ink transition-colors duration-300 sm:w-4 ${on && n <= (row.score ?? 0) ? 'bg-ink' : 'bg-sheet'}`}
            style={{ transitionDelay: `${n * 90}ms` }}
          />
        ))}
      </span>
    )
  }
  return <span className={`tl-mono text-[9.5px] font-bold text-ink-2 transition-opacity duration-300 ${on ? 'opacity-100' : 'opacity-0'}`}>Noted</span>
}

export function ScreenCallHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const [run, setRun] = useState(0)
  const step = useStepper(inView, ROWS.length, 950, `run-${run}`)
  const done = step >= ROWS.length
  const pct = (minutesAt(step) / TOTAL_MIN) * 100

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ One 20-minute screen: every question ends in a mark ]</p>
        <button type="button" onClick={() => setRun((r) => r + 1)} className="tl-btn tl-btn-sm">
          Replay
        </button>
      </div>

      <div className="mt-4 flex items-end justify-between">
        <p className="tl-mono text-[10.5px] font-semibold text-ink-2">On the call</p>
        <p className="font-mono text-[13px] font-bold text-ink">
          <CountUp value={minutesAt(step)} start={inView} durationMs={600} /> / {TOTAL_MIN} min
        </p>
      </div>
      <div className="mt-1.5 h-4 border-2 border-ink bg-paper">
        <div className="h-full bg-sky transition-[width] duration-700 ease-out motion-reduce:transition-none" style={{ width: `${pct}%` }} />
      </div>

      <div className="mt-4 border-2 border-ink bg-sheet">
        <div className="tl-mono grid grid-cols-[minmax(0,1fr)_78px] gap-2 border-b-2 border-ink bg-paper px-2.5 py-1.5 text-[9.5px] font-bold text-ink-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_92px] sm:text-[10px]">
          <span>Question</span>
          <span className="hidden sm:block">What he said</span>
          <span>Mark</span>
        </div>
        {ROWS.map((r, i) => {
          const on = step > i
          const current = step === i && inView && !done
          return (
            <div
              key={`${run}-${r.label}`}
              className={`grid grid-cols-[minmax(0,1fr)_78px] items-center gap-2 border-b border-ink/25 px-2.5 py-1.5 transition-colors duration-300 last:border-b-0 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_92px] ${
                current ? 'bg-butter' : r.kind === 'score' && on ? 'bg-mint' : 'bg-sheet'
              }`}
            >
              <div className="min-w-0">
                <p className="text-[12.5px] font-semibold leading-snug text-ink">
                  <span className="mr-1.5 font-mono text-ink-2">{i + 1}</span>
                  {r.label}
                </p>
                <p className={`text-[11.5px] leading-snug text-ink-2 transition-opacity duration-300 sm:hidden ${on ? 'opacity-100' : 'opacity-0'}`}>
                  {r.note}
                </p>
              </div>
              <p className={`hidden text-[12.5px] leading-snug text-ink-2 transition-opacity duration-300 sm:block ${on ? 'opacity-100' : 'opacity-0'}`}>
                {r.note}
              </p>
              <div>
                <Result row={r} on={on} />
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <p className="text-[13px] text-ink-2">
          Must-haves:{' '}
          <span className="font-mono text-lg font-bold text-ink">
            <CountUp value={scoreAt(step)} start={inView} durationMs={500} /> / {MAX_SCORE}
          </span>
        </p>
        <span key={`${run}-stamp`} className="tl-stamp text-stamp-green" style={stampStyle(done, 0.35, '-5deg')}>
          Advance to panel
        </span>
      </div>
    </div>
  )
}
