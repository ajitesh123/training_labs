'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, type Segment, SliderField, StackedBar, useInView } from '@/components/blog/figures'
import { rates } from './content'

// ------------------------------------------------------------------------------
// what moves a quote: four drivers, one needle
// ------------------------------------------------------------------------------
type Format = 'self' | 'virtual' | 'person'
type Custom = 'stock' | 'tailored'
type Volume = 'org' | 'cohort'
type Scope = 'workshop' | 'install'

type Drivers = { format: Format; custom: Custom; volume: Volume; scope: Scope }

// Direction only, from TrainingCost.com's driver table. Customization and volume move a quote most.
const WEIGHT = { format: 1, custom: 1.5, volume: 1.5, scope: 1 }
const POS: { [K in keyof Drivers]: Record<Drivers[K], number> } = {
  format: { self: 0, virtual: 0.5, person: 1 },
  custom: { stock: 0, tailored: 1 },
  volume: { org: 0, cohort: 1 },
  scope: { workshop: 0, install: 1 },
}
const TOTAL_WEIGHT = WEIGHT.format + WEIGHT.custom + WEIGHT.volume + WEIGHT.scope

function needle(d: Drivers) {
  const sum =
    POS.format[d.format] * WEIGHT.format +
    POS.custom[d.custom] * WEIGHT.custom +
    POS.volume[d.volume] * WEIGHT.volume +
    POS.scope[d.scope] * WEIGHT.scope
  return sum / TOTAL_WEIGHT
}

function verdict(p: number) {
  if (p < 0.34) return { label: 'Bottom of the range', tone: 'text-stamp-green' }
  if (p < 0.67) return { label: 'Middle of the range', tone: 'text-ink' }
  return { label: 'Top of the range', tone: 'text-stamp-red' }
}

