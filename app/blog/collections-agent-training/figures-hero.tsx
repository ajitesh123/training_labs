'use client'

import { useState } from 'react'
import { useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: one collections call, checkpoint by checkpoint
// ------------------------------------------------------------------------------
// Checkpoint names follow ACA International’s eight collection call checkpoints.
const STEPS = [
  { name: 'Verify', who: 'Agent', line: '“Hi, is this Jordan Lee? For your privacy, can you confirm your date of birth?”', stamp: 'Right party' },
  { name: 'Identify', who: 'Agent', line: '“This is Sam at Harbor Recovery. This is an attempt to collect a debt, and any information obtained will be used for that purpose.”', stamp: 'Disclosed' },
  { name: 'Ask', who: 'Agent', line: '“The balance on your store card is $1,240. Can you take care of that today?”', stamp: 'Asked' },
  { name: 'Pause', who: 'Agent', line: '(Three seconds of silence. Sam waits.)', stamp: 'Waited' },
  { name: 'Listen', who: 'Jordan', line: '“I lost my job in October. I can’t pay that.”', stamp: 'Heard' },
  { name: 'Negotiate', who: 'Agent', line: '“I’m sorry. What could you put toward it each month without missing rent?”', stamp: '$80 a month' },
  { name: 'Confirm', who: 'Agent', line: '“So $80 on the 15th of each month, by debit card. I’ll send that to you in writing today.”', stamp: 'Read back' },
  { name: 'Close', who: 'Agent', line: '“If anything changes before the 15th, call me first. Thanks, Jordan.”', stamp: 'Next step set' },
] as const

const STEP_MS = 1500
const tilt = (i: number) => (i % 2 ? '5deg' : '-6deg')

export function CollectionsCallHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  const step = useStepper(inView, STEPS.length, STEP_MS, 'hero')
  const [picked, setPicked] = useState<number | null>(null)
  const done = step >= STEPS.length
  const active = picked ?? Math.max(step - 1, 0)
  const current = STEPS[active]

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-4 pb-6 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-8"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ One collections call, eight checkpoints ]</p>
        <p className="tl-mono text-[10.5px] text-ink-2">Example call · names invented</p>
      </div>

      <div className="grid gap-5 md:grid-cols-[0.9fr_1.1fr]">
        <ol className="grid grid-cols-2 gap-2 md:grid-cols-1">
          {STEPS.map((s, i) => {
            const reached = step > i
            const on = active === i && step > 0
            return (
              <li key={s.name}>
                <button
                  type="button"
                  disabled={!done}
                  onClick={() => setPicked(i)}
                  aria-pressed={on}
                  className={`flex w-full items-center justify-between gap-2 border-2 border-ink px-2.5 py-1.5 text-left transition-colors duration-300 motion-reduce:transition-none ${
                    on ? 'bg-butter' : reached ? 'bg-sheet' : 'bg-paper opacity-40'
                  } ${done ? 'cursor-pointer hover:bg-butter' : 'cursor-default'}`}
                >
                  <span className="tl-mono text-[10.5px] font-semibold text-ink">
                    {i + 1} · {s.name}
                  </span>
                  <span
                    className="tl-stamp hidden !px-1.5 !py-1 text-[9px] text-stamp-green sm:inline-block"
                    style={stampStyle(reached, 0.2, tilt(i))}
                  >
                    {s.stamp}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>

        <div className="flex flex-col border-2 border-ink bg-paper p-4 sm:p-5">
          <p className="tl-mono mb-3 text-[10.5px] text-ink-2">
            Checkpoint {active + 1} of {STEPS.length} · {current.who}
          </p>
          <p
            key={`${active}-${step > 0}`}
            className="min-h-[96px] text-[17px] font-semibold leading-snug text-ink motion-reduce:![clip-path:none] sm:text-[19px]"
            style={printStyle(step > 0, 0.05)}
          >
            {current.line}
          </p>
          <div className="mt-auto flex items-end justify-between gap-3 pt-4">
            <p className="tl-mono text-[10px] text-ink-2">{done ? 'Tap a checkpoint to replay its line' : 'Call in progress'}</p>
            <span
              key={`s-${active}`}
              className="tl-stamp text-[11px] text-stamp-green"
              style={stampStyle(step > 0, 0.7, tilt(active))}
            >
              {current.stamp}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
