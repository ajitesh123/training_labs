'use client'

import { useState } from 'react'
import { CountUp, Figure, SliderField, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// a batch funnel: who reaches the floor, and what each one cost in paid days
// ------------------------------------------------------------------------------
type Inputs = {
  hires: number
  classDays: number
  nestDays: number
  dropClass: number
  failCert: number
  dropNest: number
}

const DEFAULTS: Inputs = { hires: 25, classDays: 20, nestDays: 15, dropClass: 15, failCert: 10, dropNest: 10 }

// People who leave mid-phase are assumed to leave halfway through it.
function runBatch(i: Inputs) {
  const finished = i.hires * (1 - i.dropClass / 100)
  const certified = finished * (1 - i.failCert / 100)
  const live = certified * (1 - i.dropNest / 100)
  const classPaid = finished * i.classDays + (i.hires - finished) * (i.classDays / 2)
  const nestPaid = live * i.nestDays + (certified - live) * (i.nestDays / 2)
  const perLive = live > 0 ? (classPaid + nestPaid) / live : 0
  const planned = i.classDays + i.nestDays
  return { finished, certified, live, perLive, planned, over: planned > 0 ? (perLive / planned - 1) * 100 : 0 }
}

const int = (n: number) => Math.round(n).toString()

export function BatchFunnelFigure() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [v, setV] = useState<Inputs>(DEFAULTS)
  const set = (key: keyof Inputs) => (n: number) => setV((prev) => ({ ...prev, [key]: n }))
  const r = runBatch(v)
  const steps = [
    { label: 'Hired into the batch', value: v.hires, fill: 'bg-butter' },
    { label: 'Finished classroom', value: r.finished, fill: 'bg-butter' },
    { label: 'Passed certification', value: r.certified, fill: 'bg-sky' },
    { label: 'On the floor after nesting', value: r.live, fill: 'bg-mint' },
  ]

  return (
    <Figure
      title="One batch: who reaches the floor, and what each agent cost in paid days"
      caption="Every default is an example input, not a benchmark: change them to your own batch. People who leave during classroom or nesting are assumed to leave halfway through that phase; people who fail certification are paid for the whole classroom phase. Multiply paid days by your daily cost per trainee for a money figure."
    >
      <div ref={ref} className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4">
          <SliderField label="Hires in the batch" value={v.hires} min={5} max={60} step={1} onChange={set('hires')} format={int} />
          <SliderField label="Classroom days" value={v.classDays} min={5} max={40} step={1} onChange={set('classDays')} format={(n) => `${n} days`} />
          <SliderField label="Nesting days" value={v.nestDays} min={5} max={30} step={1} onChange={set('nestDays')} format={(n) => `${n} days`} />
          <SliderField label="Leave during classroom" value={v.dropClass} min={0} max={40} step={1} onChange={set('dropClass')} format={(n) => `${n}%`} />
          <SliderField label="Fail certification" value={v.failCert} min={0} max={40} step={1} onChange={set('failCert')} format={(n) => `${n}%`} />
          <SliderField label="Leave or fail in nesting" value={v.dropNest} min={0} max={40} step={1} onChange={set('dropNest')} format={(n) => `${n}%`} />
        </div>
        <div className="border-2 border-ink bg-paper p-5">
          <div className="space-y-2.5">
            {steps.map((s, i) => (
              <div key={s.label}>
                <div className="mb-1 flex items-baseline justify-between gap-3 text-sm">
                  <span className="text-ink-2">{s.label}</span>
                  <CountUp value={s.value} start={inView} format={int} className="font-mono font-semibold text-ink" />
                </div>
                <div className="h-4 border-2 border-ink bg-sheet">
                  <div
                    className={`h-full border-r-2 border-ink transition-[width] duration-700 ease-out motion-reduce:transition-none ${s.fill}`}
                    style={{ width: inView ? `${(s.value / v.hires) * 100}%` : '0%', transitionDelay: inView ? `${i * 0.12}s` : '0s' }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 border-t-2 border-ink pt-4">
            <p className="tl-mono text-[10.5px] text-ink-2">Paid trainee-days per agent on the floor</p>
            <CountUp value={r.perLive} start={inView} format={int} className="block font-mono text-4xl font-bold text-ink" />
            <p className="text-sm text-ink-2">
              against <span className="font-mono font-semibold text-ink">{r.planned}</span> planned, or{' '}
              <CountUp
                value={r.over}
                start={inView}
                format={(n) => `${Math.round(n)}%`}
                className="bg-butter px-1 font-mono font-bold text-ink"
              />{' '}
              more than the schedule says
            </p>
          </div>
        </div>
      </div>
    </Figure>
  )
}
