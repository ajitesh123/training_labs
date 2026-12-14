'use client'

import { useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// six steps from request to vote, and the one that belongs to the rep
// ------------------------------------------------------------------------------
type Actor = 'sponsor' | 'you' | 'hospital'
type PathStep = { actor: Actor; what: string; job: string }

const ACTOR: Record<Actor, { label: string; fill: string }> = {
  sponsor: { label: 'The clinician', fill: 'bg-sky' },
  you: { label: 'You', fill: 'bg-butter' },
  hospital: { label: 'The hospital', fill: 'bg-mint' },
}

const PATH: PathStep[] = [
  {
    actor: 'sponsor',
    what: 'Files a short form: ten questions, the product and your contact details',
    job: 'Ask what problem they will write down. If they cannot say it in one line, neither of you is ready.',
  },
  {
    actor: 'you',
    what: 'Get an email and fill in the long form',
    job: 'Price, catalog numbers, clearance, evidence, what it replaces. Answer the question on the form and leave the brochure out.',
  },
  {
    actor: 'sponsor',
    what: 'Moves it forward or rejects it, and says how it would be used',
    job: 'Have the number of cases a year ready for them, and say plainly which patients it is not for.',
  },
  {
    actor: 'hospital',
    what: 'Checks the form and adds its own figures, such as the financial impact',
    job: 'They will run the math below. Run it first, at their rate and not at yours.',
  },
  {
    actor: 'sponsor',
    what: 'Presents to the committee at a monthly meeting',
    job: 'Ask them to say it to you once, in two minutes, with no slides. Then ask them the hardest question you know of.',
  },
  {
    actor: 'hospital',
    what: 'Votes. The decision is final',
    job: 'Find out which questions were asked. They will come up again at the next hospital.',
  },
]

export function CommitteePath() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const step = useStepper(inView, PATH.length + 1, 480, 'path')
  const [open, setOpen] = useState(1)
  const done = step > PATH.length

  return (
    <Figure
      title="Six steps to a yes at one hospital. Count the ones you are in"
      caption="Tap a step for what a rep can do about it. Those suggestions are ours. Other hospitals use different steps, so ask for the local version."
      source="University of Arkansas for Medical Sciences, Supply Chain, Workflow for New Product Requests, opened December 2026."
    >
      <div ref={ref}>
        <ol className="grid gap-2.5 sm:grid-cols-3 sm:gap-3">
          {PATH.map((p, i) => {
            const a = ACTOR[p.actor]
            const on = open === i
            return (
              <li key={p.what} className="flex">
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-pressed={on}
                  className={`flex w-full cursor-pointer items-start gap-3 border-2 border-ink p-3 text-left transition-[opacity,translate,box-shadow] duration-300 ease-out motion-reduce:transition-none sm:flex-col sm:gap-2 ${
                    a.fill
                  } ${step > i ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'} ${on ? 'shadow-[5px_5px_0_var(--color-ink)]' : ''}`}
                >
                  <span className="flex shrink-0 items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center border-2 border-ink bg-sheet font-mono text-[13px] font-bold text-ink">
                      {i + 1}
                    </span>
                    <span className="tl-mono hidden text-[10.5px] font-bold text-ink sm:inline">{a.label}</span>
                  </span>
                  <span className="text-[13.5px] leading-snug text-ink">
                    <span className="tl-mono mb-0.5 block text-[10.5px] font-bold sm:hidden">{a.label}</span>
                    {p.what}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>

        <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_1.9fr]">
          <div className="flex items-center gap-4 border-2 border-ink bg-sheet p-4">
            <p className="font-mono text-[40px] font-bold leading-none text-ink">
              1<span className="text-[20px] text-ink-2"> of 6</span>
            </p>
            <span className="tl-stamp text-[10.5px] text-stamp-red" style={stampStyle(done, 0.1, '-5deg')}>
              Is yours
            </span>
          </div>
          <div className="min-h-[104px] border-2 border-ink bg-paper p-4">
            <p className="tl-mono text-[10.5px] font-semibold text-ink-2">Step {open + 1}: what you can do</p>
            <p key={open} className="blog-fade-up mt-1 text-[15px] leading-snug text-ink">
              {PATH[open].job}
            </p>
          </div>
        </div>
      </div>
    </Figure>
  )
}
