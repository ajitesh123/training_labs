'use client'

import { useState } from 'react'
import { CountUp, useInView } from '@/components/blog/figures'
import { FORM } from './content'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: the 45-minute agenda runs block by block, and the form fills in behind it
// ------------------------------------------------------------------------------
const TOTAL = FORM.reduce((s, r) => s + r.minutes, 0)

const minutesAt = (step: number) => FORM.slice(0, step).reduce((s, r) => s + r.minutes, 0)

export function IntakeFormHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const [run, setRun] = useState(0)
  const step = useStepper(inView, FORM.length, 1100, `run-${run}`)
  const done = step >= FORM.length

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ One intake meeting: the agenda runs, the form fills in ]</p>
        <button type="button" onClick={() => setRun((r) => r + 1)} className="tl-btn tl-btn-sm">
          Replay
        </button>
      </div>

      <div className="mt-4 flex items-end justify-between gap-3">
        <p className="tl-mono text-[10.5px] font-semibold text-ink-2">Agenda, in minutes</p>
        <p className="font-mono text-[13px] font-bold text-ink">
          <CountUp value={minutesAt(step)} start={inView} durationMs={700} /> / {TOTAL} min
        </p>
      </div>
      <div className="mt-1.5 flex h-9 border-2 border-ink bg-paper">
        {FORM.map((r, i) => (
          <div
            key={`${run}-${r.key}`}
            style={{ flexGrow: r.minutes, flexBasis: 0 }}
            className={`flex items-center justify-center border-r-2 border-ink font-mono text-[10px] font-bold text-ink transition-colors duration-500 last:border-r-0 sm:text-[11px] ${
              step > i ? 'bg-sky' : step === i && inView ? 'bg-butter' : 'bg-paper'
            }`}
          >
            {r.minutes}
          </div>
        ))}
      </div>

      <div className="mt-4 border-2 border-ink bg-sheet">
        <div className="flex items-center justify-between border-b-2 border-ink bg-paper px-2.5 py-1.5">
          <p className="tl-mono text-[10.5px] font-bold text-ink">Intake form: night dispatch supervisor</p>
          <p className="tl-mono hidden text-[10px] text-ink-2 sm:block">Brightwell Freight · example</p>
        </div>
        {FORM.map((r, i) => {
          const on = step > i
          return (
            <div key={`${run}-${r.key}-row`} className="grid grid-cols-[92px_minmax(0,1fr)] border-b border-ink/25 last:border-b-0 sm:grid-cols-[132px_minmax(0,1fr)]">
              <p
                className={`tl-mono border-r-2 border-ink px-2 py-2 text-[9.5px] font-semibold leading-tight text-ink transition-colors duration-500 sm:text-[10.5px] ${
                  on ? 'bg-butter' : 'bg-sheet'
                }`}
              >
                {r.label}
              </p>
              <div className="relative min-h-[38px] px-2.5 py-2">
                {!on && <span className="absolute inset-x-2.5 bottom-3 border-b-2 border-dashed border-ink/25" />}
                <p
                  key={`${run}-${r.key}-${on}`}
                  className="tl-line text-[12px] leading-snug text-ink sm:text-[13.5px]"
                  style={printStyle(on, 0.05)}
                >
                  {r.line}
                </p>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">
        <span key={`${run}-a`} className="tl-stamp text-stamp-green" style={stampStyle(done, 0.4, '-5deg')}>
          Read back and agreed
        </span>
        <p
          className={`text-[12.5px] leading-snug text-ink-2 transition-opacity duration-500 ${done ? 'opacity-100' : 'opacity-0'}`}
        >
          Every line now holds a number, a name, a date or something that happened.
        </p>
      </div>
    </div>
  )
}