export function QuoteDrivers() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [d, setD] = useState<Drivers>({ format: 'virtual', custom: 'stock', volume: 'org', scope: 'workshop' })
  const set = <K extends keyof Drivers>(k: K) => (v: Drivers[K]) => setD((p) => ({ ...p, [k]: v }))
  const p = needle(d)
  const v = verdict(p)

  return (
    <Figure
      title="Scope a Challenger quote: where each choice pushes the per-seat price"
      caption="Direction only, with no dollar values, because Challenger publishes none. The four drivers and which move a quote most come from TrainingCost.com’s Challenger page (verified September 2026); the needle’s weights are our reading of it."
      source="TrainingCost.com, Challenger sales training cost, December 2026."
    >
      <div ref={ref}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="tl-mono mb-1.5 text-[10.5px] font-semibold text-ink-2">Delivery format</p>
            <Segmented<Format>
              label="Delivery format"
              value={d.format}
              onChange={set('format')}
              options={[
                { value: 'self', label: 'Self-paced' },
                { value: 'virtual', label: 'Live virtual' },
                { value: 'person', label: 'In person' },
              ]}
            />
          </div>
          <div>
            <p className="tl-mono mb-1.5 text-[10.5px] font-semibold text-ink-2">Content</p>
            <Segmented<Custom>
              label="Customization"
              value={d.custom}
              onChange={set('custom')}
              options={[
                { value: 'stock', label: 'Off the shelf' },
                { value: 'tailored', label: 'Tailored' },
              ]}
            />
          </div>
          <div>
            <p className="tl-mono mb-1.5 text-[10.5px] font-semibold text-ink-2">Learners</p>
            <Segmented<Volume>
              label="Learner volume"
              value={d.volume}
              onChange={set('volume')}
              options={[
                { value: 'org', label: 'Whole sales org' },
                { value: 'cohort', label: 'One small team' },
              ]}
            />
          </div>
          <div>
            <p className="tl-mono mb-1.5 text-[10.5px] font-semibold text-ink-2">Scope</p>
            <Segmented<Scope>
              label="Scope"
              value={d.scope}
              onChange={set('scope')}
              options={[
                { value: 'workshop', label: 'One workshop' },
                { value: 'install', label: 'Full install' },
              ]}
            />
          </div>
        </div>

        <div className="mt-6">
          <div className="relative h-8 border-2 border-ink bg-paper">
            <div className="absolute inset-y-0 left-0 w-1/3 border-r-2 border-dashed border-ink/40 bg-mint/60" />
            <div className="absolute inset-y-0 left-1/3 w-1/3 border-r-2 border-dashed border-ink/40 bg-butter/60" />
            <div className="absolute inset-y-0 right-0 w-1/3 bg-peach/60" />
            <div
              className="absolute -top-2 h-11 w-1.5 -translate-x-1/2 border-2 border-ink bg-ink transition-[left] duration-700 ease-out motion-reduce:transition-none"
              style={{ left: `${(inView ? p : 0) * 100}%` }}
            />
          </div>
          <div className="tl-mono mt-1.5 flex justify-between text-[9.5px] text-ink-2">
            <span>Lower per seat</span>
            <span>Higher per seat</span>
          </div>
          <p className={`tl-mono mt-3 text-center text-[13px] font-bold ${v.tone}`}>{v.label}</p>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// the cost a quote leaves out: team time
// ------------------------------------------------------------------------------
type Inputs = { reps: number; fee: number; workshop: number; reinforce: number; coaching: number; months: number }

const DEFAULTS: Inputs = { reps: 20, fee: 1500, workshop: 16, reinforce: 1, coaching: 0.5, months: 6 }
const usd0 = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`

function rollout(i: Inputs): Segment[] {
  return [
    { label: 'Fee from your quote', value: i.reps * i.fee, colorClass: 'bg-sky' },
    { label: 'Rep hours in the workshop', value: i.reps * i.workshop * rates.repHourly, colorClass: 'bg-butter' },
    { label: 'Rep hours in reinforcement', value: i.reps * i.reinforce * i.months * rates.repHourly, colorClass: 'bg-mint' },
    { label: 'Manager coaching hours', value: i.reps * i.coaching * i.months * rates.managerHourly, colorClass: 'bg-peach' },
  ]
}

export function TeamTimeCalculator() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [inputs, setInputs] = useState<Inputs>(DEFAULTS)
  const set = (k: keyof Inputs) => (v: number) => setInputs((p) => ({ ...p, [k]: v }))
  const segments = rollout(inputs)
  const total = segments.reduce((s, x) => s + x.value, 0)
  const timeShare = total > 0 ? ((total - segments[0].value) / total) * 100 : 0

  return (
    <Figure
      title="A Challenger rollout, with the hours a quote leaves out"
      caption="Example inputs, not a benchmark. The $1,500 fee is a placeholder taken from Winning by Design’s published open-course seat, not a Challenger price: replace it with your quote. Wages are BLS May 2025 medians, $33.65 an hour for sales representatives of services and $71.28 for sales managers, before benefits and commission."
      source="BLS OEWS May 2025; Durham Lane, September 2026."
    >
      <div ref={ref} className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4">
          <SliderField label="Reps trained" value={inputs.reps} min={1} max={100} step={1} onChange={set('reps')} format={(n) => `${n}`} />
          <SliderField label="Fee per rep, from your quote" value={inputs.fee} min={0} max={5000} step={50} onChange={set('fee')} format={usd0} hint="Placeholder, not a Challenger price" />
          <SliderField label="Workshop hours per rep" value={inputs.workshop} min={0} max={32} step={1} onChange={set('workshop')} format={(n) => `${n} h`} />
          <SliderField label="Reinforcement hours per rep, per month" value={inputs.reinforce} min={0} max={4} step={0.25} onChange={set('reinforce')} format={(n) => `${n} h`} />
          <SliderField label="Manager coaching hours per rep, per month" value={inputs.coaching} min={0} max={2} step={0.25} onChange={set('coaching')} format={(n) => `${n} h`} />
          <SliderField label="Months of reinforcement" value={inputs.months} min={0} max={12} step={1} onChange={set('months')} format={(n) => `${n} mo`} />
        </div>
        <div className="border-2 border-ink bg-paper p-5">
          <p className="tl-mono text-[10.5px] text-ink-2">Rollout total</p>
          <CountUp value={total} start={inView} format={usd0} className="block font-mono text-4xl font-bold text-ink" />
          <p className="mb-5 text-sm text-ink-2">
            <CountUp value={inputs.reps > 0 ? total / inputs.reps : 0} start={inView} format={usd0} className="font-semibold text-ink" />{' '}
            per rep
          </p>
          <StackedBar segments={segments} start={inView} format={usd0} legendCols={1} />
          <div className="mt-5 border-2 border-dashed border-ink bg-sheet p-3 text-sm text-ink-2">
            <CountUp value={timeShare} start={inView} format={(n) => `${Math.round(n)}%`} className="font-bold text-ink" /> of
            this rollout is your team’s time, which no quote will show.
          </div>
        </div>
      </div>
    </Figure>
  )
}
