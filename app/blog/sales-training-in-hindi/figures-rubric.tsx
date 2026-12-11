'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { CRITERIA } from './data'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// one Hinglish practice call, scored criterion by criterion
// ------------------------------------------------------------------------------
type Attempt = 'early' | 'late'

// Example scores for one rep: 0 missed, 1 partly, 2 met.
const SCORES: Record<Attempt, number[]> = {
  early: [1, 2, 0, 0, 1, 1],
  late: [2, 2, 2, 2, 1, 2],
}
const PASS_TOTAL = 10
const MAX_TOTAL = CRITERIA.length * 2
const SCORE_STAMP = ['Missed', 'Partly', 'Met'] as const
const SCORE_COLOR = ['text-stamp-red', 'text-ink-2', 'text-stamp-green'] as const

export function HinglishRubric() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [attempt, setAttempt] = useState<Attempt>('early')
  const step = useStepper(inView, CRITERIA.length, 450, attempt)
  const scores = SCORES[attempt]
  const total = scores.slice(0, step).reduce((s, x) => s + x, 0)
  const done = step >= CRITERIA.length
  const ready = done && total >= PASS_TOTAL && !scores.includes(0)

  return (
    <Figure
      title="Live-call check: one Hinglish practice call, scored line by line"
      caption="Example scores for one new rep on an admissions practice call, not data. Each criterion scores 0 (missed), 1 (partly) or 2 (met). We suggest 10 of 12 with no zero before live calls. Nothing on the sheet scores grammar or penalises switching languages."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Attempt>
            label="Practice call"
            value={attempt}
            onChange={setAttempt}
            options={[
              { value: 'early', label: 'Day 2 call' },
              { value: 'late', label: 'Day 26 call' },
            ]}
          />
          <p className="text-sm text-ink-2">
            <CountUp value={total} start={inView} className="font-mono text-2xl font-bold text-ink" /> / {MAX_TOTAL}
          </p>
        </div>
        <ul className="divide-y-2 divide-ink border-2 border-ink bg-paper">
          {CRITERIA.map((c, i) => {
            const on = i < step
            const s = scores[i]
            return (
              <li key={c.name} className="flex items-center justify-between gap-3 px-3 py-2.5">
                <div className="min-w-0">
                  <p className="tl-mono text-[10.5px] font-semibold text-ink">{c.name}</p>
                  <p className="text-xs leading-snug text-ink-2">{c.pass}</p>
                </div>
                <span
                  className={`tl-mono shrink-0 border-2 border-current px-1.5 py-0.5 text-[10px] font-bold transition-opacity duration-300 ${SCORE_COLOR[s]} ${
                    on ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {SCORE_STAMP[s]} · {s}
                </span>
              </li>
            )
          })}
        </ul>
        <div className="mt-4 flex min-h-[44px] items-center gap-3">
          <span className="tl-mono text-[11px] font-semibold text-ink">Verdict</span>
          {done && (
            <span
              key={attempt}
              className={`tl-stamp ${ready ? 'text-stamp-green' : 'text-stamp-red'}`}
              style={stampStyle(true, 0.1, ready ? '-4deg' : '4deg')}
            >
              {ready ? 'Ready for live calls' : 'Practice again'}
            </span>
          )}
        </div>
      </div>
    </Figure>
  )
}
