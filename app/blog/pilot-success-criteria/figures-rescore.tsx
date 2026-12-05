'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// same scenario, same rubric: day 1 vs day 30 for one rep
// ------------------------------------------------------------------------------
type View = 'day1' | 'day30'

const ROWS = [
  { item: 'Acknowledges the price concern', day1: 2, day30: 3 },
  { item: 'Asks what the price is compared to', day1: 1, day30: 3 },
  { item: 'Ties value to a cost the buyer named', day1: 2, day30: 3 },
  { item: 'Holds price before any concession', day1: 2, day30: 2 },
  { item: 'Asks for a specific next step', day1: 3, day30: 3 },
] as const

const avg = (k: View) => ROWS.reduce((s, r) => s + r[k], 0) / ROWS.length

export function SameScenarioRescore() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [view, setView] = useState<View>('day1')
  const delta = avg('day30') - avg('day1')

  return (
    <Figure
      title="One rep, one scenario, scored the same way on day 1 and day 30"
      caption="Example scores for one rep on a pricing-objection scenario, scored 1 to 4 per item by a manager who did not know which recording came first. The outline shows the other day’s score."
    >
      <div ref={ref}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Segmented<View>
            label="Which session"
            value={view}
            onChange={setView}
            options={[
              { value: 'day1', label: 'Day 1 baseline' },
              { value: 'day30', label: 'Day 30 rescore' },
            ]}
          />
          <p className="text-sm text-ink-2">
            Average{' '}
            <CountUp value={avg(view)} start={inView} format={(n) => n.toFixed(1)} className="font-mono text-lg font-bold text-ink" /> of 4
          </p>
        </div>

        <div className="space-y-3">
          {ROWS.map((r, i) => {
            const now = r[view]
            const other = r[view === 'day1' ? 'day30' : 'day1']
            return (
              <div key={r.item} className="grid grid-cols-1 gap-1.5 sm:grid-cols-[minmax(0,1fr)_220px] sm:items-center sm:gap-4">
                <p className="text-[14px] leading-snug text-ink">{r.item}</p>
                <div className="grid grid-cols-4 gap-1">
                  {[1, 2, 3, 4].map((lvl) => {
                    const filled = inView && lvl <= now
                    const ghost = lvl <= other && lvl > now
                    return (
                      <span
                        key={lvl}
                        className={`h-6 border-2 border-ink transition-colors duration-500 motion-reduce:transition-none ${
                          filled ? (view === 'day30' ? 'bg-mint' : 'bg-sky') : ghost ? 'border-dashed bg-paper' : 'bg-sheet'
                        }`}
                        style={{ transitionDelay: `${i * 90 + lvl * 60}ms` }}
                      />
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3 border-t-2 border-dashed border-ink pt-4">
          <span className="border-2 border-ink bg-butter px-2 py-1 font-mono text-sm font-bold text-ink">
            +<CountUp value={delta} start={inView} format={(n) => n.toFixed(1)} /> of 4
          </span>
          <p className="text-[13.5px] leading-snug text-ink">
            The biggest gain is the question about what the price is compared to: a habit you can hear, not a feeling about
            the tool.
          </p>
        </div>
      </div>
    </Figure>
  )
}
