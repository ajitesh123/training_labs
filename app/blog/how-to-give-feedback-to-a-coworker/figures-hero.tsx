'use client'

import { useState } from 'react'
import { Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: the same late deck raised two ways, with the coworker's guard going up or down
// ------------------------------------------------------------------------------
type Mode = 'vague' | 'moves'
type Turn = { who: 'You' | 'Dev'; text: string; stamp?: string; good?: boolean; guard: number }

const TURNS: Record<Mode, Turn[]> = {
  vague: [
    { who: 'You', text: '“Hey, you’re always late with stuff.”', stamp: '“Always”', good: false, guard: 3 },
    { who: 'Dev', text: '“Always? I sent the deck yesterday.”', guard: 3 },
    { who: 'You', text: '“You just need to be more organized.”', stamp: 'Verdict', good: false, guard: 4 },
    { who: 'Dev', text: '“Right. Thanks for that.”', guard: 4 },
    { who: 'You', text: '“Anyway. Just sort it out.”', stamp: 'No request', good: false, guard: 5 },
    { who: 'Dev', text: '“Fine.”', guard: 5 },
  ],
  moves: [
    { who: 'You', text: '“Have you got five minutes about Tuesday’s client deck?”', stamp: 'Asked first', good: true, guard: 1 },
    { who: 'Dev', text: '“Sure, what’s up?”', guard: 1 },
    { who: 'You', text: '“It reached me at 9:40 for a 10:00 call, so I couldn’t check it. Slide 6 went out with last quarter’s total.”', stamp: 'Moment + effect', good: true, guard: 2 },
    { who: 'Dev', text: '“Ah. Finance sent the numbers late.”', guard: 2 },
    { who: 'You', text: '“That makes sense. Could you send what you have by 4 the day before, even with gaps? How does that sound?”', stamp: 'Request + question', good: true, guard: 1 },
    { who: 'Dev', text: '“4 works. I’ll flag anything still missing.”', guard: 0 },
  ],
}

export function PeerFeedbackHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const [mode, setMode] = useState<Mode>('vague')
  const [run, setRun] = useState(0)
  const turns = TURNS[mode]
  const step = useStepper(inView, turns.length, 1300, `${mode}-${run}`)
  const guard = step === 0 ? 1 : turns[step - 1].guard
  const done = step >= turns.length

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ Example: one late deck, raised two ways with a coworker ]</p>
        <button type="button" onClick={() => setRun((r) => r + 1)} className="tl-btn tl-btn-sm">
          Replay
        </button>
      </div>
      <div className="mt-3">
        <Segmented<Mode>
          label="How you raise it"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'vague', label: 'Vague' },
            { value: 'moves', label: 'Five moves' },
          ]}
        />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,1fr)_150px]">
        <div className="space-y-2">
          {turns.map((t, i) => {
            const on = step > i
            const you = t.who === 'You'
            return (
              <div key={`${mode}-${run}-${i}`} className={`flex flex-col gap-1.5 ${you ? 'items-start' : 'items-end'}`}>
                <p
                  className={`tl-line max-w-[92%] border-2 border-ink px-2.5 py-1.5 text-[13px] leading-snug text-ink ${
                    you ? 'bg-sky-soft font-semibold' : 'bg-paper'
                  }`}
                  style={printStyle(on, 0.1)}
                >
                  <span className={`tl-mono mr-1.5 px-1 text-[9.5px] font-bold ${you ? 'bg-sky' : 'bg-peach'}`}>{t.who}</span>
                  {t.text}
                </p>
                {t.stamp && (
                  <span
                    className={`tl-stamp ${t.good ? 'text-stamp-green' : 'text-stamp-red'}`}
                    style={stampStyle(on, 0.85, i % 4 ? '4deg' : '-5deg')}
                  >
                    {t.stamp}
                  </span>
                )}
              </div>
            )
          })}
        </div>

        <div className="border-2 border-ink bg-sheet p-3 sm:self-start">
          <p className="tl-mono text-[10.5px] font-semibold text-ink-2">Dev’s guard</p>
          <div className="mt-2 flex gap-1 sm:flex-col-reverse">
            {[1, 2, 3, 4, 5].map((n) => (
              <span
                key={n}
                className={`h-5 flex-1 border-2 border-ink transition-colors duration-300 sm:h-6 sm:flex-none ${
                  n <= guard ? (guard >= 4 ? 'bg-peach' : 'bg-butter') : 'bg-paper'
                }`}
              />
            ))}
          </div>
          <p className="mt-2 font-mono text-lg font-bold tabular-nums text-ink">{guard} / 5</p>
        </div>
      </div>

      <div className="mt-4">
        <span
          key={`${mode}-${run}-end`}
          className={`tl-stamp ${mode === 'moves' ? 'text-stamp-green' : 'text-stamp-red'}`}
          style={stampStyle(done, 0.4, '-4deg')}
        >
          {mode === 'moves' ? 'Agreed: 4 PM the day before' : 'Defensive, nothing agreed'}
        </span>
      </div>
    </div>
  )
}
