'use client'

import { useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// before you dial: a checklist that ticks itself, then hands control to the reader
// ------------------------------------------------------------------------------
type Item = { what: string; why: string }

const ITEMS: Item[] = [
  { what: 'Result read and confirmed, chart open', why: 'You will be asked a detail. “Let me check” mid-call sounds like doubt.' },
  { what: 'Who may hear it, checked', why: 'The patient, or a person they named. Not whoever answers.' },
  { what: 'Twenty quiet minutes blocked', why: 'A bad-news call that has to end at 2:15 will end at 2:15.' },
  { what: 'One headline sentence written down', why: 'Plain words, no jargon: the sentence you will say after the pause.' },
  { what: 'The next step ready to offer', why: 'An appointment, a referral, or a time you will call back.' },
  { what: 'Voicemail line decided', why: 'Name, number, “please call me back.” Never the result.' },
]

export function BeforeYouDial() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const auto = useStepper(inView, ITEMS.length, 450, 'prep')
  const [unticked, setUnticked] = useState<Set<number>>(new Set())
  const [touched, setTouched] = useState(false)

  const ticked = (i: number) => auto > i && !unticked.has(i)
  const done = ITEMS.every((_, i) => ticked(i))
  const toggle = (i: number) => {
    setTouched(true)
    setUnticked((prev) => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })
  }

  return (
    <Figure
      title="Before you dial: six things to have in place, so the call is about the patient and not your notes"
      caption="Our checklist, built from the phone-specific steps in the guidance cited in this post. Tap an item to untick it and see the call it would leave you making."
    >
      <div ref={ref}>
        <ul className="grid gap-2 sm:grid-cols-2">
          {ITEMS.map((it, i) => (
            <li key={it.what}>
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-pressed={ticked(i)}
                className={`flex h-full w-full cursor-pointer gap-2.5 border-2 border-ink p-2.5 text-left transition-colors duration-300 ${
                  ticked(i) ? 'bg-mint' : 'bg-paper hover:bg-butter'
                }`}
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 border-ink bg-sheet font-mono text-[12px] font-bold text-ink">
                  {ticked(i) ? '✓' : ''}
                </span>
                <span>
                  <span className="block text-[14px] font-semibold leading-snug text-ink">{it.what}</span>
                  <span className="mt-0.5 block text-[12.5px] leading-snug text-ink-2">{it.why}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex min-h-[3.5rem] flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-ink/40 pt-3">
          <p className="text-[14px] text-ink">
            <strong className="font-mono">{ITEMS.filter((_, i) => ticked(i)).length}</strong> of {ITEMS.length} in place
            {touched && !done ? ': fix the gaps before you pick up the phone.' : '.'}
          </p>
          <span
            key={done ? 'ready' : 'wait'}
            className={`tl-stamp ${done ? 'text-stamp-green' : 'text-stamp-red'}`}
            style={stampStyle(auto >= ITEMS.length, 0.2, '-4deg')}
          >
            {done ? 'Ready to dial' : 'Not yet'}
          </span>
        </div>
      </div>
    </Figure>
  )
}
