'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, SliderField, useInView } from '@/components/blog/figures'
import { DEAL } from './content'
import { stampStyle, useReplay } from './fx'

const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`

// ------------------------------------------------------------------------------
// one final price, four baselines: the saving procurement can report changes
// ------------------------------------------------------------------------------
type Base = 'first' | 'bids' | 'budget' | 'last'

const FINAL = 110_400
const SCALE = 125_000
const BASES: Record<Base, { label: string; value: number; note: string }> = {
  first: {
    label: 'Your first quote',
    value: DEAL.firstQuote,
    note: 'The easiest saving to show. Some teams count exactly this: Minnesota’s state procurement office compares the original price with the negotiated one.',
  },
  bids: {
    label: 'Average of other bids',
    value: 114_000,
    note: 'Harder to inflate. If this is their rule, a padded first quote buys you nothing; a clear reason for your price matters more.',
  },
  budget: {
    label: 'Their budget line',
    value: 112_000,
    note: 'A thin saving. Ask whether the budget can move before you cut, and offer a smaller first phase that fits it.',
  },
  last: {
    label: 'Price paid last time',
    value: 105_000,
    note: 'No saving at all: you replace a cheaper supplier. Make the case on total cost over the term, or on scope they do not have today.',
  },
}

export function SavingsBaseline() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [base, setBase] = useState<Base>('first')
  const live = useReplay(inView, base)
  const b = BASES[base]
  const diff = b.value - FINAL
  const saving = diff > 0
  const bars = [
    { label: b.label, value: b.value, fill: 'bg-sky' },
    { label: 'Price you agreed', value: FINAL, fill: 'bg-butter' },
  ]

  return (
    <Figure
      title="Same final price, four baselines. Tap one to see what procurement can report"
      caption="Example deal: a $120,000 first quote settled at $110,400. The other three baselines are example inputs. The four kinds of baseline are the options VendorFinder lists for verifying savings."
      source="VendorFinder, Measuring Procurement Performance (December 2026); NASPO, An Introduction to Key Performance Indicators (June 2025)."
    >
      <div ref={ref}>
        <Segmented<Base>
          label="Baseline the buyer measures against"
          value={base}
          onChange={setBase}
          options={(Object.keys(BASES) as Base[]).map((k) => ({ value: k, label: BASES[k].label }))}
        />
        <div className="mt-5 space-y-3">
          {bars.map((bar, i) => (
            <div key={bar.label}>
              <div className="mb-1 flex items-baseline justify-between gap-3 text-[13px]">
                <span className="text-ink-2">{bar.label}</span>
                <span className="font-mono font-semibold text-ink">{usd(bar.value)}</span>
              </div>
              <div className="h-5 border-2 border-ink bg-paper">
                <div
                  className={`h-full border-r-2 border-ink transition-[width] duration-700 ease-out motion-reduce:transition-none ${bar.fill}`}
                  style={{ width: live ? `${(bar.value / SCALE) * 100}%` : '0%', transitionDelay: `${i * 200}ms` }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
          <p className="text-[13px] text-ink-2">
            {saving ? 'Reportable saving: ' : 'Change against this baseline: '}
            <span className={`font-mono text-xl font-bold ${saving ? 'text-ink' : 'text-stamp-red'}`}>
              {saving ? '' : '+'}
              <CountUp value={Math.abs(diff)} start={inView} format={usd} durationMs={600} />
            </span>
            <span className="ml-1 font-mono text-[12px] text-ink-2">({((Math.abs(diff) / b.value) * 100).toFixed(1)}%)</span>
          </p>
          <span key={base} className={`tl-stamp ${saving ? 'text-stamp-green' : 'text-stamp-red'}`} style={stampStyle(live, 0.8, '-4deg')}>
            {saving ? 'Counts as a saving' : 'No saving'}
          </span>
        </div>
        <p className="mt-3 border-l-4 border-ink pl-3 text-[13.5px] leading-snug text-ink">{b.note}</p>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// payment terms calculator: what longer terms cost you, as money and as a discount
// ------------------------------------------------------------------------------
export function PaymentTermsCalc() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [value, setValue] = useState(DEAL.firstQuote)
  const [terms, setTerms] = useState(90)
  const [rate, setRate] = useState(DEAL.costOfCapital * 100)
  const extraDays = terms - DEAL.baseTermsDays
  const cost = (value * (rate / 100) * extraDays) / 365
  const asDiscount = (cost / value) * 100
  const marks = [0, 30, 60, 90, 120]

  return (
    <Figure
      title="What longer payment terms cost you each year, and the discount that equals"
      caption="Example inputs; change them to your own. Cost = contract value × cost of capital × extra days ÷ 365, against net 30. It ignores late payment, which makes longer terms cost more."
      source="Formula only. Context: Atradius Payment Practices Barometer, US 2025 (survey of 240 companies, mid-2025)."
    >
      <div ref={ref}>
        <div className="grid gap-4 sm:grid-cols-3">
          <SliderField label="Contract value a year" value={value} min={20_000} max={500_000} step={5_000} onChange={setValue} format={usd} />
          <SliderField label="Terms they ask for" value={terms} min={30} max={120} step={15} onChange={setTerms} format={(n) => `Net ${n}`} />
          <SliderField label="Your cost of capital" value={rate} min={4} max={15} step={1} onChange={setRate} format={(n) => `${n}%`} />
        </div>

        <div className="mt-6">
          <div className="relative h-8 border-2 border-ink bg-paper">
            <div className="absolute inset-y-0 left-0 border-r-2 border-ink bg-mint" style={{ width: `${(DEAL.baseTermsDays / 120) * 100}%` }} />
            <div
              className="absolute inset-y-0 border-r-2 border-ink bg-peach transition-[width] duration-500 ease-out motion-reduce:transition-none"
              style={{ left: `${(DEAL.baseTermsDays / 120) * 100}%`, width: inView ? `${(extraDays / 120) * 100}%` : '0%' }}
            />
            <span className="tl-mono absolute left-2 top-1/2 -translate-y-1/2 text-[10px] font-bold text-ink">Net 30</span>
          </div>
          <div className="relative mt-1 h-4">
            {marks.map((m) => (
              <span
                key={m}
                className={`absolute whitespace-nowrap font-mono text-[10px] text-ink-2 ${m === 0 ? '' : m === 120 ? '-translate-x-full' : '-translate-x-1/2'}`}
                style={{ left: `${(m / 120) * 100}%` }}
              >
                {m === 0 ? 'Invoice' : `Day ${m}`}
              </span>
            ))}
          </div>
          <p className="mt-2 text-[12.5px] text-ink-2">
            Peach: <span className="font-semibold text-ink">{extraDays} extra days</span> your cash sits with the buyer.
          </p>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="border-2 border-ink bg-sheet p-3 shadow-[5px_5px_0_var(--color-ink)]">
            <p className="tl-mono text-[10.5px] font-semibold text-ink-2">Cost to you, per year</p>
            <p className="font-mono text-2xl font-bold text-ink">
              <CountUp value={cost} start={inView} format={usd} durationMs={500} />
            </p>
          </div>
          <div className="border-2 border-ink bg-butter p-3">
            <p className="tl-mono text-[10.5px] font-semibold text-ink-2">Same as a discount of</p>
            <p className="font-mono text-2xl font-bold text-ink">
              <CountUp value={asDiscount} start={inView} format={(n) => `${n.toFixed(1)}%`} durationMs={500} />
            </p>
          </div>
        </div>
      </div>
    </Figure>
  )
}
