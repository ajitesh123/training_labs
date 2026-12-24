'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// the written buyer agreement: what it must say, what bends, when it is needed
// ------------------------------------------------------------------------------
type View = 'must' | 'bend' | 'when'
type Item = { text: string; stamp: string; good: boolean }

const VIEWS: Record<View, { asks: string; script: string; items: Item[] }> = {
  must: {
    asks: '“What exactly am I signing?”',
    script: 'Answers script 9',
    items: [
      { text: 'The amount or rate the agent will be paid, or how it will be worked out, stated clearly', stamp: 'Required', good: true },
      { text: 'A defined figure, such as $0, a flat fee, a percent or an hourly rate; not open-ended, not a range', stamp: 'Required', good: true },
      { text: 'The agent may not take more, from any source, than the amount agreed with the buyer', stamp: 'Required', good: true },
      { text: 'A clear statement that fees are fully negotiable and not set by law', stamp: 'Required', good: true },
    ],
  },
  bend: {
    asks: '“I don’t want to be locked in.”',
    script: 'Answers scripts 10 and 11',
    items: [
      { text: 'The services the agent will provide', stamp: 'Negotiable', good: true },
      { text: 'How long the agreement lasts', stamp: 'Negotiable', good: true },
      { text: 'How much the agent is paid, including $0', stamp: 'Negotiable', good: true },
      { text: 'Asking the seller to pay the buyer’s agent, in the purchase agreement', stamp: 'Allowed', good: true },
      { text: 'How to change or exit the agreement', stamp: 'Varies by state', good: false },
    ],
  },
  when: {
    asks: '“Do I have to sign just to look?”',
    script: 'Answers script 9',
    items: [
      { text: 'Touring a home with the agent in person', stamp: 'Needed first', good: false },
      { text: 'A live virtual tour with the agent', stamp: 'Needed first', good: false },
      { text: 'Visiting an open house on your own', stamp: 'Not needed', good: true },
      { text: 'Asking an agent about their services', stamp: 'Not needed', good: true },
    ],
  },
}

export function BuyerAgreementCheck() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [view, setView] = useState<View>('must')
  const live = useReplay(inView, view)
  const v = VIEWS[view]

  return (
    <Figure
      title="The written buyer agreement, in three questions buyers ask"
      caption="Summary of NAR’s consumer guidance for agents who use an MLS; the wording is ours. Script numbers refer to the buyer scripts in this section. Check your state’s rules and your brokerage’s form."
      source="NAR, What the NAR Settlement Means for Home Buyers and Sellers (May 2024); Consumer Guide to Written Buyer Agreements (September 2024); Consumer Guide to Negotiating Written Buyer Agreements (September 2024)."
    >
      <div ref={ref}>
        <div className="mb-4">
          <Segmented<View>
            label="Buyer question"
            value={view}
            onChange={setView}
            options={[
              { value: 'must', label: 'What it must say' },
              { value: 'bend', label: 'What can change' },
              { value: 'when', label: 'When it is needed' },
            ]}
          />
        </div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-2 border-ink bg-mint px-3 py-2">
          <p className="text-[15px] font-semibold text-ink" style={printStyle(live, 0)}>
            Buyer: {v.asks}
          </p>
          <span className="tl-mono text-[10px] font-bold text-ink-2">{v.script}</span>
        </div>
        <ul className="space-y-2">
          {v.items.map((it, i) => (
            <li key={it.text} className="grid gap-2 border-2 border-ink bg-sheet p-2.5 sm:grid-cols-[1fr_auto] sm:items-center">
              <p className="text-[13.5px] leading-snug text-ink" style={printStyle(live, 0.35 + i * 0.3)}>
                {it.text}
              </p>
              <span
                className={`tl-stamp justify-self-start sm:justify-self-end ${it.good ? 'text-stamp-green' : 'text-stamp-red'}`}
                style={stampStyle(live, 0.75 + i * 0.3, i % 2 ? '4deg' : '-4deg')}
              >
                {it.stamp}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Figure>
  )
}
