'use client'

import { useState } from 'react'
import { CountUp, Figure, SliderField, useInView } from '@/components/blog/figures'

const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`
const pct = (n: number) => `${n}%`
const pct1 = (n: number) => `${n.toFixed(1)}%`

// ------------------------------------------------------------------------------
// the honest number: today's bill against solar plus what is left of the bill
// ------------------------------------------------------------------------------
const YEARS = [1, 5, 10, 15, 20] as const
const HORIZON = 25

type Inputs = { bill: number; cover: number; payment: number; growth: number; escalator: number }

function monthly(i: Inputs, year: number) {
  const grow = (rate: number) => Math.pow(1 + rate / 100, year - 1)
  const utility = i.bill * grow(i.growth)
  const left = utility * (1 - i.cover / 100)
  const payment = i.payment * grow(i.escalator)
  return { utility, left, payment, solar: left + payment }
}

function crossover(i: Inputs): number | null {
  for (let y = 1; y <= HORIZON; y += 1) {
    const m = monthly(i, y)
    if (m.solar < m.utility) return y
  }
  return null
}

function sentence(i: Inputs, gap: number, cross: number | null): string {
  const diff = usd(Math.abs(gap))
  if (Math.round(gap) <= 0) return `“In year one you’d pay about ${diff} a month less than today. Here’s what that assumes about your rate.”`
  if (cross === null) return `“On these terms you’d pay about ${diff} a month more, and I can’t show you a year when that flips. I wouldn’t sign this one.”`
  return `“In year one you’d pay about ${diff} a month more than today. If your rate rises ${pct1(i.growth)} a year, solar is cheaper from year ${cross}. If rates stay flat, it may never be.”`
}

export function HonestNumber() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const [inputs, setInputs] = useState<Inputs>({ bill: 165, cover: 85, payment: 150, growth: 3, escalator: 0 })
  const set = (key: keyof Inputs) => (v: number) => setInputs((p) => ({ ...p, [key]: v }))
  const first = monthly(inputs, 1)
  const gap = first.solar - first.utility
  const cross = crossover(inputs)
  const scale = Math.max(...YEARS.map((y) => Math.max(monthly(inputs, y).utility, monthly(inputs, y).solar)))

  return (
    <Figure
      title="The honest number: today’s bill vs solar payment plus what is left of the bill"
      caption="Example inputs, not a quote. The $165 default is close to the US average: 899 kWh a month (EIA, 2022) at 18.17 cents (EIA, September 2026). It leaves out panel ageing, maintenance, battery costs and state incentives, and it includes no federal credit."
      source="EIA Electric Power Monthly, Table 5.6.A, and EIA household use FAQ, both read December 2026."
    >
      <div ref={ref} className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-3.5">
          <SliderField label="Electric bill today, a month" value={inputs.bill} min={60} max={500} step={5} onChange={set('bill')} format={usd} />
          <SliderField label="Share of the bill solar removes" value={inputs.cover} min={40} max={95} step={5} onChange={set('cover')} format={pct} hint="Never 100%: fixed charges stay" />
          <SliderField label="Loan, lease or PPA payment, a month" value={inputs.payment} min={50} max={450} step={5} onChange={set('payment')} format={usd} />
          <SliderField label="Utility price rise, a year" value={inputs.growth} min={0} max={8} step={0.5} onChange={set('growth')} format={pct1} hint="Your guess. Say it out loud as a guess" />
          <SliderField label="Payment escalator, a year" value={inputs.escalator} min={0} max={5} step={0.1} onChange={set('escalator')} format={pct1} hint="Many leases and PPAs have one. Check page one" />
        </div>

        <div className="flex flex-col gap-4">
          <div className="border-2 border-ink bg-paper px-3 pb-2 pt-4">
            <div className="flex h-44 items-end gap-2 border-b-2 border-ink sm:gap-4">
              {YEARS.map((y) => {
                const m = monthly(inputs, y)
                return (
                  <div key={y} className="flex h-full flex-1 items-end justify-center gap-1">
                    <Bar on={inView} pct={(m.utility / scale) * 100} fill="bg-peach" />
                    <Stack on={inView} bottom={(m.payment / scale) * 100} top={(m.left / scale) * 100} />
                  </div>
                )
              })}
            </div>
            <div className="mt-1.5 flex gap-2 sm:gap-4">
              {YEARS.map((y) => (
                <p key={y} className="tl-mono flex-1 text-center text-[10px] font-semibold text-ink-2">
                  Yr {y}
                </p>
              ))}
            </div>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 border-t border-ink/20 pt-2 text-[11.5px] text-ink-2">
              <Key fill="bg-peach" label="No solar" />
              <Key fill="bg-mint" label="Solar payment" />
              <Key fill="bg-butter" label="Bill that stays" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className={`border-2 border-ink p-3 transition-colors duration-500 ${gap > 0 ? 'bg-peach' : 'bg-mint'}`}>
              <p className="tl-mono text-[10px] font-semibold text-ink-2">Year one, a month</p>
              <CountUp value={Math.abs(gap)} start={inView} format={usd} className="block font-mono text-2xl font-bold text-ink" />
              <p className="text-xs text-ink-2">{gap > 0 ? 'more than today' : 'less than today'}</p>
            </div>
            <div className="border-2 border-ink bg-sheet p-3">
              <p className="tl-mono text-[10px] font-semibold text-ink-2">Solar is cheaper from</p>
              <p className="font-mono text-2xl font-bold text-ink">{cross === null ? 'Never' : `Year ${cross}`}</p>
              <p className="text-xs text-ink-2">within {HORIZON} years, on these inputs</p>
            </div>
          </div>

          <div className="border-2 border-ink bg-sheet p-3.5 shadow-[5px_5px_0_var(--color-ink)]">
            <p className="tl-mono mb-1 text-[10px] font-semibold text-ink-2">Say this</p>
            <p className="text-[15px] font-semibold leading-snug text-ink">{sentence(inputs, gap, cross)}</p>
          </div>
        </div>
      </div>
    </Figure>
  )
}

const GROW = 'transition-[height] duration-700 ease-out motion-reduce:transition-none'

function Bar({ on, pct: h, fill }: { on: boolean; pct: number; fill: string }) {
  return <div className={`w-1/2 max-w-7 border-2 border-b-0 border-ink ${fill} ${GROW}`} style={{ height: on ? `${h}%` : '0%' }} />
}

function Stack({ on, bottom, top }: { on: boolean; bottom: number; top: number }) {
  return (
    <div className="flex h-full w-1/2 max-w-7 flex-col justify-end">
      <div className={`border-2 border-b-0 border-ink bg-butter ${GROW}`} style={{ height: on ? `${top}%` : '0%' }} />
      <div className={`border-2 border-b-0 border-ink bg-mint ${GROW}`} style={{ height: on ? `${bottom}%` : '0%' }} />
    </div>
  )
}

function Key({ fill, label }: { fill: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={`h-3 w-3 border-[1.5px] border-ink ${fill}`} />
      {label}
    </span>
  )
}
