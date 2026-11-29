'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { CRITERIA, LEVEL_NAMES } from './content'

// ------------------------------------------------------------------------------
// eight practice sessions: the total rises while one skill stays stuck
// ------------------------------------------------------------------------------
type View = 'total' | 'criteria'

// Example rep, eight sessions, levels 1 to 4 per criterion.
const SESSIONS: Record<string, number[]> = {
  opening: [2, 2, 3, 3, 3, 3, 3, 3],
  discovery: [1, 2, 2, 3, 3, 3, 4, 4],
  listening: [2, 2, 2, 3, 3, 3, 3, 3],
  objection: [1, 1, 1, 1, 2, 1, 1, 2],
  next: [2, 3, 3, 3, 4, 4, 4, 4],
}
const COUNT = 8
const TOTALS = Array.from({ length: COUNT }, (_, s) => CRITERIA.reduce((sum, c) => sum + SESSIONS[c.key][s], 0))
const FILL = ['bg-peach', 'bg-butter', 'bg-sky', 'bg-mint']

export function ProgressFigure() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [view, setView] = useState<View>('total')

  return (
    <Figure
      title="Eight practice sessions for one rep: the total versus the criteria"
      caption="Example scores for one rep over eight weekly role plays, not measured data. The total climbs from 8 to 16 out of 20, which looks like steady progress. By criterion, objection handling never leaves the bottom two levels."
    >
      <div ref={ref}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Segmented<View>
            label="View"
            value={view}
            onChange={setView}
            options={[
              { value: 'total', label: 'Total only' },
              { value: 'criteria', label: 'By criterion' },
            ]}
          />
          <p className="tl-mono text-[10.5px] text-ink-2">Sessions 1 to 8</p>
        </div>
        {view === 'total' ? (
          <div className="flex h-48 items-end gap-2 border-b-2 border-ink sm:gap-3">
            {TOTALS.map((t, s) => (
              <div key={s} className="flex h-full flex-1 flex-col justify-end">
                <div
                  className="relative border-2 border-b-0 border-ink bg-sky transition-[height] duration-700 ease-out motion-reduce:transition-none"
                  style={{ height: inView ? `${(t / 20) * 100}%` : '0%', transitionDelay: `${s * 90}ms` }}
                >
                  <span className="absolute inset-x-0 bottom-full mb-1 text-center font-mono text-[11px] font-semibold text-ink">{t}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-1.5">
            {CRITERIA.map((c) => (
              <div key={c.key} className="grid grid-cols-[minmax(0,108px)_1fr] items-center gap-2 sm:grid-cols-[150px_1fr]">
                <span className={`text-[11.5px] leading-tight sm:text-[12.5px] ${c.key === 'objection' ? 'font-semibold text-ink' : 'text-ink-2'}`}>
                  {c.name}
                </span>
                <div className={`grid grid-cols-8 gap-1 ${c.key === 'objection' ? 'outline-2 outline-offset-2 outline-ink' : ''}`}>
                  {SESSIONS[c.key].map((lvl, s) => (
                    <span
                      key={s}
                      title={`Session ${s + 1}: ${LEVEL_NAMES[lvl - 1]}`}
                      className={`blog-fade-up flex h-7 items-center justify-center border-2 border-ink font-mono text-[11px] font-bold text-ink ${FILL[lvl - 1]}`}
                      style={{ animationDelay: `${s * 70}ms` }}
                    >
                      {lvl}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
        {view === 'total' ? (
          <p className="mt-4 flex items-center gap-2 text-[11.5px] text-ink-2">
            <span className="h-3 w-3 shrink-0 border-[1.5px] border-ink bg-sky" />
            Total of five criteria, out of 20
          </p>
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {LEVEL_NAMES.map((n, i) => (
              <span key={n} className="flex items-center gap-2 text-[11.5px] text-ink-2">
                <span className={`h-3 w-3 shrink-0 border-[1.5px] border-ink ${FILL[i]}`} />
                {i + 1} {n}
              </span>
            ))}
          </div>
        )}
      </div>
    </Figure>
  )
}
