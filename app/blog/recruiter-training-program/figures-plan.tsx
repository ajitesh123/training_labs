'use client'

import { useState } from 'react'
import { CountUp, Figure, useInView } from '@/components/blog/figures'
import { WEEKS, type WeekHours } from './plan'
import { useReplay } from './fx'

// ------------------------------------------------------------------------------
// six weeks: hours shift from lessons to live work, one gate at a time
// ------------------------------------------------------------------------------
type Part = { key: keyof WeekHours; label: string; fill: string }

const PARTS: Part[] = [
  { key: 'live', label: 'Live work', fill: 'bg-mint' },
  { key: 'practice', label: 'Scored practice', fill: 'bg-butter' },
  { key: 'listen', label: 'Listening in', fill: 'bg-sky' },
  { key: 'learn', label: 'Lessons and tools', fill: 'bg-peach' },
]
const MAX = 30
const PRACTICE_TOTAL = WEEKS.reduce((s, w) => s + w.hours.practice, 0)

export function WeekLadder() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [at, setAt] = useState(0)
  const live = useReplay(inView, String(at))
  const w = WEEKS[at]

  return (
    <Figure
      title="Six weeks, 30 planned hours each. Pick a week to see the gate at the end of it"
      caption={`Hours are our plan, not survey data. Scored practice never drops to zero and adds up to ${PRACTICE_TOTAL} hours. Move the numbers to suit your roles.`}
    >
      <div ref={ref}>
        <div role="group" aria-label="Week" className="grid grid-cols-6 gap-1.5 sm:gap-3">
          {WEEKS.map((x, i) => (
            <button
              key={x.call}
              type="button"
              onClick={() => setAt(i)}
              aria-pressed={at === i}
              aria-label={`Week ${i + 1}: ${x.call}`}
              className="group cursor-pointer text-left"
            >
              <div
                className={`flex h-44 flex-col justify-end border-2 border-ink bg-paper transition-[box-shadow,transform] duration-200 motion-reduce:transition-none sm:h-52 ${
                  at === i ? '-translate-y-1 shadow-[4px_4px_0_var(--color-ink)]' : 'group-hover:-translate-y-0.5'
                }`}
              >
                {[...PARTS].reverse().map((p) => (
                  <div
                    key={p.key}
                    className={`border-t-2 border-ink transition-[height] duration-700 ease-out first:border-t-0 motion-reduce:transition-none ${p.fill}`}
                    style={{ height: inView ? `${(x.hours[p.key] / MAX) * 100}%` : '0%', transitionDelay: `${i * 110}ms` }}
                  />
                ))}
              </div>
              <p className={`tl-mono mt-2.5 text-center text-[10px] font-bold sm:text-[11px] ${at === i ? 'text-ink' : 'text-ink-2'}`}>
                <span className="sm:hidden">W{i + 1}</span>
                <span className="hidden sm:inline">Week {i + 1}</span>
              </p>
            </button>
          ))}
        </div>

        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-[12.5px] text-ink-2">
          {[...PARTS].reverse().map((p) => (
            <li key={p.key} className="flex items-center gap-2">
              <span className={`h-3 w-3 border-[1.5px] border-ink ${p.fill}`} />
              {p.label}
              <CountUp
                value={w.hours[p.key]}
                start={inView}
                durationMs={400}
                format={(n) => `${Math.round(n)}h`}
                className="font-mono font-semibold text-ink"
              />
            </li>
          ))}
        </ul>

        <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_1.4fr]">
          <div className="border-2 border-ink bg-butter p-3.5">
            <p className="tl-mono text-[10px] font-semibold text-ink-2">Week {at + 1} practices</p>
            <p className="mt-1 font-mono text-[17px] font-bold uppercase leading-tight text-ink">{w.call}</p>
            <p className="mt-1.5 text-[13.5px] leading-snug text-ink">{w.drill}</p>
          </div>
          <div
            className={`border-2 border-ink bg-sheet p-3.5 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
              live ? 'translate-x-0 opacity-100' : 'translate-x-3 opacity-0'
            }`}
          >
            <p className="tl-mono text-[10px] font-semibold text-stamp-green">Gate: what they must show</p>
            <p className="mt-1 text-[15px] font-semibold leading-snug text-ink">{w.gate}</p>
          </div>
        </div>
      </div>
    </Figure>
  )
}
