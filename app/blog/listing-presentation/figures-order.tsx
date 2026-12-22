'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// deck first vs seller first: the same 45 minutes in a different order
// ------------------------------------------------------------------------------
type Mode = 'deck' | 'seller'
type Who = 'seller' | 'both' | 'agent'
type Block = { label: string; min: number; who: Who }
type Plan = { blocks: Block[]; price: number; fee: number }

const TOTAL = 45
const FILL: Record<Who, string> = { seller: 'bg-butter', both: 'bg-mint', agent: 'bg-sky' }
// Share of each segment the seller is assumed to talk; used only for the example meter.
const SELLER_SHARE: Record<Who, number> = { seller: 0.75, both: 0.5, agent: 0.1 }

const PLANS: Record<Mode, Plan> = {
  deck: {
    blocks: [
      { label: 'About me and my company', min: 10, who: 'agent' },
      { label: 'Market statistics', min: 8, who: 'agent' },
      { label: 'Comps and the price', min: 10, who: 'agent' },
      { label: 'Marketing plan', min: 10, who: 'agent' },
      { label: 'Commission and signing', min: 7, who: 'agent' },
      { label: '', min: 0, who: 'agent' },
    ],
    price: 27,
    fee: 39,
  },
  seller: {
    blocks: [
      { label: 'Tour and four questions', min: 12, who: 'seller' },
      { label: 'Comps and a price range', min: 10, who: 'both' },
      { label: 'Net sheet at three prices', min: 6, who: 'both' },
      { label: 'Marketing plan, week one', min: 7, who: 'agent' },
      { label: 'Terms and the agreement', min: 7, who: 'both' },
      { label: 'Their decision', min: 3, who: 'seller' },
    ],
    price: 18,
    fee: 24,
  },
}

const sellerTalk = (p: Plan) => Math.round((p.blocks.reduce((s, b) => s + b.min * SELLER_SHARE[b.who], 0) / TOTAL) * 100)
const left = (min: number) => `${(min / TOTAL) * 100}%`

export function OrderToggle() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [mode, setMode] = useState<Mode>('deck')
  const plan = PLANS[mode]
  const lastBlock = plan.blocks.reduce((last, b, i) => (b.min > 0 ? i : last), 0)
  let start = 0

  return (
    <Figure
      title="Same 45 minutes, two orders: where the price and the fee come up, and who talks"
      caption="Example plans, ours. The talk meter assumes the seller speaks three quarters of their own segments, half of the shared ones and a tenth of the agent’s; time your own rehearsal to get a real number."
    >
      <div ref={ref}>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Mode>
            label="Order"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'deck', label: 'Deck first' },
              { value: 'seller', label: 'Seller first' },
            ]}
          />
          <p className="text-sm text-ink-2">
            Seller talking, example:{' '}
            <CountUp value={inView ? sellerTalk(plan) : 0} start={inView} className="font-mono text-lg font-bold text-ink" />%
          </p>
        </div>
        <div className="relative mt-16">
          {[
            { at: plan.price, label: 'Price said', fill: 'bg-butter', stem: 'h-8' },
            { at: plan.fee, label: 'Fee said', fill: 'bg-peach', stem: 'h-2' },
          ].map((m) => (
            <div
              key={m.label}
              className="absolute bottom-full -translate-x-1/2 transition-[left] duration-700 ease-out"
              style={{ left: inView ? left(m.at) : '0%' }}
            >
              <span className={`tl-mono block whitespace-nowrap border-2 border-ink px-1 py-0.5 text-[9.5px] font-bold text-ink ${m.fill}`}>
                {m.label} · min {m.at}
              </span>
              <span className={`mx-auto block w-0.5 bg-ink ${m.stem}`} />
            </div>
          ))}
          <div className="flex h-8 border-2 border-ink bg-paper">
            {plan.blocks.map((b, i) => (
              <div
                key={i}
                className={`h-full transition-[width] duration-700 ease-out motion-reduce:transition-none ${FILL[b.who]} ${
                  i < lastBlock ? 'border-r-2 border-ink' : ''
                }`}
                style={{ width: inView ? left(b.min) : '0%' }}
              />
            ))}
          </div>
        </div>
        <ol className="mt-4 grid gap-1.5 text-[13.5px] sm:grid-cols-2">
          {plan.blocks
            .filter((b) => b.min > 0)
            .map((b) => {
              const from = start
              start += b.min
              return (
                <li key={`${mode}-${b.label}`} className="blog-fade-up flex items-center gap-2 text-ink">
                  <span className={`h-3 w-3 shrink-0 border-2 border-ink ${FILL[b.who]}`} />
                  <span className="tl-mono w-16 shrink-0 text-[10.5px] text-ink-2">
                    {from} to {from + b.min}
                  </span>
                  {b.label}
                </li>
              )
            })}
        </ol>
        <p className="tl-mono mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[10.5px] font-semibold text-ink">
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 border-2 border-ink bg-butter" />
            Seller talks most
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 border-2 border-ink bg-mint" />
            Back and forth
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 border-2 border-ink bg-sky" />
            Agent talks most
          </span>
        </p>
      </div>
    </Figure>
  )
}
