'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, SliderField, useInView } from '@/components/blog/figures'
import { printStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// redline the script: six lines struck out and rewritten
// ------------------------------------------------------------------------------
type Edit = { old: string; fresh: string; rule: string }

// Old lines are ours, modelled on patterns regulators describe. Not quotes from any company.
const EDITS: Edit[] = [
  {
    old: '“I’m with the utility. We’re checking who qualifies.”',
    fresh: '“I’m with Example Solar, a private company. I’m not from your utility, and I’m here to sell you something.”',
    rule: 'FTC: posing as the utility or the government marks a scam',
  },
  {
    old: '“The government covers 30% of this.”',
    fresh: '“The homeowner credit ended after 2025. Check it on IRS.gov. My price has no credit in it.”',
    rule: 'IRS: no credit for systems placed in service after Dec 31, 2025',
  },
  {
    old: '“You’ll never pay a power bill again.”',
    fresh: '“You’ll still get a utility bill: the fixed charge, plus any power the panels don’t cover.”',
    rule: 'FTC: you will still pay the utility’s fixed charges',
  },
  {
    old: '“Rates are about to go through the roof.”',
    fresh: '“Here’s your rate last July and this July. I’ll show you the math at 0%, 3% and 5% a year.”',
    rule: 'Treasury: warnings of skyrocketing costs are a known tactic',
  },
  {
    old: '“This price dies when I leave tonight.”',
    fresh: '“The quote is good for two weeks. Get another one and compare the price per watt.”',
    rule: 'Treasury: limited-time pressure is a known tactic',
  },
  {
    old: '“Just sign here, it’s only to hold your spot.”',
    fresh: '“This is the contract. You have three business days to cancel, and here are your two copies of the form.”',
    rule: 'FTC Cooling-Off Rule: say it and hand over two forms at the sale',
  },
]

type View = 'script' | 'redline'

export function RedlineScript() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const [view, setView] = useState<View>('redline')
  const step = useStepper(inView && view === 'redline', EDITS.length, 900, view)
  const marks = view === 'script' ? 0 : step

  return (
    <Figure
      title="Redline the script: six lines that get companies sued, and what to say instead"
      caption="The struck lines are written for this guide, modelled on patterns regulators describe; they are not quotes from any company. This is training material, not legal advice: have counsel in your state read your script."
      source="FTC Consumer Advice; IRS; US Treasury consumer advisory, all read December 2026."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<View>
            label="Script view"
            value={view}
            onChange={setView}
            options={[
              { value: 'script', label: 'Old script' },
              { value: 'redline', label: 'Redlined' },
            ]}
          />
          <p className="text-sm text-ink-2">
            <span className="font-mono text-2xl font-bold text-stamp-red">{marks}</span> of {EDITS.length} struck
          </p>
        </div>
        <ol className="divide-y-2 divide-ink border-2 border-ink bg-paper">
          {EDITS.map((e, i) => {
            const on = i < marks
            return (
              <li key={e.old} className="grid gap-2 px-3 py-3 sm:grid-cols-[1fr_1.25fr] sm:gap-5 sm:px-4">
                <p className="self-start text-[14px] leading-snug text-ink">
                  <span
                    className="transition-[background-size,color] duration-500 ease-out motion-reduce:transition-none"
                    style={{
                      backgroundImage: 'linear-gradient(var(--color-stamp-red), var(--color-stamp-red))',
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: '0 58%',
                      backgroundSize: on ? '100% 2px' : '0% 2px',
                      color: on ? 'var(--color-ink-2)' : 'var(--color-ink)',
                    }}
                  >
                    {e.old}
                  </span>
                </p>
                <div className={`transition-opacity duration-300 ${on ? 'opacity-100' : 'opacity-0'}`}>
                  <p
                    className="text-[14px] font-semibold leading-snug text-stamp-green motion-reduce:![clip-path:none]"
                    style={printStyle(on, 0.3)}
                  >
                    {e.fresh}
                  </p>
                  <p className="mt-1 text-[11.5px] leading-snug text-ink-2">{e.rule}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// India: what the PM Surya Ghar subsidy pays at each system size
// ------------------------------------------------------------------------------
const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`
const kwFmt = (n: number) => `${n} kW`
const MAX_KW = 8
const blockRate = (i: number) => (i < 2 ? 30000 : i === 2 ? 18000 : 0)
const subsidy = (kw: number) => Math.min(kw, 2) * 30000 + Math.min(Math.max(kw - 2, 0), 1) * 18000

export function SubsidyBlocks() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [kw, setKw] = useState(5)
  const total = subsidy(kw)

  return (
    <Figure
      title="PM Surya Ghar: the subsidy stops growing at 3 kW"
      caption="Central assistance for an individual household in most states. Special-category states get about 10% more, and some states add their own top-up, so confirm the figure on the national portal against the customer’s own consumer number."
      source="National Portal for Rooftop Solar, pmsuryaghar.gov.in, read December 2026."
    >
      <div ref={ref} className="space-y-5">
        <SliderField label="System size" value={kw} min={1} max={MAX_KW} step={0.5} onChange={setKw} format={kwFmt} />
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
          {Array.from({ length: MAX_KW }, (_, i) => {
            const filled = Math.min(Math.max(kw - i, 0), 1)
            const rate = blockRate(i)
            return (
              <div key={i} className="relative h-24 overflow-hidden border-2 border-ink bg-paper">
                <div
                  className={`absolute inset-x-0 bottom-0 transition-[height] duration-500 ease-out motion-reduce:transition-none ${
                    rate === 30000 ? 'bg-mint' : rate === 18000 ? 'bg-butter' : 'bg-ink/15'
                  }`}
                  style={{ height: inView ? `${filled * 100}%` : '0%', transitionDelay: `${i * 70}ms` }}
                />
                <div className="relative flex h-full flex-col justify-between p-1.5 text-center">
                  <p className="tl-mono text-[10px] font-semibold text-ink-2">kW {i + 1}</p>
                  <p className={`font-mono text-[12px] font-bold leading-tight ${filled > 0 ? 'text-ink' : 'text-ink-2/60'}`}>
                    {inr(rate * (filled > 0 ? filled : 1))}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
        <div className="grid gap-3 sm:grid-cols-[1fr_1.6fr]">
          <div className="border-2 border-ink bg-butter p-3.5 shadow-[5px_5px_0_var(--color-ink)]">
            <p className="tl-mono text-[10px] font-semibold text-ink-2">Central subsidy</p>
            <CountUp value={total} start={inView} format={inr} className="block font-mono text-3xl font-bold text-ink" />
            <p className="text-xs text-ink-2">{inr(total / kw)} per kW at this size</p>
          </div>
          <div className="border-2 border-ink bg-sheet p-3.5">
            <p className="tl-mono mb-1 text-[10px] font-semibold text-ink-2">Say this</p>
            <p className="text-[15px] font-semibold leading-snug text-ink">
              “For {kwFmt(kw)} the central subsidy is {inr(total)}
              {kw > 3 ? ', the same as for 3 kW' : ''}. It comes to your bank account after installation and inspection, so
              let’s look at the full price first.”
            </p>
          </div>
        </div>
      </div>
    </Figure>
  )
}
