'use client'

import { useState } from 'react'
import { useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: a two-minute Hinglish term insurance pitch, printed line by line
// ------------------------------------------------------------------------------
type HeroLine = { tag: string; line: string; meaning: string; stamp: string; at: number }

// `at` is the call clock, in seconds, when the line ends.
const LINES: HeroLine[] = [
  {
    tag: 'Open',
    line: '“Namaste Amit ji, main Neha, Suraksha Insurance se. Do minute baat ho sakti hai?”',
    meaning: 'Hello Amit, Neha from Suraksha Insurance. Can we talk for two minutes?',
    stamp: 'Permission',
    at: 15,
  },
  {
    tag: 'Need',
    line: '“Ghar mein kaun aap par depend karta hai? Koi home loan chal raha hai?”',
    meaning: 'Who depends on you at home? Is a home loan running?',
    stamp: 'Need first',
    at: 45,
  },
  {
    tag: 'Fit',
    line: '“Toh seedha term plan: sirf protection, maturity par paisa wapas nahi.”',
    meaning: 'Then a plain term plan: protection only, no money back at maturity.',
    stamp: 'One product',
    at: 65,
  },
  {
    tag: 'Cost',
    line: '“1 crore ka cover, lagbhag ₹1,100 mahina.”',
    meaning: '₹1 crore of cover, about ₹1,100 a month.',
    stamp: 'Cost in ₹',
    at: 80,
  },
  {
    tag: 'Must say',
    line: '“Policy milne ke baad 30 din ka free-look hai.”',
    meaning: 'You have a 30-day free look once the policy arrives.',
    stamp: 'Disclosed',
    at: 100,
  },
  {
    tag: 'Next',
    line: '“Kal shaam 6 baje proposal saath mein bharein?”',
    meaning: 'Shall we fill in the proposal together at 6 pm tomorrow?',
    stamp: 'Dated',
    at: 120,
  },
]

const STEP_MS = 760
const LAST = LINES.length + 1
const ROTS = ['-5deg', '4deg', '-3deg', '5deg', '-4deg', '3deg']

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

export function PitchCardHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const [run, setRun] = useState(0)
  const step = useStepper(inView, LAST, STEP_MS, `run-${run}`)
  const shown = Math.min(step, LINES.length)
  const seconds = shown === 0 ? 0 : LINES[shown - 1].at

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ A two-minute pitch in Hinglish, line by line ]</p>
        <button type="button" onClick={() => setRun((r) => r + 1)} className="tl-btn tl-btn-sm">
          Replay
        </button>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <p className="tl-mono shrink-0 text-[10.5px] font-bold text-ink">Call</p>
        <div className="h-3.5 flex-1 border-2 border-ink bg-paper">
          <div
            className="h-full border-r-2 border-ink bg-sky transition-[width] duration-700 ease-out motion-reduce:transition-none"
            style={{ width: `${(seconds / 120) * 100}%` }}
          />
        </div>
        <p className="w-14 shrink-0 text-right font-mono text-[13px] font-bold tabular-nums text-ink">{clock(seconds)}</p>
      </div>

      <ol className="mt-4 space-y-2">
        {LINES.map((l, i) => {
          const on = step >= i + 1
          const must = l.tag === 'Must say'
          return (
            <li
              key={`${run}-${l.tag}`}
              className={`grid grid-cols-[64px_1fr] gap-x-2 border-2 border-ink px-2 py-2 transition-colors duration-300 sm:grid-cols-[78px_1fr_auto] sm:gap-x-3 sm:px-3 ${
                on ? (must ? 'bg-butter' : 'bg-sheet') : 'bg-paper'
              }`}
            >
              <p className="tl-mono pt-0.5 text-[10px] font-bold text-ink-2 sm:text-[10.5px]">{l.tag}</p>
              <div className="min-w-0">
                <p className="tl-line text-[13px] font-semibold leading-snug text-ink sm:text-[14px]" style={printStyle(on, 0)}>
                  {l.line}
                </p>
                <p
                  className={`mt-0.5 text-[11.5px] leading-snug text-ink-2 transition-opacity duration-500 ${on ? 'opacity-100' : 'opacity-0'}`}
                >
                  {l.meaning}
                </p>
              </div>
              <div className="col-start-2 mt-1.5 sm:col-start-3 sm:row-start-1 sm:mt-0 sm:self-center">
                <span className="tl-stamp text-stamp-green" style={stampStyle(on, 0.55, ROTS[i])}>
                  {l.stamp}
                </span>
              </div>
            </li>
          )
        })}
      </ol>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p
          className={`border-2 border-ink bg-mint px-3 py-1.5 font-mono text-[12px] font-bold uppercase text-ink shadow-[4px_4px_0_var(--color-ink)] transition-all duration-500 ${
            step >= LAST ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
          }`}
        >
          6 of 6 lines · ready for a live call
        </p>
        <p className="text-[11px] leading-snug text-ink-2">Example call. Names, company and premium are illustrative.</p>
      </div>
    </div>
  )
}
