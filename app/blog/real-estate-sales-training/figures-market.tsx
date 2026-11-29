'use client'

import { useState } from 'react'
import { AnimatedBars, type BarItem, CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// how buyers found their agent (NAR 2025 Profile, Exhibits 4-6 and 4-8)
// ------------------------------------------------------------------------------
type Buyer = 'all' | 'first' | 'repeat'

const FOUND: { label: string; all: number; first: number; repeat: number }[] = [
  { label: 'Referred by a friend, neighbor or relative', all: 43, first: 49, repeat: 41 },
  { label: 'Used the agent before', all: 15, first: 3, repeat: 18 },
  { label: 'Asked about a property seen online', all: 7, first: 7, repeat: 7 },
  { label: 'Referred by another agent', all: 7, first: 8, repeat: 6 },
  { label: 'Agent’s website', all: 6, first: 7, repeat: 5 },
  { label: 'Met at an open house', all: 5, first: 6, repeat: 5 },
  { label: 'Agent contacted them first', all: 4, first: 4, repeat: 4 },
]

const ONE_AGENT: Record<Buyer, number> = { all: 74, first: 67, repeat: 76 }

export function ReferralFigure() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [who, setWho] = useState<Buyer>('all')
  const items: BarItem[] = FOUND.map((f, i) => ({ label: f.label, value: f[who], highlight: i === 0 }))

  return (
    <Figure
      title="How buyers found the agent they bought with, and how many agents they interviewed"
      caption="Share of buyers who purchased in the 12 months ending June 2025. Smaller sources (signs, social media, relocation companies) are left out, so bars do not sum to 100."
      source="National Association of REALTORS, 2025 Profile of Home Buyers and Sellers (November 2025), Exhibits 4-6 and 4-8."
    >
      <div ref={ref}>
        <div className="mb-5">
          <Segmented<Buyer>
            label="Buyer type"
            value={who}
            onChange={setWho}
            options={[
              { value: 'all', label: 'All buyers' },
              { value: 'first', label: 'First-time' },
              { value: 'repeat', label: 'Repeat' },
            ]}
          />
        </div>
        <div className="grid gap-6 md:grid-cols-[1.6fr_1fr]">
          <AnimatedBars items={items} format="pct" max={50} />
          <div className="flex flex-col justify-center border-2 border-ink bg-butter p-4 shadow-[5px_5px_0_var(--color-ink)]">
            <p className="tl-mono text-[10.5px] font-semibold text-ink-2">Interviewed only one agent</p>
            <CountUp
              value={ONE_AGENT[who]}
              start={inView}
              format={(n) => `${Math.round(n)}%`}
              className="block font-mono text-5xl font-bold text-ink"
            />
            <p className="mt-2 text-[13px] leading-snug text-ink">
              For most buyers the first real conversation is the whole interview. There is no second round to
              recover in.
            </p>
          </div>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// first-year cost of published programs
// ------------------------------------------------------------------------------
type Tier = 'content' | 'coaching'

const PROGRAMS: Record<Tier, BarItem[]> = {
  content: [
    { label: 'Ninja You video membership', value: 200, note: '$199.99 a year' },
    { label: 'Sell It membership (Serhant)', value: 299, note: '$24.92 a month' },
    { label: 'Buffini 100 Days to Greatness', value: 495, note: 'One-time list price' },
    { label: 'Mike Ferry Listing Presentation course', value: 700, note: '8 sessions' },
    { label: 'Mike Ferry New Agent course', value: 885, note: '3 months' },
    { label: 'Tom Ferry Pivot group training', value: 1188, note: '$99 a month' },
  ],
  coaching: [
    { label: 'Tom Ferry Core', value: 8988, note: '24 private sessions a year' },
    { label: 'Tom Ferry Elite', value: 15588, note: '48 private sessions a year' },
    { label: 'Sell It PRO Coaching', value: 18000, note: '$1,500 a month' },
  ],
}

export function ProgramCostFigure() {
  const [tier, setTier] = useState<Tier>('content')

  return (
    <Figure
      title="First-year cost of published real estate training, by what you are buying"
      caption="Monthly plans are counted as 12 monthly payments, except Ninja You, shown at its annual price; annual billing is cheaper for some plans. Fixed-length courses are shown at their full price. Bars rescale when you switch views, because one year of one-to-one coaching costs more than every course in the first view combined."
      source="Vendor pricing pages read November 2026 (Tom Ferry, Sell It, Mike Ferry Organization, Buffini & Company); Ninja You via Jamil Academy (September 2026)."
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Segmented<Tier>
          label="Program type"
          value={tier}
          onChange={setTier}
          options={[
            { value: 'content', label: 'Courses and groups' },
            { value: 'coaching', label: 'One-to-one coaching' },
          ]}
        />
        <p className="tl-mono text-[10.5px] text-ink-2">{tier === 'content' ? 'You buy content' : 'You buy a person'}</p>
      </div>
      <AnimatedBars key={tier} items={PROGRAMS[tier]} format="usd" />
    </Figure>
  )
}
