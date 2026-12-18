'use client'

import { useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { stampStyle, useReplay } from './fx'
import { STEPS } from './figures-hero'

// ------------------------------------------------------------------------------
// pick what you see in the report; get the step it breaks at and the one fix
// ------------------------------------------------------------------------------
type Symptom = { key: string; seen: string; breaks: number; cause: string; fix: string; ask: string }

const SYMPTOMS: Symptom[] = [
  {
    key: 'never',
    seen: 'Never opened it',
    breaks: 0,
    cause: 'There is no time for it in anyone’s week.',
    fix: 'Book a 10-minute slot on the calendar and say what it replaces.',
    ask: 'Did they get it, and can they open it on the device they use at work?',
  },
  {
    key: 'stalled',
    seen: 'Started, then stopped',
    breaks: 1,
    cause: 'The piece is bigger than the gap they have.',
    fix: 'Cut it to one task that fits in ten minutes.',
    ask: 'Where in the module do most people stop?',
  },
  {
    key: 'once',
    seen: 'Finished once, never again',
    breaks: 2,
    cause: 'Finishing was the finish line.',
    fix: 'Set a pass mark. Done means passed, not watched.',
    ask: 'What score would make you trust them with a real customer?',
  },
  {
    key: 'deadline',
    seen: 'Only the night before the deadline',
    breaks: 3,
    cause: 'Nothing depends on it except a date.',
    fix: 'Tie it to something they want: live calls, leads, a new territory.',
    ask: 'What can a person do after passing that they could not do before?',
  },
  {
    key: 'knows',
    seen: '“I already know this”',
    breaks: 4,
    cause: 'Nobody has asked them to show it.',
    fix: 'Let them test out: pass on the first try and skip the lessons.',
    ask: 'Could they pass the final role play today, cold?',
  },
]

export function WhereTheyStop() {
  const { ref, inView } = useInView<HTMLDivElement>(0.35)
  const [key, setKey] = useState(SYMPTOMS[0].key)
  const s = SYMPTOMS.find((x) => x.key === key) ?? SYMPTOMS[0]
  const live = useReplay(inView, key)

  return (
    <Figure
      title="What does the report show? Find the step, then the fix"
      caption="Each symptom points at one step. The checks for “Never opened it” come from Maxit’s December 2026 guide; the 32% who say they already know the material is from iSpring’s 2026 survey. The fixes are ours."
    >
      <div ref={ref}>
        <p className="tl-mono mb-2 text-[11px] font-semibold text-ink-2">What you see</p>
        <div role="group" aria-label="Symptom" className="grid gap-2 sm:grid-cols-5">
          {SYMPTOMS.map((x) => (
            <button
              key={x.key}
              type="button"
              aria-pressed={x.key === key}
              onClick={() => setKey(x.key)}
              className={`cursor-pointer border-2 border-ink px-2.5 py-2 text-left text-[14px] font-semibold leading-tight transition-colors sm:text-center sm:text-[13px] ${
                x.key === key ? 'bg-ink text-sheet' : 'bg-sheet text-ink hover:bg-butter'
              }`}
            >
              {x.seen}
            </button>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-5 border-2 border-ink">
          {STEPS.map((step, i) => (
            <div
              key={step}
              className={`relative border-r-2 border-ink px-1 py-2 text-center last:border-r-0 ${i < s.breaks ? 'bg-mint' : 'bg-paper'}`}
            >
              <span
                aria-hidden
                className={`absolute inset-0 origin-left bg-butter transition-transform duration-500 ease-out motion-reduce:transition-none ${
                  live && i === s.breaks ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
              <span className="tl-mono relative text-[9.5px] font-semibold leading-tight text-ink sm:text-[11px]">{step}</span>
            </div>
          ))}
        </div>
        <p className="mt-1.5 text-[12px] text-ink-2">
          Green steps went fine. It breaks at the yellow one.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Card label="Why it breaks" text={s.cause} stamp="Cause" ok={false} on={live} />
          <Card label="The one fix" text={s.fix} stamp="Fix" ok on={live} />
        </div>
        <p key={s.key} className="blog-fade-up mt-3 border-2 border-dashed border-ink bg-paper px-3 py-2 text-[14.5px] text-ink">
          <span className="tl-mono mr-2 text-[10.5px] font-semibold text-ink-2">Ask first</span>
          {s.ask}
        </p>
      </div>
    </Figure>
  )
}

type CardProps = { label: string; text: string; stamp: string; ok: boolean; on: boolean }

function Card({ label, text, stamp, ok, on }: CardProps) {
  return (
    <div className="relative min-h-[96px] border-2 border-ink bg-sheet p-3 pr-20">
      <p className="tl-mono text-[10.5px] font-semibold text-ink-2">{label}</p>
      <p className={`mt-1 text-[15.5px] font-semibold leading-snug text-ink transition-opacity duration-300 ${on ? 'opacity-100' : 'opacity-0'}`}>
        {text}
      </p>
      <span
        className={`tl-stamp absolute right-3 top-3 bg-sheet ${ok ? 'text-stamp-green' : 'text-stamp-red'}`}
        style={{ ...stampStyle(on, ok ? 0.45 : 0.25, ok ? '5deg' : '-5deg'), mixBlendMode: 'normal' }}
      >
        {stamp}
      </span>
    </div>
  )
}
