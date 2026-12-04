'use client'

import { useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { stampStyle } from './fx'

// ------------------------------------------------------------------------------
// speaking up: the reader climbs C, U, S while the physician brushes it off
// ------------------------------------------------------------------------------
type Rung = { key: string; name: string; line: string; reply: string; fill: string; height: string }

const RUNGS: Rung[] = [
  {
    key: '?',
    name: 'Ask',
    line: 'Dr. Shah, can I check the amoxicillin order for Ms. Lee?',
    reply: 'It’s fine. Go ahead.',
    fill: 'bg-paper',
    height: 'h-10',
  },
  {
    key: 'C',
    name: 'Concerned',
    line: 'I’m concerned. Her chart lists a penicillin allergy.',
    reply: 'I think she’s had it before.',
    fill: 'bg-butter',
    height: 'h-16',
  },
  {
    key: 'U',
    name: 'Uncomfortable',
    line: 'I’m uncomfortable giving it. Last time, her throat swelled.',
    reply: 'We’re behind. Please just give it.',
    fill: 'bg-peach',
    height: 'h-24',
  },
  {
    key: 'S',
    name: 'Safety',
    line: 'This is a safety issue. I’m holding the dose until we look at the chart together.',
    reply: 'Okay, stop. Pull up the chart.',
    fill: 'bg-sky',
    height: 'h-32',
  },
]

const LAST = RUNGS.length - 1

export function CusStairs() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [at, setAt] = useState(0)
  const rung = RUNGS[at]
  const done = at === LAST

  return (
    <Figure
      title="Dismissed? Say the next line"
      caption="Example conversation written for this post, not clinical guidance. In real life the answer may still be no after the third line. Then AHRQ’s two-challenge rule says to take it to your supervisor and up the chain of command."
      source="AHRQ TeamSTEPPS 3.0, CUS and Two-Challenge Rule."
    >
      <div ref={ref}>
        <div className="mb-6 grid grid-cols-4 items-end gap-1.5 sm:gap-2">
          {RUNGS.map((r, i) => {
            const on = inView && i <= at
            return (
              <button
                key={r.key}
                type="button"
                onClick={() => setAt(i)}
                aria-label={`Show the ${r.name} line`}
                aria-pressed={i === at}
                className="flex cursor-pointer flex-col justify-end text-left"
              >
                <span
                  className={`flex w-full items-start justify-center border-2 border-ink pt-1.5 font-mono text-lg font-bold text-ink transition-all duration-500 motion-reduce:transition-none ${
                    on ? `${r.fill} ${r.height}` : 'h-9 border-dashed bg-sheet text-ink-2'
                  } ${i === at && i > 0 ? 'shadow-[4px_4px_0_var(--color-ink)]' : ''}`}
                >
                  {r.key}
                </span>
                <span className="tl-mono mt-1.5 text-center text-[8.5px] font-semibold text-ink sm:text-[10.5px]">{r.name}</span>
              </button>
            )
          })}
        </div>

        <div className="min-h-[178px] border-2 border-ink bg-paper p-4 sm:min-h-[150px]">
          <div key={rung.key} className="blog-fade-up">
            <p className="tl-mono mb-1 text-[9.5px] text-ink-2">Nurse</p>
            <p className="text-[16px] font-semibold leading-snug text-ink">{rung.line}</p>
            <p className="tl-mono mb-1 mt-4 text-[9.5px] text-ink-2">Physician</p>
            <p className="text-[15px] leading-snug text-ink">{rung.reply}</p>
          </div>
        </div>

        <div className="mt-5 flex min-h-[48px] flex-wrap items-center justify-between gap-4">
          <button type="button" onClick={() => setAt(done ? 0 : at + 1)} className="tl-btn cursor-pointer bg-butter">
            {done ? 'Start again' : 'Say the next line'}
          </button>
          <span
            key={at}
            className={`tl-stamp text-[11px] ${done ? 'text-stamp-green' : 'text-stamp-red'}`}
            style={stampStyle(inView, 0.35, done ? '-5deg' : '4deg')}
          >
            {done ? 'Order stopped' : 'Brushed off'}
          </span>
        </div>
      </div>
    </Figure>
  )
}
