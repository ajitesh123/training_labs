'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// an in-house certification: three gates, one rep moving through them
// ------------------------------------------------------------------------------
type Run = 'first' | 'retake'
// Where the rep stands: before gate n (n), in practice (-1), or certified (3).
type Frame = { at: number; passed: number; note: string }

const GATES = [
  { name: 'Know it', test: 'Ten questions on product, pricing and the rules', pass: '9 of 10', fill: 'bg-sky' },
  { name: 'Show it', test: 'A scored role play with a buyer who pushes back', pass: 'All 5 must-do moves', fill: 'bg-butter' },
  { name: 'Do it', test: 'One real call, heard by a manager', pass: 'Same 5 moves', fill: 'bg-mint' },
]

const FRAMES: Record<Run, Frame[]> = {
  first: [
    { at: 0, passed: 0, note: 'Starts with the quiz.' },
    { at: 1, passed: 1, note: 'Quiz passed, 9 of 10. Into the role play.' },
    { at: 2, passed: 2, note: 'Five of five moves. Now a real call.' },
    { at: 3, passed: 3, note: 'Certified for this call type.' },
  ],
  retake: [
    { at: 0, passed: 0, note: 'Starts with the quiz.' },
    { at: 1, passed: 1, note: 'Quiz passed. Into the role play.' },
    { at: -1, passed: 1, note: 'Discounted before asking why. Back to practice, on that move only.' },
    { at: 1, passed: 1, note: 'Five practice runs later, same buyer, new reason for the pushback.' },
    { at: 2, passed: 2, note: 'Five of five. Now a real call.' },
    { at: 3, passed: 3, note: 'Certified, two weeks later and better at pricing calls.' },
  ],
}

const leftOf = (at: number): string => `${(Math.max(at, 0) * 100) / 4 + 12.5}%`

export function InHouseGates() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [run, setRun] = useState<Run>('retake')
  const frames = FRAMES[run]
  const step = useStepper(inView, frames.length - 1, 1500, run)
  const frame = frames[Math.min(step, frames.length - 1)]
  const practicing = frame.at === -1
  const done = frame.passed === GATES.length

  return (
    <Figure
      title="Certify your own reps: three gates, one call type"
      caption="Example program written for this post. Gate two is the one most programs leave out. A failed role play sends the rep back to practice one move, not back to the start."
    >
      <div ref={ref}>
        <div className="mb-6">
          <Segmented<Run>
            label="Rep's path"
            value={run}
            onChange={setRun}
            options={[
              { value: 'retake', label: 'Fails gate two' },
              { value: 'first', label: 'Passes first time' },
            ]}
          />
        </div>

        <div className="relative h-[88px] border-b-2 border-ink">
          {GATES.map((g, i) => (
            <span
              key={g.name}
              className="absolute bottom-0 h-[52px] w-2 border-2 border-b-0 border-ink bg-sheet"
              style={{ left: `calc(${(i + 1) * 25}% - 4px)` }}
            >
              <span
                className={`absolute -left-[2px] h-2.5 w-9 origin-left border-2 border-ink transition-all duration-500 motion-reduce:transition-none sm:w-12 ${
                  frame.passed > i ? '-top-1 -rotate-[55deg] bg-mint' : 'top-2 rotate-0 bg-peach'
                }`}
              />
            </span>
          ))}
          <span
            className={`tl-mono absolute flex h-8 w-11 -translate-x-1/2 items-center justify-center border-2 border-ink text-[10px] font-bold transition-all duration-700 ease-in-out motion-reduce:transition-none ${
              practicing ? 'bottom-[40px] bg-peach text-ink' : 'bottom-0 bg-ink text-sheet'
            }`}
            style={{ left: practicing ? leftOf(1) : leftOf(frame.at) }}
          >
            {practicing ? 'Again' : 'Rep'}
          </span>
        </div>

        <div className="relative mb-2 h-5" aria-hidden>
          {GATES.map((g, i) => (
            <span
              key={g.name}
              className="tl-mono absolute top-1 -translate-x-1/2 text-[10px] font-semibold text-ink-2"
              style={{ left: `${(i + 1) * 25}%` }}
            >
              {i + 1}
            </span>
          ))}
        </div>

        <div className="mb-5 flex min-h-[64px] items-center justify-between gap-4 sm:min-h-[44px]">
          <p key={`${run}-${step}`} className="blog-fade-up text-[14.5px] leading-snug text-ink">
            {frame.note}
          </p>
          {done && (
            <span className="tl-stamp shrink-0 text-[11px] text-stamp-green" style={stampStyle(done, 0.5, '-5deg')}>
              Certified
            </span>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {GATES.map((g, i) => (
            <div
              key={g.name}
              className={`border-2 border-ink p-3 transition-colors duration-500 ${frame.passed > i ? g.fill : 'bg-paper'}`}
            >
              <p className="tl-mono mb-1.5 text-[11px] font-semibold text-ink">
                {i + 1} · {g.name}
              </p>
              <p className="text-[13.5px] leading-snug text-ink">{g.test}</p>
              <p className="tl-mono mt-2 text-[10px] font-semibold text-ink">Pass: {g.pass}</p>
            </div>
          ))}
        </div>
      </div>
    </Figure>
  )
}
