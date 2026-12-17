'use client'

import { useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { useStepper } from './fx'
import { ALL, MUST, STOPS } from './questions'

// ------------------------------------------------------------------------------
// answer sheet: tap a question to move it from nothing, to said, to written
// ------------------------------------------------------------------------------
type State = 0 | 1 | 2
const STATES = [
  { label: 'No answer', fill: 'bg-sheet' },
  { label: 'They said so', fill: 'bg-peach' },
  { label: 'In writing', fill: 'bg-mint' },
] as const

// How a friendly first call tends to end: plenty said, little written. An invented example.
const FIRST_CALL: State[] = [1, 1, 1, 2, 1, 0, 1, 0, 0, 1, 0, 2]
const EMPTY: State[] = ALL.map(() => 0)
const WRITTEN: State = 2

export function AnswerSheet() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const shown = useStepper(inView, ALL.length, 160, 'sheet')
  const [mine, setMine] = useState<State[] | null>(null)
  const marks = mine ?? FIRST_CALL.map((s, i) => (i < shown ? s : 0))
  const written = marks.filter((m) => m === WRITTEN).length
  const open = MUST.filter((n) => marks[n - 1] !== WRITTEN)

  const tap = (i: number) => {
    const next = marks.slice()
    next[i] = ((marks[i] + 1) % STATES.length) as State
    setMine(next)
  }

  return (
    <Figure
      title="Mark it after the vendor call. Tap a box to change it"
      caption="It opens on an invented first call: plenty said, not much written. The three boxes with a heavy edge are the ones we would not sign without."
    >
      <div ref={ref}>
        <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
          {STOPS.map((stop, s) => (
            <section key={stop.name}>
              <h3 className={`border-2 border-b-0 border-ink px-2.5 py-1.5 font-mono text-[14px] font-bold uppercase leading-tight text-ink ${stop.fill}`}>{stop.name}</h3>
              <div className="border-2 border-ink">
                {stop.questions.map((q, i) => {
                  const n = s * stop.questions.length + i
                  const state = STATES[marks[n]]
                  return (
                    <button
                      key={q.short}
                      type="button"
                      onClick={() => tap(n)}
                      aria-label={`Question ${n + 1}, ${q.short}: ${state.label}. Tap to change.`}
                      className={`flex w-full cursor-pointer items-center justify-between gap-2 border-b-2 border-ink py-2 pr-2.5 text-left transition-colors duration-300 last:border-b-0 hover:bg-butter ${
                        q.must ? 'border-l-[7px] pl-1.5' : 'pl-2.5'
                      } ${state.fill}`}
                    >
                      <span className="text-[15px] font-semibold leading-tight text-ink">
                        <span className="mr-1.5 font-mono">{n + 1}</span>
                        {q.short}
                      </span>
                      <span className="shrink-0 font-mono text-[12px] font-semibold text-ink">{state.label}</span>
                    </button>
                  )
                })}
              </div>
            </section>
          ))}
        </div>
        <div className="mt-4 border-2 border-ink bg-paper p-3.5">
          <div className="flex items-baseline justify-between gap-3">
            <p className="font-mono text-[17px] font-bold text-ink">{written} of 12 in writing</p>
            <button type="button" onClick={() => setMine(EMPTY)} className="cursor-pointer font-mono text-[13px] font-semibold text-ink underline underline-offset-4 hover:bg-butter">
              Clear it
            </button>
          </div>
          <div className="mt-2 h-4 border-2 border-ink bg-sheet">
            <div className="h-full bg-stamp-green transition-[width] duration-500 ease-out motion-reduce:transition-none" style={{ width: `${(written / ALL.length) * 100}%` }} />
          </div>
          <p className="mt-2.5 min-h-[44px] text-[15.5px] leading-snug text-ink" aria-live="polite">
            {open.length === 0 ? (
              <>
                <strong>Good enough to sign.</strong> The big three are written down. Chase the rest before you invite the whole team.
              </>
            ) : (
              <>
                <strong>Don’t sign yet.</strong> Still not in writing: {open.map((n) => `${n} (${ALL[n - 1].short.toLowerCase()})`).join(', ')}.
              </>
            )}
          </p>
        </div>
      </div>
    </Figure>
  )
}
