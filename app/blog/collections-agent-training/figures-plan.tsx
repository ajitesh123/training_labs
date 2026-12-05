'use client'

import { useState } from 'react'
import { CountUp, Figure, SliderField, useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// four-week practice ladder for a new collections class
// ------------------------------------------------------------------------------
const WEEKS = [
  {
    week: 'Week 1',
    focus: 'Verify and disclose',
    fill: 'bg-sky',
    scenarios: ['Right party answers', 'Roommate answers', 'Consumer asks who you are'],
    pass: 'Disclosure said in full on every call. Nothing about the debt said to a third party.',
  },
  {
    week: 'Week 2',
    focus: 'Ask, pause, listen',
    fill: 'bg-butter',
    scenarios: ['Can pay in full', 'Can pay part today', 'Goes quiet after the ask'],
    pass: 'Asks for the full balance and waits through the silence on 8 of 10 calls.',
  },
  {
    week: 'Week 3',
    focus: 'Hardship and disputes',
    fill: 'bg-mint',
    scenarios: ['Lost a job', 'Medical bills first', '“That isn’t my debt”'],
    pass: 'Every dispute logged with no payment request after it. No statement about consequences that is not on the account.',
  },
  {
    week: 'Week 4',
    focus: 'Mixed calls and stop requests',
    fill: 'bg-peach',
    scenarios: ['“Stop calling me”', 'Angry caller', 'Promise read back'],
    pass: '80% or better on three graded calls, with every compliance item met on all three.',
  },
] as const

const RISE = ['sm:mt-[30px]', 'sm:mt-[20px]', 'sm:mt-[10px]', 'sm:mt-0'] as const
const DAYS_PER_WEEK = 5
const STEP_MS = 900

export function PracticeLadder() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const step = useStepper(inView, WEEKS.length, STEP_MS, 'ladder')
  const [open, setOpen] = useState(0)
  const [perDay, setPerDay] = useState(4)
  const [minutes, setMinutes] = useState(6)
  const calls = perDay * DAYS_PER_WEEK * WEEKS.length
  const w = WEEKS[open]

  return (
    <Figure
      title="Four weeks of practice before live accounts: what each week drills and the mark to clear it"
      caption="Example plan for a new class, written for this post. Pass marks are suggestions to adapt with your compliance and quality teams. The counter assumes five practice days a week."
    >
      <div ref={ref}>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {WEEKS.map((wk, i) => (
            <button
              key={wk.week}
              type="button"
              onClick={() => setOpen(i)}
              aria-pressed={open === i}
              className={`relative flex min-h-[92px] cursor-pointer flex-col justify-between border-2 border-ink p-2.5 text-left transition-all duration-500 motion-reduce:transition-none ${wk.fill} ${RISE[i]} ${
                open === i ? 'shadow-[5px_5px_0_var(--color-ink)]' : ''
              } ${step > i ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-30'}`}
            >
              <span className="tl-mono text-[10px] font-semibold text-ink">{wk.week}</span>
              <span className="text-[13.5px] font-semibold leading-snug text-ink">{wk.focus}</span>
              <span
                className="tl-stamp absolute right-1.5 top-1.5 !px-1.5 !py-1 text-[9px] text-stamp-green"
                style={stampStyle(step > i, 0.4, i % 2 ? '6deg' : '-6deg')}
              >
                Cleared
              </span>
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-3 border-2 border-ink bg-paper p-4 sm:grid-cols-2">
          <div>
            <p className="tl-mono mb-2 text-[10px] text-ink-2">{w.week} scenarios</p>
            <ul className="space-y-1.5">
              {w.scenarios.map((s) => (
                <li key={s} className="flex items-start gap-2 text-[14px] text-ink">
                  <span className="mt-1.5 h-2.5 w-2.5 shrink-0 border-2 border-ink bg-sheet" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="tl-mono mb-2 text-[10px] text-ink-2">Pass mark to move on</p>
            <p className="text-[14px] leading-relaxed text-ink">{w.pass}</p>
          </div>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-[1fr_auto] sm:items-end">
          <div className="space-y-4">
            <SliderField label="Practice calls per agent, per day" value={perDay} min={1} max={10} step={1} onChange={setPerDay} format={(n) => `${n}`} />
            <SliderField label="Minutes per practice call" value={minutes} min={3} max={12} step={1} onChange={setMinutes} format={(n) => `${n} min`} />
          </div>
          <div className="border-2 border-ink bg-sheet p-3 text-right">
            <p className="tl-mono text-[10px] text-ink-2">Scored calls before going live</p>
            <CountUp value={calls} start={inView} className="block font-mono text-3xl font-bold text-ink" />
            <p className="text-[12px] text-ink-2">
              <CountUp value={(calls * minutes) / 60} start={inView} format={(n) => `${n.toFixed(1)} hours`} className="font-semibold text-ink" /> per agent
            </p>
          </div>
        </div>
      </div>
    </Figure>
  )
}
