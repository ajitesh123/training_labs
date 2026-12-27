'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// success cases: pick who to interview from the usage log, two ways
// ------------------------------------------------------------------------------
type SortBy = 'sessions' | 'change'
type Rep = { id: string; sessions: number; change: number }

// Example usage log for 12 reps over 30 days: sessions and rubric change on the fixed scenario.
const REPS: Rep[] = [
  { id: 'A', sessions: 14, change: 18 },
  { id: 'B', sessions: 13, change: 3 },
  { id: 'C', sessions: 11, change: 15 },
  { id: 'D', sessions: 9, change: 10 },
  { id: 'E', sessions: 8, change: 12 },
  { id: 'F', sessions: 7, change: 6 },
  { id: 'G', sessions: 6, change: 8 },
  { id: 'H', sessions: 5, change: 14 },
  { id: 'I', sessions: 3, change: 4 },
  { id: 'J', sessions: 2, change: 1 },
  { id: 'K', sessions: 1, change: 2 },
  { id: 'L', sessions: 0, change: 0 },
]

const MAX: Record<SortBy, number> = { sessions: 14, change: 18 }
const PICK = 3

export function SuccessCasePicker() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [sortBy, setSortBy] = useState<SortBy>('sessions')
  const live = useReplay(inView, sortBy)
  const sorted = [...REPS].sort((a, b) => b[sortBy] - a[sortBy])
  const top = new Set(sorted.slice(0, PICK).map((r) => r.id))
  const bottom = new Set(sorted.slice(-PICK).map((r) => r.id))

  return (
    <Figure
      title="Who to interview: the three heaviest and three lightest, and how the list changes"
      caption="Example usage log for 12 reps over a 30-day pilot, not data. Sorted by sessions, rep B is a success case; sorted by score change, B drops out and H, who practiced less, comes in. Interview both kinds."
      source="Brinkerhoff’s Success Case Method, as summarized by BetterEvaluation (read December 2026)."
    >
      <div ref={ref}>
        <div className="mb-5">
          <Segmented<SortBy>
            label="Sort reps by"
            value={sortBy}
            onChange={setSortBy}
            options={[
              { value: 'sessions', label: 'Sessions in 30 days' },
              { value: 'change', label: 'Score change' },
            ]}
          />
        </div>

        <div className="flex h-48 items-end gap-1 border-b-2 border-ink sm:gap-2">
          {sorted.map((r, i) => {
            // the tallest bar stops short of the top so its value label still fits
            const pct = Math.max((r[sortBy] / MAX[sortBy]) * 86, 2)
            const fill = top.has(r.id) ? 'bg-mint' : bottom.has(r.id) ? 'bg-peach' : 'bg-sky-soft'
            return (
              <div key={r.id} className="flex h-full flex-1 flex-col justify-end">
                <span className="mb-1 text-center font-mono text-[10px] font-semibold text-ink sm:text-[11.5px]">{r[sortBy]}</span>
                <div
                  className={`border-2 border-b-0 border-ink transition-[height] duration-700 ease-out motion-reduce:transition-none ${fill}`}
                  style={{ height: live ? `${pct}%` : '0%', transitionDelay: `${i * 45}ms` }}
                />
              </div>
            )
          })}
        </div>
        <div className="mt-1.5 flex gap-1 sm:gap-2">
          {sorted.map((r) => (
            <p key={r.id} className="tl-mono flex-1 text-center text-[10px] font-semibold text-ink">
              {r.id}
            </p>
          ))}
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="relative border-2 border-ink bg-mint p-3">
            <p className="tl-mono text-[10px] font-bold text-ink">Success cases: {[...top].join(', ')}</p>
            <p className="mt-1 text-[13px] leading-snug text-ink">
              What did you practice, and right before which real call? What did you do differently on that call?
            </p>
            <span className="tl-stamp absolute -top-3 right-2 text-[0.58rem] text-stamp-green" style={stampStyle(live, 0.8, '-5deg')}>
              Interview
            </span>
          </div>
          <div className="relative border-2 border-ink bg-peach p-3">
            <p className="tl-mono text-[10px] font-bold text-ink">Non-success cases: {[...bottom].join(', ')}</p>
            <p className="mt-1 text-[13px] leading-snug text-ink">
              What got in the way? Time, the scenario, the tool, or something else? What would have made you use it?
            </p>
            <span className="tl-stamp absolute -top-3 right-2 text-[0.58rem] text-stamp-red" style={stampStyle(live, 1, '5deg')}>
              Interview
            </span>
          </div>
        </div>
      </div>
    </Figure>
  )
}
