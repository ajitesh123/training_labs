'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, SliderField, StackedBar, useInView } from '@/components/blog/figures'

const usd0 = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`

// ------------------------------------------------------------------------------
// year-one quote builder: boot camp seats plus months of reinforcement
// ------------------------------------------------------------------------------
type Discount = 'none' | 'group'

type Inputs = { reps: number; seat: number; months: number; monthly: number }

// Example inputs: Irvine’s seat price and the top of the Focus CFO FDD range.
const DEFAULTS: Inputs = { reps: 8, seat: 2495, months: 11, monthly: 550 }
// Overland Park’s listing: 25% off when buying 4 or more seats.
const GROUP_OFF = 0.25
const GROUP_MIN = 4

export function YearOneQuoteBuilder() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [inputs, setInputs] = useState<Inputs>(DEFAULTS)
  const [discount, setDiscount] = useState<Discount>('none')
  const set = (key: keyof Inputs) => (v: number) => setInputs((prev) => ({ ...prev, [key]: v }))

  const groupApplies = discount === 'group' && inputs.reps >= GROUP_MIN
  const seatPaid = groupApplies ? inputs.seat * (1 - GROUP_OFF) : inputs.seat
  const bootCamp = inputs.reps * seatPaid
  const reinforcement = inputs.reps * inputs.months * inputs.monthly
  const sum = bootCamp + reinforcement
  const share = sum > 0 ? (reinforcement / sum) * 100 : 0

  return (
    <Figure
      title="Year one with Sandler: boot camp seats plus monthly reinforcement"
      caption="Example inputs, not a quote. Defaults use Irvine’s $2,495 seat and $550 a month, the top of the reinforcement range in one franchisor’s 2025 disclosure document, for 11 months (the minimum that document requires). The group option applies Overland Park’s published rule: 25% off for four or more seats. Rep time in sessions is not counted."
      source="Greater Irvine Chamber listing (May 2026); Focus CFO 2025 FDD, Item 6; Ticketbud listing, Overland Park (Oct 2026); Sandler Miami offer page (Nov 2026)."
    >
      <div ref={ref} className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4">
          <SliderField label="Reps" value={inputs.reps} min={1} max={30} step={1} onChange={set('reps')} format={(n) => `${n}`} />
          <SliderField label="Boot camp seat" value={inputs.seat} min={1950} max={3000} step={5} onChange={set('seat')} format={usd0} hint="2026 listings: $1,950 to $2,999" />
          <div>
            <p className="mb-1.5 text-sm text-ink-2">Seat discount</p>
            <Segmented<Discount>
              label="Seat discount"
              value={discount}
              onChange={setDiscount}
              options={[
                { value: 'none', label: 'List price' },
                { value: 'group', label: '25% off at 4+ seats' },
              ]}
            />
          </div>
          <SliderField label="Months of reinforcement" value={inputs.months} min={0} max={12} step={1} onChange={set('months')} format={(n) => `${n} mo`} />
          <SliderField
            label="Reinforcement per rep, per month"
            value={inputs.monthly}
            min={0}
            max={550}
            step={10}
            onChange={set('monthly')}
            format={usd0}
            hint="Published anchors: $100 (Sandler Miami community) and $0 to $550 (one 2025 FDD)"
          />
        </div>
        <div className="border-2 border-ink bg-paper p-5">
          <p className="tl-mono text-[10.5px] text-ink-2">Year-one cash cost</p>
          <CountUp value={sum} start={inView} format={usd0} className="block font-mono text-4xl font-bold text-ink" />
          <p className="mb-5 text-sm text-ink-2">
            <CountUp value={inputs.reps > 0 ? sum / inputs.reps : 0} start={inView} format={usd0} className="font-semibold text-ink" /> per rep
          </p>
          <StackedBar
            segments={[
              { label: 'Boot camp seats', value: bootCamp, colorClass: 'bg-butter' },
              { label: 'Reinforcement months', value: reinforcement, colorClass: 'bg-mint' },
            ]}
            start={inView}
            format={usd0}
            legendCols={1}
          />
          <div className="mt-5 border-2 border-dashed border-ink bg-sheet p-3 text-sm text-ink-2">
            <CountUp value={share} start={inView} format={(n) => `${Math.round(n)}%`} className="font-bold text-ink" /> of this year
            goes to reinforcement after the boot camp.
            {discount === 'group' && !groupApplies && (
              <span className="mt-1 block text-stamp-red">The group discount needs at least four seats.</span>
            )}
          </div>
        </div>
      </div>
    </Figure>
  )
}
