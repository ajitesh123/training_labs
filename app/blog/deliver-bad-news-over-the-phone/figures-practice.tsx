'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// the practice scorecard: the same call on round 1 and round 3
// ------------------------------------------------------------------------------
type Take = 'one' | 'three'
type Row = { item: string; must?: boolean; score: Record<Take, number> }

// Example scores out of 3. Must-pass items are pass or fail, shown as 3 or 0.
const ROWS: Row[] = [
  { item: 'Confirmed identity before any detail', must: true, score: { one: 3, three: 3 } },
  { item: 'Asked if it was a good time and a private place', must: true, score: { one: 0, three: 3 } },
  { item: 'Warning shot, then the news in plain words', score: { one: 1, three: 3 } },
  { item: 'Stayed silent after the news', score: { one: 0, three: 2 } },
  { item: 'Responded to the emotion before the facts', score: { one: 1, three: 2 } },
  { item: 'Asked what they understood', score: { one: 0, three: 2 } },
  { item: 'Next step with a day and a time', score: { one: 2, three: 3 } },
]

const MAX = ROWS.length * 3

export function PracticeScorecard() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [take, setTake] = useState<Take>('one')
  const step = useStepper(inView, ROWS.length + 1, 420, take)
  const total = ROWS.reduce((s, r) => s + r.score[take], 0)
  const failedMust = ROWS.some((r) => r.must && r.score[take] === 0)

  return (
    <Figure
      title="One rehearsal, scored: the same call on round 1 and round 3"
      caption="Example scores for one learner, written for this post. Must-pass items fail the whole call when missed, whatever the total."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Take>
            label="Round"
            value={take}
            onChange={setTake}
            options={[
              { value: 'one', label: 'Round 1' },
              { value: 'three', label: 'Round 3' },
            ]}
          />
          <p className="font-mono text-[15px] font-bold text-ink">
            <CountUp value={step > ROWS.length ? total : 0} start={inView} /> / {MAX}
          </p>
        </div>
        <ul className="space-y-2 border-2 border-ink bg-paper p-3">
          {ROWS.map((r, i) => {
            const s = r.score[take]
            const on = step > i
            return (
              <li key={r.item} className="grid grid-cols-[1fr_5.5rem] items-center gap-3 sm:grid-cols-[1fr_8rem]">
                <p className="text-[13.5px] leading-snug text-ink">
                  {r.must && <span className="tl-mono mr-1.5 border border-ink bg-butter px-1 text-[9px] font-bold">Must</span>}
                  {r.item}
                </p>
                {r.must ? (
                  <span
                    className={`tl-mono border-2 border-ink py-0.5 text-center text-[10px] font-bold text-ink transition-opacity duration-300 ${
                      s === 0 ? 'bg-peach' : 'bg-mint'
                    } ${on ? 'opacity-100' : 'opacity-0'}`}
                  >
                    {s === 0 ? 'Fail' : 'Pass'}
                  </span>
                ) : (
                  <div className="flex h-4 border-2 border-ink bg-sheet">
                    <div
                      className={`h-full transition-[width] duration-500 ease-out motion-reduce:transition-none ${s === 3 ? 'bg-mint' : 'bg-sky'}`}
                      style={{ width: on ? `${(s / 3) * 100}%` : '0%' }}
                    />
                  </div>
                )}
              </li>
            )
          })}
        </ul>
        <div className="mt-4 flex min-h-[3.5rem] flex-wrap items-center justify-between gap-3">
          <p className="max-w-md text-[13.5px] leading-snug text-ink">
            {take === 'one'
              ? 'Round 1 got the facts out, fast, to someone driving. The must-pass miss fails the call.'
              : 'Round 3 checks the setting, pauses, and asks before it explains. Silence is still the weakest item.'}
          </p>
          <span
            key={take}
            className={`tl-stamp ${failedMust ? 'text-stamp-red' : 'text-stamp-green'}`}
            style={stampStyle(step > ROWS.length, 0.3, '-4deg')}
          >
            {failedMust ? 'Fail: must-pass missed' : 'Pass'}
          </span>
        </div>
      </div>
    </Figure>
  )
}
