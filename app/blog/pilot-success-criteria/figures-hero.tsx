'use client'

import { useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: a 30-day pilot with four gates
// ------------------------------------------------------------------------------
const GATES = [
  { day: 0, label: 'Day 0', title: 'Criteria signed', note: 'Six criteria, targets and a decision date, signed by the budget owner', stamp: 'Signed', fill: 'bg-sky' },
  { day: 7, label: 'Day 7', title: 'Activation check', note: '13 of 15 reps finished a first session', stamp: '87% started', fill: 'bg-butter' },
  { day: 21, label: 'Day 21', title: 'Practice check', note: 'Median 2.4 sessions per rep per week', stamp: 'On pace', fill: 'bg-mint' },
  { day: 30, label: 'Day 30', title: 'Decision', note: 'Same scenario rescored: 2.1 to 2.9 of 4', stamp: 'Go', fill: 'bg-peach' },
] as const

const STEP_MS = 1300
const tilt = (i: number) => (i % 2 ? '6deg' : '-6deg')

export function PilotTimelineHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  const step = useStepper(inView, GATES.length, STEP_MS, 'hero')
  const at = step === 0 ? 0 : (GATES[step - 1].day / 30) * 100

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-4 pb-6 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-8"
    >
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ A 30-day AI roleplay pilot, four gates ]</p>
        <p className="tl-mono text-[10.5px] text-ink-2">One team of 15 reps · example numbers</p>
      </div>

      <div className="mb-8 px-1">
        <div className="relative h-9 border-2 border-ink bg-paper">
          <div
            className="absolute inset-y-0 left-0 bg-sky-soft transition-[width] duration-1000 ease-out motion-reduce:transition-none"
            style={{ width: `${at}%` }}
          />
          {[7, 14, 21].map((d) => (
            <span key={d} className="absolute inset-y-0 border-l border-dashed border-ink/40" style={{ left: `${(d / 30) * 100}%` }} />
          ))}
          {GATES.map((g, i) => (
            <span
              key={g.label}
              className={`absolute top-1/2 h-5 w-5 -translate-y-1/2 border-2 border-ink transition-transform duration-500 motion-reduce:transition-none ${
                step > i ? `${g.fill} scale-100` : 'scale-0'
              }`}
              style={{ left: `calc(${(g.day / 30) * 100}% - ${g.day === 0 ? 0 : g.day === 30 ? 20 : 10}px)` }}
            />
          ))}
        </div>
        <div className="tl-mono mt-1.5 flex justify-between text-[10px] text-ink-2">
          <span>Day 0</span>
          <span>Week 1</span>
          <span>Week 2</span>
          <span>Week 3</span>
          <span>Day 30</span>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {GATES.map((g, i) => {
          const on = step > i
          const last = i === GATES.length - 1
          return (
            <div
              key={g.label}
              className={`flex flex-col border-2 border-ink p-3 transition-opacity duration-500 motion-reduce:transition-none ${
                on ? 'opacity-100' : 'opacity-25'
              } ${last ? 'bg-sheet shadow-[5px_5px_0_var(--color-ink)]' : 'bg-sheet'}`}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className={`tl-mono border-2 border-ink px-1.5 py-0.5 text-[10px] font-semibold text-ink ${g.fill}`}>{g.label}</span>
              </div>
              <p className="text-[15px] font-semibold leading-snug text-ink">{g.title}</p>
              <p className="mt-1 text-[13px] leading-snug text-ink-2">{g.note}</p>
              <div className="mt-auto flex justify-end pt-3">
                <span className="tl-stamp text-[11px] text-stamp-green" style={stampStyle(on, 0.6, tilt(i))}>
                  {g.stamp}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
