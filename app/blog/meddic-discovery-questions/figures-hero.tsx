'use client'

import { useState } from 'react'
import { CountUp, useInView } from '@/components/blog/figures'
import { MEDDIC } from './content'
import { useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: one deal sheet filling in over three calls
// ------------------------------------------------------------------------------
type Level = 0 | 1 | 2
type Cell = { level: Level; note: string }

const CALLS = [
  { name: 'Call 1', sub: 'Discovery', questions: 12 },
  { name: 'Call 2', sub: 'With ops', questions: 11 },
  { name: 'Call 3', sub: 'Before proposal', questions: 9 },
]

// Rows follow MEDDIC order: M, E, D, D, I, C.
const SHEET: Cell[][] = [
  [{ level: 2, note: '3.1 jobs a tech a day' }, { level: 2, note: 'Target 3.6 by May' }, { level: 2, note: 'CFO agrees the math' }],
  [{ level: 1, note: '“Finance handles it”' }, { level: 1, note: 'Name: Dana, CFO' }, { level: 2, note: 'Met Dana, Jan 14' }],
  [{ level: 1, note: '“Price, ease of use”' }, { level: 2, note: 'Written list, 2 deal-breakers' }, { level: 2, note: 'Trial plan agreed' }],
  [{ level: 0, note: 'Not asked yet' }, { level: 2, note: 'Sign-off by Mar 15' }, { level: 2, note: 'Every step dated' }],
  [{ level: 2, note: '41 callbacks in a week' }, { level: 2, note: '$18,000 of overtime' }, { level: 2, note: 'Owner confirms it' }],
  [{ level: 1, note: '“Priya likes it”' }, { level: 2, note: 'Priya booked the CFO' }, { level: 2, note: 'Forwarded our summary' }],
]

const BADGE: Record<Level, { label: string; cls: string; fill: string }> = {
  0: { label: 'Unknown', cls: 'text-ink-2', fill: 'bg-paper' },
  1: { label: 'Claim', cls: 'text-stamp-red', fill: 'bg-sheet' },
  2: { label: 'Fact', cls: 'text-stamp-green', fill: 'bg-mint' },
}

const facts = (col: number) => SHEET.filter((row) => row[col].level === 2).length

export function DealSheetHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const [run, setRun] = useState(0)
  const step = useStepper(inView, CALLS.length + 1, 1500, `run-${run}`)

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ One deal, six letters, three calls: claims turn into facts ]</p>
        <button type="button" onClick={() => setRun((r) => r + 1)} className="tl-btn tl-btn-sm">
          Replay
        </button>
      </div>

      <div className="mt-4 grid grid-cols-[30px_repeat(3,minmax(0,1fr))] gap-1 sm:grid-cols-[132px_repeat(3,minmax(0,1fr))] sm:gap-1.5">
        <span />
        {CALLS.map((c, i) => (
          <div
            key={c.name}
            className={`border-2 border-ink px-1.5 py-1 text-center transition-colors duration-300 ${step >= i + 1 ? 'bg-sky' : 'bg-paper'}`}
          >
            <p className="tl-mono text-[10px] font-bold text-ink sm:text-[11px]">{c.name}</p>
            <p className="hidden text-[10.5px] text-ink-2 sm:block">{c.sub}</p>
          </div>
        ))}

        {MEDDIC.map((l, r) => (
          <div key={l.key} className="contents">
            <div className="flex items-center gap-2 border-2 border-ink bg-butter px-1.5 py-1">
              <span className="font-mono text-[16px] font-bold text-ink">{l.letter}</span>
              <span className="hidden text-[11px] leading-tight text-ink sm:inline">{l.name}</span>
            </div>
            {SHEET[r].map((cell, c) => {
              const on = step >= c + 1
              const b = BADGE[cell.level]
              return (
                <div
                  key={`${run}-${l.key}-${c}`}
                  className={`flex min-h-[52px] flex-col justify-between border-2 border-ink p-1.5 transition-colors duration-300 ${
                    on ? b.fill : 'bg-paper'
                  } ${cell.level === 1 && on ? 'border-dashed' : ''}`}
                >
                  {on && (
                    <>
                      <p className="blog-fade-up text-[10px] leading-tight text-ink sm:text-[11.5px]" style={{ animationDelay: `${r * 110}ms` }}>
                        {cell.note}
                      </p>
                      <span
                        className={`blog-fade-up mt-1 self-start border-2 border-current px-1 font-mono text-[8.5px] font-bold uppercase tracking-wider sm:text-[9.5px] ${b.cls} ${
                          cell.level === 2 ? '-rotate-3' : 'rotate-2'
                        }`}
                        style={{ animationDelay: `${r * 110 + 260}ms` }}
                      >
                        {b.label}
                      </span>
                    </>
                  )}
                </div>
              )
            })}
          </div>
        ))}

        <p className="tl-mono flex items-center text-[9px] font-bold text-ink-2 sm:text-[10.5px]">Qs</p>
        {CALLS.map((c, i) => (
          <div key={c.name} className="border-2 border-ink bg-sheet px-1 py-1 text-center font-mono text-[10.5px] leading-tight text-ink sm:text-[12px]">
            <p>
              <CountUp value={c.questions} start={step >= i + 1} className="font-bold" /> asked
            </p>
            <p>
              <CountUp value={facts(i)} start={step >= i + 1} className="font-bold" />/6 facts
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p
          className={`border-2 border-ink bg-mint px-3 py-1.5 font-mono text-[12px] font-bold uppercase text-ink shadow-[4px_4px_0_var(--color-ink)] transition-all duration-500 ${
            step > CALLS.length ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
          }`}
        >
          6 of 6 at the pass mark · 32 questions over three calls
        </p>
        <p className="text-[11px] leading-snug text-ink-2">A made-up deal: field-service software for a 60-tech HVAC company.</p>
      </div>
    </div>
  )
}
