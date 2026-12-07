'use client'

import { useState } from 'react'
import {
  CountUp,
  Figure,
  Segmented,
  type Segment,
  SliderField,
  StackedBar,
  useInView,
} from '@/components/blog/figures'
import { rates } from './content'

const usd0 = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`
const usd2 = (n: number) => `$${n.toFixed(2)}`

// ------------------------------------------------------------------------------
// what four weeks of practice costs per new hire
// ------------------------------------------------------------------------------
type Partner = 'supervisor' | 'coworker' | 'ai'

type Inputs = { hires: number; minutes: number; days: number }

const DEFAULTS: Inputs = { hires: 12, minutes: 15, days: 20 }
// A supervisor still listens to one practice visit a day when they are not the shopper.
const REVIEW_MIN_PER_DAY = 2

const PARTNER_LABEL: Record<Partner, string> = {
  supervisor: 'Supervisor plays the shopper',
  coworker: 'Coworker plays the shopper',
  ai: 'AI shopper',
}

function perHire(i: Inputs, partner: Partner): Segment[] {
  const hours = (i.minutes * i.days) / 60
  const review = ((REVIEW_MIN_PER_DAY * i.days) / 60) * rates.supervisor
  const associate = { label: 'New hire’s time', value: hours * rates.associate, colorClass: 'bg-sky' }
  switch (partner) {
    case 'supervisor':
      return [associate, { label: 'Supervisor as the shopper', value: hours * rates.supervisor, colorClass: 'bg-peach' }]
    case 'coworker':
      return [
        associate,
        { label: 'Coworker as the shopper', value: hours * rates.associate, colorClass: 'bg-butter' },
        { label: 'Supervisor review, 2 min a day', value: review, colorClass: 'bg-peach' },
      ]
    case 'ai':
      return [
        associate,
        { label: 'AI shopper minutes', value: i.minutes * i.days * rates.aiPerMinute, colorClass: 'bg-mint' },
        { label: 'Supervisor review, 2 min a day', value: review, colorClass: 'bg-peach' },
      ]
  }
}

const sum = (s: Segment[]) => s.reduce((t, x) => t + x.value, 0)

export function PracticeCostCalculator() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [inputs, setInputs] = useState<Inputs>(DEFAULTS)
  const [partner, setPartner] = useState<Partner>('supervisor')
  const set = (key: keyof Inputs) => (v: number) => setInputs((p) => ({ ...p, [key]: v }))
  const segments = perHire(inputs, partner)
  const each = sum(segments)
  const scaleMax = Math.max(...(['supervisor', 'coworker', 'ai'] as const).map((p) => sum(perHire(inputs, p))))
  const conversations = Math.floor((inputs.minutes * inputs.days) / rates.conversationMinutes)

  return (
    <Figure
      title="Four weeks of floor practice: what it costs per new hire"
      caption="Defaults are example inputs for one store: 12 new hires a year, 15 minutes of practice a day for 20 working days, three-minute practice visits. Wages are BLS May 2025 medians ($17.03 an hour for retail salespersons, $23.18 for first-line supervisors of retail sales workers), before benefits. AI minutes are priced at $0.10, Tough Tongue AI’s Business plan rate."
      source="BLS OEWS May 2025; toughtongueai.com/pricing, December 2026."
    >
      <div ref={ref} className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4">
          <SliderField label="New hires a year" value={inputs.hires} min={1} max={60} step={1} onChange={set('hires')} format={(n) => `${n}`} />
          <SliderField label="Practice minutes a day" value={inputs.minutes} min={5} max={30} step={5} onChange={set('minutes')} format={(n) => `${n} min`} />
          <SliderField label="Practice days" value={inputs.days} min={5} max={30} step={1} onChange={set('days')} format={(n) => `${n} days`} />
          <div>
            <p className="mb-2 text-sm text-ink-2">Who plays the shopper</p>
            <Segmented<Partner>
              label="Who plays the shopper"
              value={partner}
              onChange={setPartner}
              options={[
                { value: 'supervisor', label: 'Supervisor' },
                { value: 'coworker', label: 'Coworker' },
                { value: 'ai', label: 'AI shopper' },
              ]}
            />
          </div>
        </div>
        <div className="border-2 border-ink bg-paper p-5">
          <p className="tl-mono text-[10.5px] text-ink-2">{PARTNER_LABEL[partner]}</p>
          <CountUp value={each} start={inView} format={usd2} className="block font-mono text-4xl font-bold text-ink" />
          <p className="mb-5 text-sm text-ink-2">
            per new hire ·{' '}
            <CountUp value={each * inputs.hires} start={inView} format={usd0} className="font-semibold text-ink" /> a year for{' '}
            {inputs.hires} hires
          </p>
          <StackedBar segments={segments} start={inView} format={usd2} scaleMax={scaleMax} legendCols={1} />
          <div className="mt-5 border-2 border-dashed border-ink bg-sheet p-3 text-sm text-ink-2">
            <CountUp value={conversations} start={inView} className="font-mono font-bold text-ink" /> practiced
            conversations per new hire before they cover a busy shift alone.
          </div>
        </div>
      </div>
    </Figure>
  )
}
