'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useReplay } from './fx'
import { CRITERIA } from './rubric'

// ------------------------------------------------------------------------------
// a four-part rubric with anchors, scoring one student's first and second attempt
// ------------------------------------------------------------------------------
type Attempt = 'first' | 'second'
// Example scores for one student, written for this post.
const SCORES: Record<Attempt, number[]> = { first: [2, 1, 2, 3], second: [3, 3, 3, 3] }

// Example thresholds: 12 or more ready, 9 to 11 almost ready, 8 or less not ready.
function readiness(total: number) {
  if (total >= 12) return { label: 'Ready', tone: 'text-stamp-green' }
  if (total >= 9) return { label: 'Almost ready', tone: 'text-ink' }
  return { label: 'Not ready', tone: 'text-stamp-red' }
}

export function RubricScorer() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [attempt, setAttempt] = useState<Attempt>('first')
  const live = useReplay(inView, attempt)
  const scores = SCORES[attempt]
  const total = scores.reduce((a, b) => a + b, 0)
  const r = readiness(total)

  return (
    <Figure
      title="One student, two attempts, scored on the same anchored rubric"
      caption="Example scores written for this post. The readiness bands (12 or more ready, 9 to 11 almost ready, 8 or less not ready) are example thresholds; the three labels follow a practice NACE’s members describe, where interviewers mark each student ready, almost ready or not ready."
      source="NACE, Preparing students for, setting up mock interviews (January 2019)."
    >
      <div ref={ref}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Attempt>
            label="Attempt"
            value={attempt}
            onChange={setAttempt}
            options={[
              { value: 'first', label: 'First mock' },
              { value: 'second', label: 'Second mock' },
            ]}
          />
          <div className="flex items-center gap-4">
            <p className="text-sm text-ink-2">
              <CountUp value={total} start={live} className="font-mono text-3xl font-bold text-ink" /> / 16
            </p>
            <span key={attempt} className={`tl-stamp text-[12px] ${r.tone}`} style={stampStyle(live, 1.1, '-5deg')}>
              {r.label}
            </span>
          </div>
        </div>

        <div className="space-y-3">
          {CRITERIA.map((c, i) => {
            const v = scores[i]
            return (
              <div key={c.name} className="border-2 border-ink bg-paper p-3">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-ink">{c.name}</p>
                  <span className="grid w-40 grid-cols-4 gap-1">
                    {[1, 2, 3, 4].map((n) => (
                      <span
                        key={n}
                        className={`tl-mono flex h-6 items-center justify-center border-[1.5px] border-ink text-[10px] font-semibold text-ink transition-colors duration-300 motion-reduce:transition-none ${
                          live && n <= v ? (v >= 3 ? 'bg-mint' : 'bg-peach') : 'bg-sheet'
                        }`}
                        style={{ transitionDelay: live ? `${i * 160 + n * 80}ms` : '0ms' }}
                      >
                        {n}
                      </span>
                    ))}
                  </span>
                </div>
                <p key={`${attempt}-${c.name}`} className="blog-fade-up text-[13px] text-ink-2">
                  <span className="tl-mono mr-1.5 text-[9.5px] text-ink">{v} ·</span>
                  {c.anchors[v - 1]}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </Figure>
  )
}
