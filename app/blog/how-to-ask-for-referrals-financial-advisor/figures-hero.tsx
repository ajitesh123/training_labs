'use client'

import { useState } from 'react'
import { useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: the same thank-you, answered with the ask and with the sentence
// ------------------------------------------------------------------------------
type Turn = { who: 'Advisor' | 'Client'; text: string; at: number }

const ASK: Turn[] = [
  { who: 'Advisor', text: '“Do you know anyone who could use my help?”', at: 2 },
  { who: 'Client', text: '“Hmm. Not really. I’ll think about it.”', at: 3 },
]

const SENTENCE: Turn[] = [
  {
    who: 'Advisor',
    text: '“I’m glad. This is the work I like most: teachers a few years from retirement, choosing between a pension and a lump sum.”',
    at: 5,
  },
  { who: 'Client', text: '“My sister retires in 2028. She’s been worrying about exactly that.”', at: 6 },
  { who: 'Advisor', text: '“Shall I send you a short note you can forward to her?”', at: 7 },
]

const STEP_MS = 800
const EMAIL_AT = 8
const LAST = 9

function Bubble({ turn, on }: { turn: Turn; on: boolean }) {
  const client = turn.who === 'Client'
  return (
    <div
      className={`border-2 border-ink px-2.5 py-2 transition-opacity duration-300 ${client ? 'ml-4 bg-sky-soft sm:ml-6' : 'mr-4 bg-sheet sm:mr-6'} ${
        on ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <p className="tl-mono mb-0.5 text-[9.5px] font-bold text-ink-2">{turn.who}</p>
      <p className="tl-line text-[13px] leading-snug text-ink" style={printStyle(on, 0)}>
        {turn.text}
      </p>
    </div>
  )
}

export function ReferralPathHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const [run, setRun] = useState(0)
  const step = useStepper(inView, LAST, STEP_MS, `run-${run}`)
  const won = step >= LAST

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ Same thank-you, two ways to answer it ]</p>
        <button type="button" onClick={() => setRun((r) => r + 1)} className="tl-btn tl-btn-sm">
          Replay
        </button>
      </div>

      <div
        className={`mx-auto mt-4 max-w-md border-2 border-ink bg-butter px-3 py-2 text-center transition-all duration-500 ${
          step >= 1 ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'
        }`}
      >
        <p className="tl-mono text-[9.5px] font-bold text-ink-2">Client, end of a review</p>
        <p className="text-[14px] font-semibold text-ink">“This plan finally makes sense. Thank you.”</p>
      </div>

      <div key={run} className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="relative border-2 border-dashed border-ink bg-paper p-3">
          <p className="tl-mono mb-2 text-[10.5px] font-bold text-ink">The ask</p>
          <div className="space-y-2">
            {ASK.map((t) => (
              <Bubble key={t.text} turn={t} on={step >= t.at} />
            ))}
          </div>
          <div className="mt-4">
            <span className="tl-stamp text-stamp-red" style={stampStyle(step >= 4, 0.05, '4deg')}>
              Nobody to picture
            </span>
          </div>
        </div>

        <div
          className={`relative border-2 border-ink bg-paper p-3 transition-shadow duration-500 ${won ? 'shadow-[6px_6px_0_var(--color-ink)]' : ''}`}
        >
          <p className="tl-mono mb-2 text-[10.5px] font-bold text-ink">The sentence</p>
          <div className="space-y-2">
            {SENTENCE.map((t) => (
              <Bubble key={t.text} turn={t} on={step >= t.at} />
            ))}
          </div>
          <div
            className={`mt-3 border-2 border-ink bg-mint p-2.5 transition-all duration-500 ${
              step >= EMAIL_AT ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
            }`}
          >
            <p className="tl-mono text-[9.5px] font-bold text-ink-2">Note to forward</p>
            <p className="text-[12.5px] leading-snug text-ink">
              “Happy to talk with your sister about her pension choice. One call, no obligation. She can reply to this email to
              set a time.”
            </p>
          </div>
          <div className="mt-4">
            <span className="tl-stamp text-stamp-green" style={stampStyle(won, 0.05, '-5deg')}>
              Warm introduction
            </span>
          </div>
        </div>
      </div>
      <p className="mt-5 text-[11px] leading-snug text-ink-2">
        Example conversation written for this guide. The sentence names a kind of person, a moment and a decision, so the client
        can think of someone.
      </p>
    </div>
  )
}
