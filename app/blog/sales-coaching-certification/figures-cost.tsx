'use client'

import { useState } from 'react'
import { CountUp, Figure, SliderField, useInView } from '@/components/blog/figures'
import { OBSERVER_WAGE } from './content'

// ------------------------------------------------------------------------------
// certify your own managers: the observer's hours, next to course fees for the same people
// ------------------------------------------------------------------------------
type Inputs = { managers: number; sessions: number; minutes: number; wage: number }

const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`
const gbp = (n: number) => `£${Math.round(n).toLocaleString('en-GB')}`
const hrs = (n: number) => `${n.toFixed(1)} h`

// Published per-person prices, December 18, 2026. RAIN is two months at $199.
const COURSES = [
  { label: 'RAIN Sales Coaching, two months', each: 398, fmt: usd },
  { label: 'GLI Certified Sales Coach, live', each: 599, fmt: usd },
  { label: 'Institute of Sales Coaching, Level 1', each: 2250, fmt: gbp },
]

export function InHouseCost() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [i, setI] = useState<Inputs>({ managers: 8, sessions: 3, minutes: 45, wage: OBSERVER_WAGE })
  const set = (k: keyof Inputs) => (v: number) => setI((prev) => ({ ...prev, [k]: v }))
  const hours = (i.managers * i.sessions * i.minutes) / 60
  const cost = hours * i.wage

  return (
    <Figure
      title="Certify your own managers: what the watching costs"
      caption="Example inputs: eight managers, each watched coaching a real rep three times, 45 minutes including the debrief. The default wage is the BLS median for sales managers (May 2025); a director or VP doing the watching costs more. The managers’ own time is not counted, because they are coaching a rep they would coach anyway."
      source="BLS Occupational Outlook Handbook, Sales Managers; program pages read December 18, 2026."
    >
      <div ref={ref} className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4">
          <SliderField label="Managers to certify" value={i.managers} min={1} max={40} step={1} onChange={set('managers')} format={(n) => `${n}`} />
          <SliderField label="Watched sessions per manager" value={i.sessions} min={1} max={6} step={1} onChange={set('sessions')} format={(n) => `${n}`} />
          <SliderField label="Minutes per session, with debrief" value={i.minutes} min={20} max={90} step={5} onChange={set('minutes')} format={(n) => `${n} min`} />
          <SliderField
            label="Observer’s hourly wage"
            value={i.wage}
            min={40}
            max={200}
            step={0.04}
            onChange={set('wage')}
            format={(n) => `$${n.toFixed(2)}`}
            hint="Default: BLS median, sales managers"
          />
        </div>
        <div className="border-2 border-ink bg-paper p-4 sm:p-5">
          <div className="grid grid-cols-2 gap-2">
            <div className="border-2 border-ink bg-sheet p-2.5">
              <p className="tl-mono text-[10px] font-semibold text-ink-2">Observer’s time</p>
              <CountUp value={hours} start={inView} format={hrs} className="font-mono text-2xl font-bold text-ink" />
            </div>
            <div className="border-2 border-ink bg-butter p-2.5 shadow-[4px_4px_0_var(--color-ink)]">
              <p className="tl-mono text-[10px] font-semibold text-ink-2">Cost of that time</p>
              <CountUp value={cost} start={inView} format={usd} className="font-mono text-2xl font-bold text-ink" />
            </div>
          </div>
          <p className="tl-mono mb-2 mt-5 text-[10.5px] font-semibold text-ink-2">Course fees for the same {i.managers} managers</p>
          <ul className="space-y-1.5">
            {COURSES.map((c) => (
              <li key={c.label} className="flex items-baseline justify-between gap-3 border-b border-ink/15 pb-1.5 text-[13px] last:border-b-0">
                <span className="text-ink-2">{c.label}</span>
                <CountUp value={c.each * i.managers} start={inView} format={c.fmt} className="shrink-0 font-mono font-semibold text-ink" />
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[12.5px] leading-snug text-ink-2">
            Only the last of the three watches anyone coach. Watching in-house is cheap in money and expensive in a senior person’s calendar.
          </p>
        </div>
      </div>
    </Figure>
  )
}
