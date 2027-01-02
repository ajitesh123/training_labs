'use client'

import { useState } from 'react'
import { Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: one raise request, two ways to say no, and what the employee leaves with
// ------------------------------------------------------------------------------
type Mode = 'soft' | 'clear'
type Slot = 'answer' | 'reason' | 'numbers' | 'path' | 'date'
type Turn = { who: 'You' | 'Lena'; text: string; fills?: Slot[] }

const SLOTS: { key: Slot; label: string; soft: string }[] = [
  { key: 'answer', label: 'The answer', soft: 'Missing' },
  { key: 'reason', label: 'The reason', soft: 'Vague' },
  { key: 'numbers', label: 'Her numbers', soft: 'Missing' },
  { key: 'path', label: 'A path', soft: 'Missing' },
  { key: 'date', label: 'A date', soft: 'Missing' },
]

const TURNS: Record<Mode, Turn[]> = {
  soft: [
    { who: 'You', text: '“Thanks for raising it. Let’s see what we can do.”' },
    { who: 'Lena', text: '“So is that a yes?”' },
    { who: 'You', text: '“Budgets are tight for everyone right now.”' },
    { who: 'Lena', text: '“When will I know?”' },
    { who: 'You', text: '“Let’s revisit it at some point.”' },
    { who: 'Lena', text: '“Okay.”' },
  ],
  clear: [
    { who: 'You', text: '“I looked at it properly. The answer is no: I can’t move you to $84,000 this year.”', fills: ['answer'] },
    { who: 'Lena', text: '“Why not?”' },
    { who: 'You', text: '“The range for your role is $62,000 to $78,000. You’re at $76,000, near the top.”', fills: ['reason', 'numbers'] },
    { who: 'Lena', text: '“So I’m stuck?”' },
    { who: 'You', text: '“Not stuck. Senior account manager goes to $92,000. It needs two renewals you lead end to end.”', fills: ['path'] },
    { who: 'You', text: '“Let’s review it on 15 April. I’ll send you this in writing today.”', fills: ['date'] },
  ],
}

export function RaiseNoHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const [mode, setMode] = useState<Mode>('soft')
  const [run, setRun] = useState(0)
  const turns = TURNS[mode]
  const step = useStepper(inView, turns.length, 1300, `${mode}-${run}`)
  const done = step >= turns.length
  const filledAt = (s: Slot) => turns.findIndex((t) => t.fills?.includes(s))

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ Example: Lena asks for $84,000. Two ways to say no ]</p>
        <button type="button" onClick={() => setRun((r) => r + 1)} className="tl-btn tl-btn-sm">
          Replay
        </button>
      </div>
      <div className="mt-3">
        <Segmented<Mode>
          label="How you say no"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'soft', label: 'Soft no' },
            { value: 'clear', label: 'Clear no' },
          ]}
        />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,1fr)_196px]">
        <div className="space-y-2">
          {turns.map((t, i) => {
            const you = t.who === 'You'
            return (
              <div key={`${mode}-${run}-${i}`} className={`flex ${you ? 'justify-start' : 'justify-end'}`}>
                <p
                  className={`tl-line max-w-[92%] border-2 border-ink px-2.5 py-1.5 text-[13px] leading-snug text-ink ${
                    you ? 'bg-sky-soft font-semibold' : 'bg-paper'
                  }`}
                  style={printStyle(step > i, 0.1)}
                >
                  <span className={`tl-mono mr-1.5 px-1 text-[9.5px] font-bold ${you ? 'bg-sky' : 'bg-peach'}`}>{t.who}</span>
                  {t.text}
                </p>
              </div>
            )
          })}
        </div>

        <div className="border-2 border-ink bg-sheet p-3 sm:self-start">
          <p className="tl-mono text-[10.5px] font-semibold text-ink-2">What Lena leaves with</p>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-1">
            {SLOTS.map((s, i) => {
              const at = filledAt(s.key)
              const got = mode === 'clear' && at >= 0 && step > at
              const lost = mode === 'soft' && done
              return (
                <div key={`${mode}-${run}-${s.key}`} className="flex min-h-[44px] items-center justify-between gap-2 border-2 border-dashed border-ink/40 bg-paper px-2 py-1">
                  <span className="whitespace-nowrap text-[12px] text-ink-2">{s.label}</span>
                  <span
                    className={`tl-stamp px-1.5 py-1 text-[9.5px] ${got ? 'text-stamp-green' : 'text-stamp-red'}`}
                    style={stampStyle(got || lost, lost ? 0.15 * i : 0.6, i % 2 ? '5deg' : '-5deg')}
                  >
                    {got ? 'In' : s.soft}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="mt-4 min-h-[40px]">
        <span
          key={`${mode}-${run}-end`}
          className={`tl-stamp ${mode === 'clear' ? 'text-stamp-green' : 'text-stamp-red'}`}
          style={stampStyle(done, 0.9, '-4deg')}
        >
          {mode === 'clear' ? 'Left with a plan and a date' : 'Left guessing, and looking'}
        </span>
      </div>
    </div>
  )
}
