'use client'

import { useState } from 'react'
import { useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: an evaluation report that fills in row by row, then lands a decision
// ------------------------------------------------------------------------------
type Row = { area: string; finding: string; stamp: string; good: boolean; rot: string }

// Example pilot. The evidence row matches the comparison-team figure's defaults.
const ROWS: Row[] = [
  { area: 'Implementation', finding: 'Planned 2 sessions a week per rep; delivered 1.7', stamp: 'Close to plan', good: true, rot: '-5deg' },
  { area: 'Feasibility', finding: '11 of 12 started; 8 still practicing in week 4', stamp: 'Feasible', good: true, rot: '4deg' },
  { area: 'Evidence of promise', finding: '+14 points for the pilot team, +8 for the comparison team', stamp: 'Promising', good: true, rot: '-3deg' },
  { area: 'Results', finding: 'Win rate and ramp time not measurable in 30 days', stamp: 'Not yet', good: false, rot: '5deg' },
  { area: 'Scale', finding: 'Admin 2 h a week; manager review 20 min per rep', stamp: 'Workable', good: true, rot: '-4deg' },
]

const STEP_MS = 520
// each row takes two steps (print, stamp), then the decision lands
const LAST = ROWS.length * 2 + 1

export function EvaluationReportHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const [run, setRun] = useState(0)
  const step = useStepper(inView, LAST, STEP_MS, `run-${run}`)

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ A training pilot, evaluated in five rows ]</p>
        <button type="button" onClick={() => setRun((r) => r + 1)} className="tl-btn tl-btn-sm">
          Replay
        </button>
      </div>

      <div className="mt-4 border-2 border-ink bg-paper">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-ink bg-sky-soft px-3 py-2">
          <p className="tl-mono text-[11px] font-bold text-ink">Pilot evaluation report</p>
          <p className="tl-mono text-[10px] text-ink-2">AI roleplay · 12 reps + 12 comparison · 30 days</p>
        </div>
        <ul>
          {ROWS.map((r, i) => {
            const printed = step >= i * 2 + 1
            const stamped = step >= i * 2 + 2
            return (
              <li
                key={r.area}
                className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 border-t border-ink/20 px-3 py-2.5 first:border-t-0 sm:grid-cols-[150px_1fr_auto]"
              >
                <span className="tl-mono col-span-2 text-[10.5px] font-bold text-ink sm:col-span-1">{r.area}</span>
                <span className="text-[13px] leading-snug text-ink" style={printStyle(printed, 0)}>
                  {r.finding}
                </span>
                <span
                  className={`tl-stamp justify-self-end text-[0.62rem] ${r.good ? 'text-stamp-green' : 'text-stamp-red'}`}
                  style={stampStyle(stamped, 0, r.rot)}
                >
                  {r.stamp}
                </span>
              </li>
            )
          })}
        </ul>
      </div>

      <div
        className={`mt-4 flex flex-wrap items-center justify-between gap-3 border-2 border-ink px-3 py-3 transition-all duration-500 ${
          step >= LAST ? 'bg-butter shadow-[5px_5px_0_var(--color-ink)]' : 'bg-sheet'
        }`}
      >
        <div>
          <p className="tl-mono text-[10px] font-bold text-ink-2">Decision</p>
          <p className="text-[15px] font-semibold text-ink">Adapt the schedule, then scale to two more teams</p>
        </div>
        <span className="tl-stamp text-stamp-green" style={stampStyle(step >= LAST, 0.1, '-6deg')}>
          Adapt, then scale
        </span>
      </div>
      <p className="mt-3 text-[11px] leading-snug text-ink-2">
        Example pilot, not data. The four areas follow the Australian Treasury’s July 2025 guide to evaluating pilot programs, with
        results split out because a 30-day pilot cannot measure them.
      </p>
    </div>
  )
}
