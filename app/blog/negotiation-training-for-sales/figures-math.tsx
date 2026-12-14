'use client'

import { useState } from 'react'
import { CountUp, Figure, SliderField, StackedBar, formatNumber, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// what a discount takes out of gross profit
// ------------------------------------------------------------------------------
const usd = (n: number) => formatNumber(n, 'usd')
const pct = (n: number) => `${n}%`

export function DiscountMath() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const [price, setPrice] = useState(60000)
  const [margin, setMargin] = useState(60)
  const [off, setOff] = useState(20)

  const cost = price * (1 - margin / 100)
  const given = price * (off / 100)
  const kept = Math.max(price - cost - given, 0)
  const gone = Math.min((off / margin) * 100, 100)
  const deals = off < margin ? Math.ceil((10 * margin) / (margin - off) - 1e-9) : null

  return (
    <Figure
      title="What the discount is really taken out of"
      caption="The starting numbers are an example. Gross margin here means price minus the cost of delivering what you sold. It leaves out commission and overhead."
    >
      <div ref={ref} className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-3">
          <SliderField label="List price" value={price} min={5000} max={200000} step={5000} onChange={setPrice} format={usd} />
          <SliderField label="Gross margin" value={margin} min={20} max={90} step={5} onChange={setMargin} format={pct} />
          <SliderField label="Discount" value={off} min={1} max={40} step={1} onChange={setOff} format={pct} />
        </div>
        <StackedBar
          start={inView}
          format={usd}
          scaleMax={Math.max(price, cost + given)}
          segments={[
            { label: 'Cost, unchanged', value: cost, colorClass: 'bg-sky-soft' },
            { label: 'Profit you keep', value: kept, colorClass: 'bg-mint' },
            { label: 'Given away', value: given, colorClass: 'bg-peach' },
          ]}
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="border-2 border-ink bg-butter p-4 shadow-[5px_5px_0_var(--color-ink)]">
            <p className="tl-mono text-[10.5px] font-semibold text-ink">Share of the profit gone</p>
            <p className="mt-1 font-mono text-[40px] font-bold leading-none text-ink">
              <CountUp value={gone} start={inView} durationMs={600} format={(n) => `${Math.round(n)}%`} />
            </p>
            <p className="mt-2 text-[13.5px] leading-snug text-ink">from a {off}% discount</p>
          </div>
          <div className="border-2 border-ink bg-paper p-4">
            <p className="tl-mono text-[10.5px] font-semibold text-ink-2">To earn what 10 full-price deals earn</p>
            <p className="mt-1 font-mono text-[40px] font-bold leading-none text-ink">
              {deals === null ? 'Never' : <CountUp value={deals} start={inView} durationMs={600} />}
            </p>
            <p className="mt-2 text-[13.5px] leading-snug text-ink-2">
              {deals === null ? 'Each deal now makes no profit at all' : 'deals at this price'}
            </p>
          </div>
        </div>
      </div>
    </Figure>
  )
}
