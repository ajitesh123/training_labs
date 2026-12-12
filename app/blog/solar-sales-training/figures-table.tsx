'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// kitchen table replay: the same three questions, two reps, one trust gauge
// ------------------------------------------------------------------------------
type Rep = 'before' | 'after'
type Turn = { who: 'home' | 'rep'; text: string; trust: number; tag?: string; ok?: boolean }

const START = 50
const QUESTIONS = {
  credit: '“My brother got 30% back on his taxes. Do we get that too?”',
  bill: '“So what would our electric bill be?”',
  partner: '“My partner’s not home. Can we think about it?”',
}

const TALKS: Record<Rep, { turns: Turn[]; outcome: string; note: string; ok: boolean }> = {
  before: {
    turns: [
      { who: 'home', text: QUESTIONS.credit, trust: 50 },
      { who: 'rep', text: '“Absolutely. That takes about nine grand off.”', trust: 62, tag: 'Expired credit', ok: false },
      { who: 'home', text: QUESTIONS.bill, trust: 62 },
      { who: 'rep', text: '“Zero. You’ll never pay a power bill again.”', trust: 70, tag: 'Not true', ok: false },
      { who: 'home', text: QUESTIONS.partner, trust: 56 },
      { who: 'rep', text: '“You can, but this price is only good tonight.”', trust: 34, tag: 'Pressure', ok: false },
      { who: 'home', text: '“…Okay. Where do I sign?”', trust: 24 },
    ],
    outcome: 'Cancelled on day two',
    note: 'The partner read the contract, looked up the credit and posted the form. A signature is not a sale until the cancellation window closes.',
    ok: false,
  },
  after: {
    turns: [
      { who: 'home', text: QUESTIONS.credit, trust: 50 },
      { who: 'rep', text: '“He did. It ended for systems installed after December 2025, so I’ve left it out of every number.”', trust: 58, tag: 'Straight', ok: true },
      { who: 'home', text: QUESTIONS.bill, trust: 60 },
      { who: 'rep', text: '“About $25 stays with the utility. With the $150 payment that’s $175, so $10 more than now. If your rate rises 3% a year, solar is cheaper from year four.”', trust: 72, tag: 'Real number', ok: true },
      { who: 'home', text: QUESTIONS.partner, trust: 74 },
      { who: 'rep', text: '“Please do. Read this together. And if you sign, you still have three business days to cancel. When are you both home?”', trust: 86, tag: 'No rush', ok: true },
      { who: 'home', text: '“Thursday, after six.”', trust: 90 },
    ],
    outcome: 'Second visit booked',
    note: 'Slower by two days, and both decision makers hear the same numbers from the same person.',
    ok: true,
  },
}

export function KitchenTable() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const [rep, setRep] = useState<Rep>('before')
  const talk = TALKS[rep]
  const step = useStepper(inView, talk.turns.length + 1, 1150, rep)
  const trust = step === 0 ? START : talk.turns[Math.min(step, talk.turns.length) - 1].trust
  const done = step > talk.turns.length

  return (
    <Figure
      title="The same three questions at the same kitchen table: watch the trust gauge"
      caption="An example conversation written for this guide, using the $165 bill and $150 payment from the calculator above. The trust numbers illustrate direction, they are not measured."
    >
      <div ref={ref}>
        <div className="mb-4">
          <Segmented<Rep>
            label="Which rep"
            value={rep}
            onChange={setRep}
            options={[
              { value: 'before', label: 'Untrained rep' },
              { value: 'after', label: 'After practice' },
            ]}
          />
        </div>

        <div className="mb-4 border-2 border-ink bg-paper p-3">
          <div className="mb-1.5 flex items-baseline justify-between">
            <p className="tl-mono text-[10.5px] font-semibold text-ink">Homeowner’s trust</p>
            <p className="font-mono text-sm font-bold text-ink">{trust}</p>
          </div>
          <div className="relative h-5 border-2 border-ink bg-sheet">
            <div
              className={`h-full border-r-2 border-ink transition-[width,background-color] duration-700 ease-out motion-reduce:transition-none ${
                trust < 45 ? 'bg-peach' : trust < 72 ? 'bg-butter' : 'bg-mint'
              }`}
              style={{ width: `${trust}%` }}
            />
            <span aria-hidden className="absolute -top-1 bottom-[-4px] left-1/2 w-0.5 bg-ink/40" />
          </div>
        </div>

        <ol className="space-y-2.5">
          {talk.turns.map((t, i) => {
            const on = step > i
            const mine = t.who === 'rep'
            return (
              <li key={`${rep}-${i}`} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[88%] border-2 border-ink p-2.5 transition-all duration-500 ease-out motion-reduce:transition-none sm:max-w-[76%] sm:p-3 ${
                    mine ? (t.ok ? 'bg-mint' : 'bg-peach') : 'bg-paper'
                  } ${on ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}
                >
                  <div className={`flex items-center justify-between gap-3 ${t.tag ? 'mb-3' : 'mb-1'}`}>
                    <p className="tl-mono text-[10px] font-semibold text-ink-2">{mine ? 'Rep' : 'Homeowner'}</p>
                    {t.tag && (
                      <span
                        className={`tl-stamp text-[8.5px] sm:text-[9.5px] ${t.ok ? 'text-stamp-green' : 'text-stamp-red'}`}
                        style={stampStyle(on, 0.45, i % 4 === 1 ? '-4deg' : '3deg')}
                      >
                        {t.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-[14px] leading-snug text-ink">{t.text}</p>
                </div>
              </li>
            )
          })}
        </ol>

        <div
          className={`mt-4 flex flex-col gap-3 border-2 border-ink bg-sheet p-3.5 transition-opacity duration-500 sm:flex-row sm:items-center ${
            done ? 'opacity-100 shadow-[5px_5px_0_var(--color-ink)]' : 'opacity-0'
          }`}
        >
          <span
            key={`${rep}-${done}`}
            className={`tl-stamp shrink-0 self-start sm:self-center ${talk.ok ? 'text-stamp-green' : 'text-stamp-red'}`}
            style={stampStyle(done, 0.15, '-4deg')}
          >
            {talk.outcome}
          </span>
          <p className="text-sm leading-snug text-ink-2">{talk.note}</p>
        </div>
      </div>
    </Figure>
  )
}
