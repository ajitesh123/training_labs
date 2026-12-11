'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { CONVOS } from './content'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// client-ready check: six conversations scored, compliance as a gate
// ------------------------------------------------------------------------------
type Attempt = 'week1' | 'week6'

type Row = { score: 0 | 1 | 2; flag?: string }

// Example scores for one new advisor: 0 missed, 1 partly, 2 met.
const ATTEMPTS: Record<Attempt, Row[]> = {
  week1: [{ score: 1 }, { score: 1 }, { score: 0 }, { score: 1 }, { score: 1, flag: 'Promissory line' }, { score: 1 }],
  week6: [{ score: 2 }, { score: 2 }, { score: 2 }, { score: 2 }, { score: 1 }, { score: 2 }],
}
const PASS_TOTAL = 10
const MAX_TOTAL = CONVOS.length * 2
const LABEL = ['Missed', 'Partly', 'Met'] as const
const COLOR = ['text-stamp-red', 'text-ink-2', 'text-stamp-green'] as const

export function ClientReadyRubric() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [attempt, setAttempt] = useState<Attempt>('week1')
  const step = useStepper(inView, CONVOS.length, 450, attempt)
  const rows = ATTEMPTS[attempt]
  const total = rows.slice(0, step).reduce((s, r) => s + r.score, 0)
  const done = step >= CONVOS.length
  const flagged = rows.some((r) => r.flag)
  const ready = done && total >= PASS_TOTAL && !flagged && rows.every((r) => r.score > 0)
  const verdict = flagged ? 'Compliance flag: practice again' : ready ? 'Ready for a real client' : 'Practice again'

  return (
    <Figure
      title="Client-ready check: six conversations, one compliance gate"
      caption="Example scores for one new advisor, not data. Each conversation scores 0 (missed), 1 (partly) or 2 (met) against its pass mark. We suggest 10 of 12 with no zero, and any promissory or misleading line fails the whole session no matter the score."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Attempt>
            label="Practice session"
            value={attempt}
            onChange={setAttempt}
            options={[
              { value: 'week1', label: 'Week 1 session' },
              { value: 'week6', label: 'Week 6 session' },
            ]}
          />
          <p className="text-sm text-ink-2">
            <CountUp value={total} start={inView} className="font-mono text-2xl font-bold text-ink" /> / {MAX_TOTAL}
          </p>
        </div>
        <ul className="divide-y-2 divide-ink border-2 border-ink bg-paper">
          {CONVOS.map((c, i) => {
            const on = i < step
            const r = rows[i]
            return (
              <li key={c.id} className="flex items-center justify-between gap-3 px-3 py-2.5">
                <div className="min-w-0">
                  <p className="tl-mono text-[10.5px] font-semibold text-ink">{c.name}</p>
                  <p className="text-xs leading-snug text-ink-2">{c.pass}</p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1.5">
                  <span
                    className={`tl-mono border-2 border-current px-1.5 py-0.5 text-[10px] font-bold transition-opacity duration-300 ${COLOR[r.score]} ${
                      on ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {LABEL[r.score]} · {r.score}
                  </span>
                  {r.flag && (
                    <span
                      key={attempt}
                      className="tl-stamp text-[9px] text-stamp-red"
                      style={stampStyle(on, 0.2, '-5deg')}
                    >
                      {r.flag}
                    </span>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
        <div className="mt-4 flex min-h-[44px] flex-wrap items-center gap-3">
          <span className="tl-mono text-[11px] font-semibold text-ink">Verdict</span>
          {done && (
            <span
              key={attempt}
              className={`tl-stamp whitespace-normal ${ready ? 'text-stamp-green' : 'text-stamp-red'}`}
              style={stampStyle(true, 0.1, ready ? '-4deg' : '4deg')}
            >
              {verdict}
            </span>
          )}
        </div>
      </div>
    </Figure>
  )
}
