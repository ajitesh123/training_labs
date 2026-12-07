'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { MOMENTS, type MomentId } from './content'
import { printStyle, stampStyle, useReplay, useStepper } from './fx'

// ------------------------------------------------------------------------------
// weak line vs stronger line, per moment
// ------------------------------------------------------------------------------
export function MomentLines() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [id, setId] = useState<MomentId>('greet')
  const live = useReplay(inView, id)
  const m = MOMENTS.find((x) => x.id === id) ?? MOMENTS[0]

  return (
    <Figure
      title="Same shopper, two replies: pick a moment"
      caption="Example lines written for this guide. The return policy and products are examples; swap in your own store’s range and rules before anyone practices them."
    >
      <div ref={ref}>
        <div className="mb-5">
          <Segmented<MomentId>
            label="Moment of the visit"
            value={id}
            onChange={setId}
            options={MOMENTS.map((x) => ({ value: x.id, label: x.name }))}
          />
        </div>
        <div className="mb-3 border-2 border-ink bg-paper p-3">
          <p className="tl-mono mb-1 text-[10px] font-semibold text-ink-2">Shopper</p>
          <p className="text-[15px] font-semibold text-ink">{m.shopper}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex flex-col border-2 border-ink bg-sheet p-3">
            <p className="tl-mono mb-1 text-[10px] font-semibold text-ink-2">New associate, day one</p>
            <p className="mb-3 text-sm leading-snug text-ink-2 motion-reduce:![clip-path:none]" style={printStyle(live, 0.1)}>
              {m.weak}
            </p>
            <span className="tl-stamp mt-auto self-start text-[9.5px] text-stamp-red" style={stampStyle(live, 0.8, '-4deg')}>
              {m.weakStamp}
            </span>
          </div>
          <div className="flex flex-col border-2 border-ink bg-mint p-3 shadow-[5px_5px_0_var(--color-ink)]">
            <p className="tl-mono mb-1 text-[10px] font-semibold text-ink-2">After practice</p>
            <p className="mb-3 text-sm font-semibold leading-snug text-ink motion-reduce:![clip-path:none]" style={printStyle(live, 0.6)}>
              {m.strong}
            </p>
            <span className="tl-stamp mt-auto self-start text-[9.5px] text-stamp-green" style={stampStyle(live, 1.4, '5deg')}>
              {m.strongStamp}
            </span>
          </div>
        </div>
        <p className="mt-4 border-2 border-dashed border-ink bg-paper p-3 text-sm text-ink-2">
          <span className="tl-mono mr-2 text-[10.5px] font-semibold text-ink">Why it works</span>
          {m.why}
        </p>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// floor-ready rubric: one practice visit, scored
// ------------------------------------------------------------------------------
type Attempt = 'early' | 'late'

// Example scores for one associate: 0 missed, 1 partly, 2 met.
const SCORES: Record<Attempt, number[]> = {
  early: [1, 0, 1, 0, 1, 1],
  late: [2, 2, 2, 1, 2, 2],
}
const PASS_TOTAL = 10
const MAX_TOTAL = MOMENTS.length * 2
const SCORE_STAMP = ['Missed', 'Partly', 'Met'] as const
const SCORE_COLOR = ['text-stamp-red', 'text-ink-2', 'text-stamp-green'] as const

export function FloorReadyRubric() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [attempt, setAttempt] = useState<Attempt>('early')
  const step = useStepper(inView, MOMENTS.length, 450, attempt)
  const scores = SCORES[attempt]
  const shown = scores.slice(0, step)
  const total = shown.reduce((s, x) => s + x, 0)
  const done = step >= MOMENTS.length
  const ready = done && total >= PASS_TOTAL && !scores.includes(0)

  return (
    <Figure
      title="Floor-ready check: one practice visit, scored moment by moment"
      caption="Example scores for one new associate, not data. Each moment scores 0 (missed), 1 (partly) or 2 (met). The pass mark we suggest is 10 of 12 with no zero, so a strong greeting cannot hide a missed price conversation."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Attempt>
            label="Practice visit"
            value={attempt}
            onChange={setAttempt}
            options={[
              { value: 'early', label: 'Day 2 attempt' },
              { value: 'late', label: 'Day 26 attempt' },
            ]}
          />
          <p className="text-sm text-ink-2">
            <CountUp value={total} start={inView} className="font-mono text-2xl font-bold text-ink" /> / {MAX_TOTAL}
          </p>
        </div>
        <ul className="divide-y-2 divide-ink border-2 border-ink bg-paper">
          {MOMENTS.map((m, i) => {
            const on = i < step
            const s = scores[i]
            return (
              <li key={m.id} className="flex items-center justify-between gap-3 px-3 py-2.5">
                <div className="min-w-0">
                  <p className="tl-mono text-[10.5px] font-semibold text-ink">{m.name}</p>
                  <p className="text-xs leading-snug text-ink-2">{m.pass}</p>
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
              {ready ? 'Ready for a busy shift' : 'Practice again'}
            </span>
          )}
        </div>
      </div>
    </Figure>
  )
}
