'use client'

import { useState } from 'react'
import { CountUp, Figure, useInView } from '@/components/blog/figures'
import { printStyle, useReplay, useStepper } from './fx'

// ------------------------------------------------------------------------------
// six vague words: each question turns "maybe" candidates into yes or no
// ------------------------------------------------------------------------------
type Word = { said: string; ask: string; note: string; yes: number }

// A made-up customer success job at a software company.
const WORDS: Word[] = [
  {
    said: 'A rockstar',
    ask: '“Think of the best person you’ve had in this job. What did they do in year one that others didn’t?”',
    note: 'Took over 20 accounts and kept 19 of them at renewal',
    yes: 2,
  },
  {
    said: '5+ years',
    ask: '“What does someone in year five get right that a year-two person gets wrong?”',
    note: 'Has run a renewal alone. The number of years does not matter',
    yes: 3,
  },
  {
    said: 'Culture fit',
    ask: '“Tell me about someone who didn’t work out here. What did they do, or not do?”',
    note: 'Waited to be told. Must raise a problem before the client does',
    yes: 1,
  },
  {
    said: 'ASAP',
    ask: '“What breaks if this seat is still empty on March 1? Can we hold four interview slots now?”',
    note: 'Tuesdays and Thursdays held. Decision within 48 hours of the last interview',
    yes: 1,
  },
  {
    said: 'Competitive pay',
    ask: '“What’s the range, where do you expect to land, and who signs off the top of it?”',
    note: '$78,000 to $92,000, in the ad. The VP signs above $88,000',
    yes: 2,
  },
  {
    said: 'Must know our software',
    ask: '“If they were perfect on everything else, would you turn them down for this one?”',
    note: 'No. Nice to have, with a two-week course',
    yes: 3,
  },
]
const PER = 8
const TOTAL = WORDS.length * PER

export function VagueBrief() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const [manual, setManual] = useState<number[] | null>(null)
  const [picked, setPicked] = useState<number | null>(null)
  const auto = useStepper(inView && manual === null, WORDS.length, 1900, 'brief')
  const cleared = manual ?? WORDS.map((_, i) => i).filter((i) => i < auto)
  const active = picked ?? Math.max(Math.min(auto, WORDS.length) - 1, 0)
  const live = useReplay(inView && cleared.length > 0, `${active}-${cleared.includes(active)}`)
  const w = WORDS[active]
  const blank = cleared.length === 0

  const yes = cleared.reduce((s, i) => s + WORDS[i].yes, 0)
  const maybe = TOTAL - cleared.length * PER

  const ask = (i: number) => {
    setManual(cleared.includes(i) ? cleared : [...cleared, i])
    setPicked(i)
  }
  const reset = () => {
    setManual([])
    setPicked(null)
  }

  return (
    <Figure
      title="Six vague words in one job brief. Ask about each and watch the maybes disappear"
      caption="A made-up job and a made-up search of 48 people, to show the idea. Two of the six answers widen the search, because the manager turns out not to need what the ad asked for."
    >
      <div ref={ref}>
        <div role="group" aria-label="Vague words in the brief" className="mb-5 flex flex-wrap gap-2">
          {WORDS.map((x, i) => {
            const done = cleared.includes(i)
            return (
              <button
                key={x.said}
                type="button"
                onClick={() => ask(i)}
                aria-pressed={active === i && done}
                className={`cursor-pointer border-2 border-ink px-2.5 py-1.5 text-[13px] font-semibold text-ink transition-[background-color,box-shadow,transform] duration-200 motion-reduce:transition-none ${
                  done ? 'bg-mint' : 'border-dashed bg-peach'
                } ${active === i && done ? '-translate-y-0.5 shadow-[3px_3px_0_var(--color-ink)]' : ''}`}
              >
                “{x.said}”
              </button>
            )
          })}
        </div>

        <div className="grid gap-4 sm:grid-cols-[1.15fr_1fr]">
          <div className="flex min-h-[212px] flex-col gap-3">
            <div className="border-2 border-ink bg-sheet p-3.5 sm:min-h-[122px]">
              <p className="tl-mono mb-1.5 text-[10px] font-semibold text-ink-2">The recruiter asks</p>
              {blank ? (
                <p className="text-[15.5px] leading-snug text-ink-2">Nothing yet. Pick a vague word above.</p>
              ) : (
                <p className="text-[15.5px] font-semibold leading-snug text-ink motion-reduce:![clip-path:none]" style={printStyle(live, 0.05)}>
                  {w.ask}
                </p>
              )}
            </div>
            <div className="border-2 border-ink bg-butter p-3.5 sm:min-h-[104px]">
              <p className="tl-mono mb-1.5 text-[10px] font-semibold text-ink-2">Written on the brief</p>
              <p className="text-[14.5px] leading-snug text-ink motion-reduce:![clip-path:none]" style={printStyle(live, 0.6)}>
                {blank ? '' : w.note}
              </p>
            </div>
            <button
              type="button"
              onClick={reset}
              className="tl-mono cursor-pointer self-start border-2 border-ink bg-sheet px-3 py-1.5 text-[11px] font-semibold text-ink hover:bg-butter sm:mt-auto"
            >
              Start again with the vague brief
            </button>
          </div>

          <div className="border-2 border-ink bg-paper p-3.5">
            <div aria-hidden className="grid grid-cols-8 gap-1.5">
              {Array.from({ length: TOTAL }, (_, t) => {
                // Spread each word's eight people across the grid instead of one block.
                const word = t % WORDS.length
                const rank = Math.floor(t / WORDS.length)
                const known = cleared.includes(word)
                const good = known && rank < WORDS[word].yes
                return (
                  <span
                    key={t}
                    className={`flex aspect-square items-center justify-center border-2 font-mono text-[12px] font-bold transition-colors duration-500 motion-reduce:transition-none ${
                      known ? (good ? 'border-ink bg-mint text-stamp-green' : 'border-ink/25 bg-sheet text-ink/30') : 'border-ink bg-peach text-ink'
                    }`}
                  >
                    {known ? (good ? '✓' : '×') : '?'}
                  </span>
                )
              })}
            </div>
            <dl className="mt-3.5 grid grid-cols-3 gap-2 text-center">
              <Tally label="Maybe" value={maybe} on={inView} />
              <Tally label="Call them" value={yes} on={inView} />
              <Tally label="Skip" value={TOTAL - maybe - yes} on={inView} />
            </dl>
          </div>
        </div>
      </div>
    </Figure>
  )
}

function Tally({ label, value, on }: { label: string; value: number; on: boolean }) {
  return (
    <div className="border-2 border-ink bg-sheet py-1.5">
      <dt className="tl-mono text-[9.5px] font-semibold text-ink-2">{label}</dt>
      <dd>
        <CountUp value={value} start={on} durationMs={500} className="font-mono text-xl font-bold text-ink" />
      </dd>
    </div>
  )
}
