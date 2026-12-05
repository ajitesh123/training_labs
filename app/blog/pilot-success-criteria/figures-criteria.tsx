'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// rewrite weak criteria into checkable ones
// ------------------------------------------------------------------------------
type Version = 'weak' | 'strong'
type Part = { k: 'Metric' | 'Baseline' | 'Target' | 'Source' | 'Owner'; v: string }
type Row = { weak: string; strong: string; parts: Part[] }

const ROWS: Row[] = [
  {
    weak: 'Reps like it',
    strong: '13 of 15 invited reps finish a first session by day 7, in the platform’s usage log, checked by the sales manager.',
    parts: [
      { k: 'Metric', v: 'Reps with a first session' },
      { k: 'Baseline', v: '0 (new tool)' },
      { k: 'Target', v: '13 of 15 by day 7' },
      { k: 'Source', v: 'Usage log' },
      { k: 'Owner', v: 'Sales manager' },
    ],
  },
  {
    weak: 'Good adoption',
    strong: 'Median of 2 or more sessions per rep per week in weeks 2 to 4, from the session export, reviewed weekly by enablement.',
    parts: [
      { k: 'Metric', v: 'Sessions per rep per week' },
      { k: 'Baseline', v: 'Role plays today: about 1 a month' },
      { k: 'Target', v: 'Median 2+ a week' },
      { k: 'Source', v: 'Session export' },
      { k: 'Owner', v: 'Enablement lead' },
    ],
  },
  {
    weak: 'Reps get better',
    strong: 'Average rubric score on the pricing-objection scenario rises from the day-1 baseline by at least 0.5 of 4, scored blind by the manager.',
    parts: [
      { k: 'Metric', v: 'Rubric score, same scenario' },
      { k: 'Baseline', v: 'Day-1 session' },
      { k: 'Target', v: '+0.5 of 4 by day 28' },
      { k: 'Source', v: 'Blind manager scoring' },
      { k: 'Owner', v: 'Sales manager' },
    ],
  },
  {
    weak: 'It feels realistic',
    strong: 'Three of our top five reps rate the AI buyer 4 of 5 or higher for “sounds like our customers” after two sessions each.',
    parts: [
      { k: 'Metric', v: 'Realism rating' },
      { k: 'Baseline', v: 'None' },
      { k: 'Target', v: '3 of 5 top reps rate 4+' },
      { k: 'Source', v: 'Two-question survey' },
      { k: 'Owner', v: 'Head of sales' },
    ],
  },
]

const PART_FILL: Record<Part['k'], string> = {
  Metric: 'bg-sky',
  Baseline: 'bg-paper',
  Target: 'bg-butter',
  Source: 'bg-mint',
  Owner: 'bg-peach',
}

export function CriteriaRewrite() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [version, setVersion] = useState<Version>('weak')
  const live = useReplay(inView, version)
  const strong = version === 'strong'

  return (
    <Figure
      title="Rewrite the criteria: from what people will argue about to what anyone can check"
      caption="Example criteria for a 15-rep AI roleplay pilot, written for this post. Targets are examples to adapt, not benchmarks."
      source="Five-part structure from Formable, How to define pilot success criteria (November 2026)."
    >
      <div ref={ref}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Version>
            label="Weak or strong criteria"
            value={version}
            onChange={setVersion}
            options={[
              { value: 'weak', label: 'As usually written' },
              { value: 'strong', label: 'Rewritten' },
            ]}
          />
          <p className="tl-mono text-[10px] text-ink-2">{strong ? 'Five parts each' : 'Tap “Rewritten”'}</p>
        </div>
        <div className="space-y-3">
          {ROWS.map((r, i) => (
            <div key={r.weak} className={`border-2 border-ink p-3 ${strong ? 'bg-sheet' : 'bg-paper'}`}>
              <div className="flex items-start justify-between gap-3">
                <p
                  key={`${version}-${i}`}
                  className={`leading-snug text-ink motion-reduce:![clip-path:none] ${strong ? 'text-[14px]' : 'text-[16px] font-semibold'}`}
                  style={printStyle(live, 0.1 + i * 0.25)}
                >
                  {strong ? r.strong : `“${r.weak}”`}
                </p>
                <span
                  className={`tl-stamp shrink-0 !px-1.5 !py-1 text-[9px] ${strong ? 'text-stamp-green' : 'text-stamp-red'}`}
                  style={stampStyle(live, 0.6 + i * 0.25, i % 2 ? '5deg' : '-5deg')}
                >
                  {strong ? 'Checkable' : 'Arguable'}
                </span>
              </div>
              {strong && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {r.parts.map((p, j) => (
                    <span
                      key={p.k}
                      className={`border-2 border-ink px-1.5 py-0.5 text-[11.5px] text-ink ${PART_FILL[p.k]} ${live ? 'blog-fade-up' : 'opacity-0'}`}
                      style={{ animationDelay: `${300 + i * 200 + j * 60}ms` }}
                    >
                      <span className="tl-mono mr-1 text-[9.5px] font-semibold">{p.k}</span>
                      {p.v}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Figure>
  )
}
