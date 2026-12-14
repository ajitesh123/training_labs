'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, SliderField, formatNumber, useInView } from '@/components/blog/figures'
import { OR_MINUTE } from './content'
import { stampStyle } from './fx'

// ------------------------------------------------------------------------------
// saved minutes against a higher price, at two honest rates
// ------------------------------------------------------------------------------
type Rate = 'allIn' | 'direct'

const usd = (n: number) => formatNumber(n, 'usd')
const mins = (n: number) => `${n} min`
const cases = (n: number) => `${n}`

export function MinuteMath() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const [extra, setExtra] = useState(400)
  const [perYear, setPerYear] = useState(120)
  const [saved, setSaved] = useState(12)
  const [rate, setRate] = useState<Rate>('allIn')

  const cost = extra * perYear
  const value = saved * OR_MINUTE[rate] * perYear
  const top = Math.max(cost, value, saved * OR_MINUTE.allIn * perYear)
  const pays = value >= cost
  const breakEven = extra / OR_MINUTE[rate]

  return (
    <Figure
      title="Your device costs more and saves time. Does the time pay for it?"
      caption="Price gap, cases and minutes are example inputs: use your own. The two rates are averages for California hospitals in fiscal year 2014, so ask each hospital for its own number."
      source="Childers and Maggard-Gibbons, Understanding Costs of Care in the Operating Room, JAMA Surgery, 2018."
    >
      <div ref={ref} className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-3">
          <SliderField label="Extra cost per case" value={extra} min={50} max={1500} step={50} onChange={setExtra} format={usd} />
          <SliderField label="Cases a year" value={perYear} min={20} max={400} step={10} onChange={setPerYear} format={cases} />
          <SliderField label="Minutes saved per case" value={saved} min={2} max={40} step={1} onChange={setSaved} format={mins} />
        </div>
        <Segmented<Rate>
          label="What a minute is worth"
          value={rate}
          onChange={setRate}
          options={[
            { value: 'allIn', label: 'Your slide: $37.45 a minute' },
            { value: 'direct', label: 'Their finance team: $20.40' },
          ]}
        />
        <div className="space-y-4 border-2 border-ink bg-paper p-4">
          <MoneyBar label="What it adds to the bill in a year" value={cost} top={top} on={inView} fill="bg-peach" />
          <MoneyBar label="What the saved minutes are worth" value={value} top={top} on={inView} fill="bg-mint" />
        </div>
        <div className="flex flex-col gap-4 border-2 border-ink bg-sheet p-4 sm:flex-row sm:items-center">
          <span
            key={`${pays}-${rate}`}
            className={`tl-stamp shrink-0 self-start text-[11.5px] sm:self-center ${pays ? 'text-stamp-green' : 'text-stamp-red'}`}
            style={stampStyle(inView, 0.7, '-4deg')}
          >
            {pays ? 'Pays for itself' : 'Falls short'}
          </span>
          <p className="text-[15px] leading-snug text-ink">
            At this rate it has to save <strong>{breakEven.toFixed(1)} minutes</strong> in every case to break even.
            {rate === 'direct'
              ? ' This rate leaves out indirect costs, which the hospital pays whether or not the case ends early.'
              : ' This rate includes indirect costs, and the study’s authors say those are unlikely to fall when a case ends early.'}
          </p>
        </div>
      </div>
    </Figure>
  )
}

type MoneyBarProps = { label: string; value: number; top: number; on: boolean; fill: string }

function MoneyBar({ label, value, top, on, fill }: MoneyBarProps) {
  return (
    <div>
      <p className="mb-1.5 flex items-baseline justify-between gap-3 text-[14px] text-ink">
        <span>{label}</span>
        <CountUp value={value} start={on} format={usd} durationMs={700} className="font-mono text-[16px] font-bold" />
      </p>
      <div className="h-7 border-2 border-ink bg-sheet">
        <div
          className={`h-full border-r-2 border-ink transition-[width] duration-700 ease-out motion-reduce:transition-none ${fill}`}
          style={{ width: on ? `${(value / top) * 100}%` : '0%' }}
        />
      </div>
    </div>
  )
}
