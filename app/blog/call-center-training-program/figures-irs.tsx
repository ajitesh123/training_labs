'use client'

import { useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { useStepper } from './fx'

// ------------------------------------------------------------------------------
// the IRS phone lines, 1998 to 2001: topics per person, and answers that were right
// ------------------------------------------------------------------------------
type Year = { year: string; cards: number; what: string; share: number; test: 'old' | 'new' }

const YEARS: Year[] = [
  { year: '1998', cards: 2, what: 'Most people on the phones cover one or two topics.', share: 87.9, test: 'old' },
  { year: '1999', cards: 5, what: 'New call routing. People now get five or more tax topics, often without the training.', share: 81.7, test: 'old' },
  { year: '2000', cards: 4, what: 'The topics are split into smaller groups. A stricter test starts, so this bar cannot be compared with the first two.', share: 59, test: 'new' },
  { year: '2001', cards: 1, what: 'Courses are rewritten so that each one covers a single topic, taught just before it is needed.', share: 69, test: 'new' },
]
const CARD_FILLS = ['bg-butter', 'bg-sky', 'bg-mint', 'bg-peach', 'bg-sky-soft']

export function IrsFourYears() {
  const { ref, inView } = useInView<HTMLDivElement>(0.35)
  const auto = useStepper(inView, YEARS.length, 1900, 'irs')
  const [picked, setPicked] = useState<number | null>(null)
  const reached = picked === null ? auto : YEARS.length
  const at = picked ?? Math.max(auto - 1, 0)
  const now = YEARS[at]

  return (
    <Figure
      title="Account calls the IRS handled correctly, by year"
      caption="The first two bars come from a weekly IRS report. The last two are spring filing seasons, scored on real calls with a stricter test. The stack of cards is a sketch of the workload, not a count."
      source="GAO reports GAO-01-144, GAO-01-189 and GAO-02-212, published in 2001."
    >
      <div ref={ref} className="grid gap-4 sm:grid-cols-[1fr_1.35fr]">
        <div className="border-2 border-ink bg-paper p-3.5">
          <div className="flex justify-between sm:block">
            <p className="font-mono text-[26px] font-bold leading-none text-ink">{now.year}</p>
            <div className="relative h-[104px] w-[164px] sm:mt-3 sm:w-auto" aria-hidden>
              {CARD_FILLS.map((fill, i) => (
                <span
                  key={fill}
                  className={`absolute h-[58px] w-[92px] border-2 border-ink transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.3,1.4,0.5,1)] motion-reduce:transition-none ${fill}`}
                  style={{
                    left: i * 17,
                    top: i * 10,
                    opacity: i < now.cards ? 1 : 0,
                    transform: i < now.cards ? `rotate(${(i % 2 ? 1 : -1) * (now.cards > 2 ? 5 : 2)}deg)` : 'translateY(-26px)',
                  }}
                >
                  <span className="ml-2 mt-2 block h-1.5 w-12 bg-ink" />
                  <span className="ml-2 mt-1.5 block h-1 w-16 bg-ink/40" />
                </span>
              ))}
            </div>
          </div>
          <p key={now.year} className="blog-fade-up mt-2 min-h-[110px] text-[15.5px] leading-snug text-ink sm:min-h-[150px]">
            {now.what}
          </p>
        </div>
        <div className="flex items-end gap-2 border-2 border-ink bg-sheet px-3 pb-2.5 pt-3 sm:gap-3">
          {YEARS.map((y, i) => (
            <button
              key={y.year}
              type="button"
              aria-pressed={at === i}
              onClick={() => setPicked(i)}
              className={`flex-1 cursor-pointer ${i === 2 ? 'ml-2 border-l-2 border-dashed border-ink pl-3 sm:ml-3 sm:pl-5' : ''}`}
            >
              <span className={`block text-center font-mono text-[15px] font-bold text-ink transition-opacity duration-500 sm:text-[17px] ${reached > i ? 'opacity-100' : 'opacity-0'}`}>
                {y.share}%
              </span>
              <span className="mt-1 flex h-[190px] items-end border-2 border-ink bg-paper sm:h-[228px]">
                <span
                  className={`block w-full border-t-2 border-ink transition-[height,background-color] duration-700 ease-out motion-reduce:transition-none ${
                    at === i ? 'bg-butter' : y.test === 'old' ? 'bg-sky' : 'bg-mint'
                  }`}
                  style={{ height: reached > i ? `${y.share}%` : '0%' }}
                />
              </span>
              <span className={`mt-1.5 block text-center font-mono text-[14px] font-bold ${at === i ? 'bg-ink text-sheet' : 'text-ink'}`}>{y.year}</span>
              <span className="mt-0.5 block text-center text-[12px] leading-tight text-ink-2">{y.test === 'old' ? 'Old test' : 'New test'}</span>
            </button>
          ))}
        </div>
      </div>
    </Figure>
  )
}
