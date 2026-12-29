'use client'

import { useState } from 'react'
import { useInView } from '@/components/blog/figures'
import { hlStyle, printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: one homeowner, four moments, and the line each one must carry
// ------------------------------------------------------------------------------
type Moment = { tag: string; time: string; line: string; must: string; stamp: string; rot: string }

const MOMENTS: Moment[] = [
  {
    tag: 'Door',
    time: '45 s',
    line: '“I’m Sam with BrightRoof Solar, a private company, not the utility. Do you own the home?”',
    must: 'Private company, not the utility',
    stamp: 'Bill + time booked',
    rot: '-5deg',
  },
  {
    tag: 'Phone',
    time: '3 min',
    line: '“This is a sales call from BrightRoof Solar about the home solar quote you asked for on Tuesday.”',
    must: 'Seller, purpose, product',
    stamp: 'Disclosed',
    rot: '4deg',
  },
  {
    tag: 'Table',
    time: '75 min',
    line: '“A 10 kW system averages $25,800 before incentives. There is no federal credit to take off it.”',
    must: 'The price with no credit in it',
    stamp: 'Number repeated back',
    rot: '-3deg',
  },
  {
    tag: 'Follow-up',
    time: 'Day 2',
    line: '“You can still cancel until midnight Thursday. Did a question come up overnight?”',
    must: 'The cancel deadline, again',
    stamp: 'No pressure',
    rot: '5deg',
  },
]

const STEP_MS = 1100
const LAST = MOMENTS.length + 1

export function FourMomentsHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const [run, setRun] = useState(0)
  const step = useStepper(inView, LAST, STEP_MS, `run-${run}`)

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ One homeowner, four moments, one must-say line each ]</p>
        <button type="button" onClick={() => setRun((r) => r + 1)} className="tl-btn tl-btn-sm">
          Replay
        </button>
      </div>

      <div className="mt-4 grid grid-cols-4 border-2 border-ink bg-paper">
        {MOMENTS.map((m, i) => (
          <div key={m.tag} className={`relative h-7 ${i > 0 ? 'border-l-2 border-ink' : ''}`}>
            <div
              className="absolute inset-y-0 left-0 bg-sky transition-[width] duration-700 ease-out motion-reduce:transition-none"
              style={{ width: step >= i + 1 ? '100%' : '0%' }}
            />
            <p className="tl-mono relative flex h-full items-center justify-center text-[9.5px] font-bold text-ink sm:text-[11px]">
              {m.tag}
              <span className="hidden sm:inline">&nbsp;· {m.time}</span>
            </p>
          </div>
        ))}
      </div>

      <ol className="mt-4 grid gap-3 sm:grid-cols-2">
        {MOMENTS.map((m, i) => {
          const on = step >= i + 1
          const active = step === i + 1
          return (
            <li
              key={`${run}-${m.tag}`}
              className={`flex flex-col border-2 border-ink p-3 transition-[background-color,box-shadow] duration-300 ${
                on ? 'bg-sheet' : 'bg-paper'
              } ${active ? 'shadow-[5px_5px_0_var(--color-ink)]' : ''}`}
            >
              <p className="tl-mono text-[10.5px] font-bold text-ink-2">
                {String(i + 1).padStart(2, '0')} {m.tag}
              </p>
              <p className="tl-line mt-1.5 text-[14px] font-semibold leading-snug text-ink" style={printStyle(on, 0)}>
                {m.line}
              </p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
                <p className="text-[11.5px] leading-snug text-ink-2">
                  Must say:{' '}
                  <span className="tl-mark font-semibold text-ink" style={hlStyle(on, 0.7)}>
                    {m.must}
                  </span>
                </p>
                <span className="tl-stamp text-stamp-green" style={stampStyle(on, 0.95, m.rot)}>
                  {m.stamp}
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
          4 of 4 must-say lines said
        </p>
        <p className="text-[11px] leading-snug text-ink-2">Example script. The company and the rep are made up.</p>
      </div>
    </div>
  )
}
