'use client'

import { useState } from 'react'
import { CountUp, Figure, SliderField, StackedBar, useInView } from '@/components/blog/figures'
import { MEDIAN_AGENT_SALE } from './content'

// ------------------------------------------------------------------------------
// net sheet: what the seller keeps, so the fee is discussed next to the price
// ------------------------------------------------------------------------------
const usd = (n: number) => `${n < 0 ? '-' : ''}$${Math.abs(Math.round(n)).toLocaleString('en-US')}`
const pct = (n: number) => `${n.toFixed(2).replace(/\.?0+$/, '')}%`

type Inputs = { price: number; fee: number; buyerAgent: number; payoff: number; other: number }

function netAt(i: Inputs, price: number) {
  const fee = (price * i.fee) / 100
  const buyerAgent = (price * i.buyerAgent) / 100
  const other = (price * i.other) / 100
  return { fee, buyerAgent, other, net: price - i.payoff - fee - buyerAgent - other }
}

export function NetSheet() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [i, setI] = useState<Inputs>({ price: MEDIAN_AGENT_SALE, fee: 2.5, buyerAgent: 2, payoff: 250000, other: 1.5 })
  const set = (k: keyof Inputs) => (v: number) => setI((s) => ({ ...s, [k]: v }))
  const r = netAt(i, i.price)
  const halfPoint = i.price * 0.005
  const prices = [0.95, 1, 1.05].map((m) => Math.round((i.price * m) / 1000) * 1000)

  return (
    <Figure
      title="Net sheet: what the seller keeps at each fee and price"
      caption={`Example inputs, not typical rates. The default price is NAR’s median for agent-assisted sales in its 2026 Profile ($${MEDIAN_AGENT_SALE.toLocaleString('en-US')}). Whether to pay toward a buyer’s agent, and how much, is the seller’s choice. Other costs (title, transfer taxes, prorations) vary a lot by state; use your own estimate.`}
      source="NAR, Buyers, Sellers Rely on Agents More Than Ever (November 10, 2026); NAR settlement FAQs (October 2024)."
    >
      <div ref={ref} className="grid gap-6 md:grid-cols-[1fr_1.15fr]">
        <div className="space-y-4">
          <SliderField label="Sale price" value={i.price} min={250000} max={1000000} step={5000} onChange={set('price')} format={usd} />
          <SliderField label="Listing fee" value={i.fee} min={1} max={4} step={0.25} onChange={set('fee')} format={pct} />
          <SliderField
            label="Toward the buyer’s agent"
            value={i.buyerAgent}
            min={0}
            max={3}
            step={0.25}
            onChange={set('buyerAgent')}
            format={pct}
            hint="Only if the seller approves it"
          />
          <SliderField label="Mortgage payoff" value={i.payoff} min={0} max={800000} step={10000} onChange={set('payoff')} format={usd} />
          <SliderField label="Other closing costs" value={i.other} min={0} max={4} step={0.25} onChange={set('other')} format={pct} />
        </div>
        <div className="flex flex-col gap-4">
          <div className="border-2 border-ink bg-mint p-4 shadow-[5px_5px_0_var(--color-ink)]">
            <p className="tl-mono text-[10.5px] font-semibold text-ink-2">Seller keeps</p>
            <p className="font-mono text-3xl font-bold text-ink">
              <CountUp value={r.net} start={inView} format={usd} />
            </p>
            {r.net < 0 && <p className="mt-1 text-[13px] font-semibold text-stamp-red">The payoff and costs are more than the price.</p>}
          </div>
          <p className="tl-mono -mb-2 text-[10.5px] font-semibold text-ink-2">
            After the {usd(i.payoff)} mortgage: {usd(Math.max(i.price - i.payoff, 0))} to split
          </p>
          <StackedBar
            start={inView}
            format={usd}
            scaleMax={Math.max(i.price - i.payoff, 1)}
            legendCols={1}
            segments={[
              { label: 'Listing fee', value: r.fee, colorClass: 'bg-peach' },
              { label: 'Buyer’s agent', value: r.buyerAgent, colorClass: 'bg-butter' },
              { label: 'Other closing costs', value: r.other, colorClass: 'bg-sky' },
              { label: 'Seller keeps', value: Math.max(r.net, 0), colorClass: 'bg-mint' },
            ]}
          />
          <p className="border-l-4 border-ink bg-paper px-3 py-2 text-[13.5px] text-ink">
            At this price, every half point of fee is <strong className="font-mono">{usd(halfPoint)}</strong>. Say that number out loud
            before the seller has to ask.
          </p>
          <div className="grid grid-cols-3 gap-2">
            {prices.map((p) => (
              <div key={p} className={`border-2 border-ink p-2 text-center ${p === prices[1] ? 'bg-butter' : 'bg-paper'}`}>
                <p className="tl-mono text-[9.5px] font-semibold text-ink-2">Sells at {usd(p)}</p>
                <p className="font-mono text-[13px] font-bold text-ink">{usd(netAt(i, p).net)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Figure>
  )
}
