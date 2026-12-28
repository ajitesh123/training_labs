'use client'

import { useState } from 'react'
import { CountUp, Figure, SliderField, useInView } from '@/components/blog/figures'
import { stampStyle } from './fx'

// ------------------------------------------------------------------------------
// what a referral thank-you triggers under the SEC marketing rule
// ------------------------------------------------------------------------------
type Tier = 0 | 1 | 2

const TIERS: { title: string; stamp: string; color: string; fill: string; items: string[] }[] = [
  {
    title: 'No compensation',
    stamp: 'Thank freely',
    color: 'text-stamp-green',
    fill: 'bg-mint',
    items: ['A note or a call is not compensation', 'An unpaid referral a client makes on their own is not your advertisement under the rule'],
  },
  {
    title: 'Compensated testimonial, de minimis',
    stamp: 'Disclose',
    color: 'text-stamp-red',
    fill: 'bg-butter',
    items: [
      'Disclose clearly that a current client gave it and was compensated',
      'Disclose the material terms of the compensation and any conflicts',
      'Have a reasonable basis to believe it complies',
    ],
  },
  {
    title: 'Compensated testimonial, over $1,000',
    stamp: 'Written agreement',
    color: 'text-stamp-red',
    fill: 'bg-peach',
    items: [
      'Everything in the middle column',
      'A written agreement describing the activity and the pay',
      'A check that the client is not an ineligible person',
    ],
  },
]

const EXAMPLES = [
  { label: 'Handwritten note', value: 0 },
  { label: 'Lunch', value: 60 },
  { label: '$150 gift card', value: 150 },
  { label: 'A quarter’s fee waived', value: 1250 },
]

const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`
const tierOf = (v: number): Tier => (v === 0 ? 0 : v <= 1000 ? 1 : 2)

export function ThankYouMeter() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [value, setValue] = useState(150)
  const tier = tierOf(value)

  return (
    <Figure
      title="Thanking a client for a referral: what the value of the thanks triggers"
      caption="For SEC-registered investment advisers. The $1,000 de minimis limit is a total for that person over the preceding 12 months, cash and non-cash together. Example values are illustrative. State-registered advisers and broker-dealer representatives follow their own rules, so ask compliance before offering anything of value."
      source="17 CFR 275.206(4)-1, paragraphs (b) and (e)(1), (e)(2) and (e)(17); SEC small entity compliance guide on investment adviser marketing. Read December 2026."
    >
      <div ref={ref}>
        <div className="mb-3 flex flex-wrap gap-2">
          {EXAMPLES.map((e) => (
            <button
              key={e.label}
              type="button"
              onClick={() => setValue(e.value)}
              aria-pressed={value === e.value}
              className={`tl-mono cursor-pointer border-2 border-ink px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                value === e.value ? 'bg-ink text-sheet' : 'bg-sheet text-ink hover:bg-butter'
              }`}
            >
              {e.label}
            </button>
          ))}
        </div>
        <SliderField
          label="Value of thanks to this client in the last 12 months"
          value={value}
          min={0}
          max={2000}
          step={10}
          onChange={setValue}
          format={usd}
        />

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {TIERS.map((t, i) => {
            const active = i === tier
            return (
              <div
                key={t.title}
                className={`flex flex-col border-2 border-ink p-3 transition-all duration-300 ${
                  active ? `${t.fill} -translate-y-1 shadow-[5px_5px_0_var(--color-ink)]` : 'bg-paper opacity-60'
                }`}
              >
                <p className="tl-mono text-[10px] font-bold text-ink-2">{i === 0 ? '$0' : i === 1 ? '$1 to $1,000' : 'Over $1,000'}</p>
                <p className="mt-0.5 text-[13.5px] font-semibold leading-snug text-ink">{t.title}</p>
                <ul className="mt-2 flex-1 list-disc space-y-1 pl-4 text-[12px] leading-snug text-ink">
                  {t.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className={`mt-3 h-8 ${active ? '' : 'hidden sm:block'}`}>
                  {active && (
                    <span key={`${tier}`} className={`tl-stamp ${t.color}`} style={stampStyle(inView, 0.1, i === 0 ? '-4deg' : '4deg')}>
                      {t.stamp}
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <p className="mt-4 text-sm text-ink-2">
          This thank-you:{' '}
          <CountUp value={value} start={inView} format={usd} className="font-mono font-bold text-ink" />
          {tier === 0 ? ', which is not compensation.' : ', which is compensation for a testimonial.'}
        </p>
      </div>
    </Figure>
  )
}
