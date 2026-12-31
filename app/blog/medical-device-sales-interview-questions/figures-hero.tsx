'use client'

import { useState } from 'react'
import { CountUp, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: a role play with a surgeon who uses a competitor; each reply earns a mark
// ------------------------------------------------------------------------------
type MarkKey = 'ask' | 'number' | 'facts' | 'process' | 'close'
type Turn = { who: 'surgeon' | 'you'; text: string; marks?: MarkKey[] }

const TURNS: Turn[] = [
  { who: 'surgeon', text: '“I’ve used the other company’s stapler for eight years. You have four minutes.”' },
  { who: 'you', text: '“Then I’ll use them well. How are your thick-tissue cases going with it?”', marks: ['ask'] },
  { who: 'surgeon', text: '“Fine. Sometimes I need a second firing on thick tissue.”' },
  { who: 'you', text: '“How often, roughly? And what does a second firing do to the case?”', marks: ['number'] },
  { who: 'surgeon', text: '“Maybe one case in five. It costs a reload and a few minutes.”' },
  {
    who: 'you',
    text: '“That’s the case ours was designed for. I won’t claim more than our data shows, so I’ll bring you the published thick-tissue results.”',
    marks: ['facts'],
  },
  { who: 'surgeon', text: '“Nothing new comes in here without the value analysis committee.”' },
  {
    who: 'you',
    text: '“Understood. Who brings products to the committee, and would you try it on your next five thick-tissue cases first?”',
    marks: ['process', 'close'],
  },
]

const MARKS: { key: MarkKey; label: string }[] = [
  { key: 'ask', label: 'Asked before pitching' },
  { key: 'number', label: 'Found a number' },
  { key: 'facts', label: 'Stayed inside the facts' },
  { key: 'process', label: 'Named the buying process' },
  { key: 'close', label: 'Asked for a small next step' },
]

const earnedAt = (step: number) => new Set(TURNS.slice(0, step).flatMap((t) => t.marks ?? []))

export function RolePlayHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const [run, setRun] = useState(0)
  const step = useStepper(inView, TURNS.length, 1300, `run-${run}`)
  const earned = earnedAt(step)
  const done = step >= TURNS.length

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ Example role play: a made-up stapler, a surgeon who uses a competitor ]</p>
        <button type="button" onClick={() => setRun((r) => r + 1)} className="tl-btn tl-btn-sm">
          Replay
        </button>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-[minmax(0,1fr)_212px]">
        <div className="space-y-2">
          {TURNS.map((t, i) => {
            const on = step > i
            const surgeon = t.who === 'surgeon'
            return (
              <div
                key={`${run}-${i}`}
                className={`border-2 border-ink px-2.5 py-1.5 transition-opacity duration-300 ${surgeon ? 'mr-6 bg-peach' : 'ml-6 bg-sheet'} ${
                  on ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <p className="tl-mono text-[9.5px] font-bold text-ink-2">{surgeon ? 'Surgeon (the manager)' : 'You'}</p>
                <p
                  className={`text-[13px] leading-snug text-ink ${surgeon ? '' : 'tl-line font-semibold'}`}
                  style={surgeon ? undefined : printStyle(on, 0.1)}
                >
                  {t.text}
                </p>
              </div>
            )
          })}
        </div>

        <div className="self-start border-2 border-ink bg-paper p-3">
          <p className="tl-mono mb-2 text-[10.5px] font-semibold text-ink-2">Panel score sheet</p>
          <ul className="space-y-1.5">
            {MARKS.map((m, i) => {
              const hit = earned.has(m.key)
              return (
                <li key={m.key} className="flex items-center gap-2 text-[12.5px] leading-snug text-ink">
                  <span
                    className={`h-4 w-4 shrink-0 border-2 border-ink transition-colors duration-300 ${hit ? 'bg-ink' : 'bg-sheet'}`}
                    style={{ transitionDelay: hit ? `${600 + i * 60}ms` : '0ms' }}
                  />
                  <span className={hit ? 'font-semibold' : 'text-ink-2'}>{m.label}</span>
                </li>
              )
            })}
          </ul>
          <p className="mt-3 border-t-2 border-ink pt-2 text-[13px] text-ink-2">
            Score{' '}
            <span className="font-mono text-xl font-bold text-ink">
              <CountUp value={earned.size} start={inView} durationMs={500} /> / {MARKS.length}
            </span>
          </p>
          <span key={`${run}-stamp`} className="tl-stamp mt-3 text-stamp-green" style={stampStyle(done, 0.5, '-5deg')}>
            Advance to final
          </span>
        </div>
      </div>
    </div>
  )
}
