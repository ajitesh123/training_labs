'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// finalist scorecard: six weighted criteria, three invented finalists
// ------------------------------------------------------------------------------
type Finalist = 'a' | 'b' | 'c'

const CRITERIA = [
  { label: 'Fixes the gap you heard on calls', weight: 3 },
  { label: 'Practice repetitions per rep in 90 days', weight: 3 },
  { label: 'Trains managers to coach it', weight: 2 },
  { label: 'Uses your product, buyers and objections', weight: 2 },
  { label: 'Year-one price per rep', weight: 1 },
  { label: 'Evidence from teams like yours', weight: 1 },
] as const

const FINALISTS: Record<Finalist, { name: string; scores: number[]; verdict: string; good: boolean }> = {
  a: { name: 'Two-day workshop, famous method, nothing after', scores: [2, 0, 0, 1, 1, 1], verdict: 'Buys the event', good: false },
  b: { name: 'Workshop plus twelve weekly coaching calls', scores: [2, 1, 2, 2, 0, 1], verdict: 'Pilot this one', good: true },
  c: { name: 'Self-paced course plus a practice tool', scores: [1, 2, 0, 1, 2, 0], verdict: 'Needs a coach', good: false },
}

const MAX = CRITERIA.reduce((s, c) => s + c.weight * 2, 0)
const total = (f: Finalist) => FINALISTS[f].scores.reduce((s, v, i) => s + v * CRITERIA[i].weight, 0)

export function FinalistScorecard() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [pick, setPick] = useState<Finalist>('a')
  const live = useReplay(inView, pick)
  const f = FINALISTS[pick]

  return (
    <Figure
      title="Score every finalist on the same sheet, weighted toward practice and coaching"
      caption="Invented finalists to show the method. Each criterion scores 0, 1 or 2 and is multiplied by its weight. Set the weights before the first demo, so the most polished presenter cannot set them for you."
    >
      <div ref={ref}>
        <Segmented<Finalist>
          label="Finalist"
          value={pick}
          onChange={setPick}
          options={[
            { value: 'a', label: 'Finalist A' },
            { value: 'b', label: 'Finalist B' },
            { value: 'c', label: 'Finalist C' },
          ]}
        />
        <p className="mt-3 text-sm font-semibold text-ink">{f.name}</p>
        <div className="mt-3 border-2 border-ink bg-paper">
          {CRITERIA.map((c, i) => {
            const v = f.scores[i]
            return (
              <div key={c.label} className="grid grid-cols-[1fr_auto_auto] items-center gap-3 border-b border-ink/20 px-3 py-2 last:border-b-0">
                <p className="text-[13px] leading-snug text-ink">
                  {c.label} <span className="tl-mono text-[10px] text-ink-2">×{c.weight}</span>
                </p>
                <div className="flex gap-1" aria-label={`${v} of 2`}>
                  {[0, 1].map((k) => (
                    <span
                      key={k}
                      className={`h-4 w-4 border-2 border-ink transition-colors duration-300 ${live && k < v ? 'bg-ink' : 'bg-sheet'}`}
                      style={{ transitionDelay: `${i * 140 + k * 70}ms` }}
                    />
                  ))}
                </div>
                <p className="w-7 text-right font-mono text-sm font-bold text-ink">{live ? v * c.weight : 0}</p>
              </div>
            )
          })}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-ink-2">
            Weighted score{' '}
            <CountUp value={live ? total(pick) : 0} start={inView} className="font-mono text-3xl font-bold text-ink" />
            <span className="font-mono text-ink"> / {MAX}</span>
          </p>
          <span
            className={`tl-stamp ${f.good ? 'text-stamp-green' : 'text-stamp-red'}`}
            style={stampStyle(live, 1, f.good ? '-4deg' : '4deg')}
          >
            {f.verdict}
          </span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {(Object.keys(FINALISTS) as Finalist[]).map((k) => (
            <div key={k} className={`border-2 border-ink p-2 ${k === pick ? 'bg-butter shadow-[3px_3px_0_var(--color-ink)]' : 'bg-sheet'}`}>
              <p className="tl-mono text-[10px] font-semibold text-ink-2">Finalist {k.toUpperCase()}</p>
              <div className="mt-1 h-3 border-2 border-ink bg-paper">
                <div
                  className="h-full bg-ink transition-[width] duration-700 ease-out"
                  style={{ width: inView ? `${(total(k) / MAX) * 100}%` : '0%' }}
                />
              </div>
              <p className="mt-1 font-mono text-xs font-bold text-ink">
                {total(k)} / {MAX}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Figure>
  )
}
