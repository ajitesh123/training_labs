'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, SliderField, StackedBar, useInView } from '@/components/blog/figures'
import { REP_HOURLY } from './certs'

// ------------------------------------------------------------------------------
// fee plus selling time, for one rep or a team
// ------------------------------------------------------------------------------
type Id = 'hubspot' | 'nasp' | 'wbd' | 'cpsc'
type Plan = { label: string; fee: number; hours: number; basis: string }

const PLANS: Record<Id, Plan> = {
  hubspot: { label: 'HubSpot', fee: 0, hours: 3.1, basis: '3 hours 6 minutes of lessons' },
  nasp: { label: 'NASP CPSP', fee: 795, hours: 18.75, basis: '45 daily modules at 25 minutes' },
  wbd: { label: 'Winning by Design', fee: 1500, hours: 11.5, basis: '8 live hours, prep and a 1-hour exam' },
  cpsc: { label: 'IPA CPSC', fee: 2495, hours: 32, basis: '3 class days and 2 exam mornings, travel not counted' },
}

const OPTIONS = (Object.keys(PLANS) as Id[]).map((id) => ({ value: id, label: PLANS[id].label }))
const fmt = (n: number): string => `$${Math.round(n).toLocaleString('en-US')}`

export function RealCostFigure() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [id, setId] = useState<Id>('nasp')
  const [reps, setReps] = useState(5)
  const plan = PLANS[id]
  const fee = plan.fee * reps
  const time = plan.hours * REP_HOURLY * reps

  return (
    <Figure
      title="What a certificate costs once you count the hours"
      caption="Rep time uses the US median of $36.76 an hour for wholesale and manufacturing sales reps, before commission and benefits. Hours are estimated from each provider’s published format. Team size is an example."
      source="Provider pages, December 2026; US Bureau of Labor Statistics, May 2025."
    >
      <div ref={ref}>
        <div className="mb-5">
          <Segmented<Id> label="Program" value={id} onChange={setId} options={OPTIONS} />
        </div>
        <div className="mb-6 max-w-sm">
          <SliderField
            label="Reps to certify"
            value={reps}
            min={1}
            max={20}
            step={1}
            onChange={setReps}
            format={(n) => String(n)}
          />
        </div>

        <div className="mb-5 grid grid-cols-2 gap-3">
          <div className="border-2 border-ink bg-paper p-3">
            <p className="tl-mono text-[10px] text-ink-2">Total</p>
            <CountUp value={fee + time} start={inView} format={fmt} className="font-mono text-2xl font-bold text-ink sm:text-3xl" />
          </div>
          <div className="border-2 border-ink bg-butter p-3 shadow-[4px_4px_0_var(--color-ink)]">
            <p className="tl-mono text-[10px] text-ink">Per rep</p>
            <CountUp value={(fee + time) / reps} start={inView} format={fmt} className="font-mono text-2xl font-bold text-ink sm:text-3xl" />
          </div>
        </div>

        <StackedBar
          start={inView}
          format={fmt}
          segments={[
            { label: 'Program fees', value: fee, colorClass: 'bg-sky' },
            { label: 'Rep time', value: time, colorClass: 'bg-peach' },
          ]}
        />
        <p key={id} className="blog-fade-up mt-4 text-[13px] text-ink-2">
          <span className="font-mono font-semibold text-ink">{plan.hours} hours</span> per rep: {plan.basis}.
        </p>
      </div>
    </Figure>
  )
}
