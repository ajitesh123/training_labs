'use client'

import { useState } from 'react'
import { AnimatedBars, Figure, Segmented } from '@/components/blog/figures'
import { SELLER_DATA } from './content'

// ------------------------------------------------------------------------------
// how sellers choose: three views of NAR's 2026 seller survey
// ------------------------------------------------------------------------------
type View = keyof typeof SELLER_DATA

const VIEWS: { value: View; label: string; title: string; takeaway: string }[] = [
  {
    value: 'agents',
    label: 'Agents contacted',
    title: 'How many agents sellers contacted before choosing one',
    takeaway: 'Four in five sellers called no second agent. The presentation usually confirms a choice already half made.',
  },
  {
    value: 'decided',
    label: 'What decided it',
    title: 'The most important factor in choosing a listing agent',
    takeaway: 'Reputation and honesty decide it. Commission was the deciding factor for 4%.',
  },
  {
    value: 'wanted',
    label: 'What they want',
    title: 'What sellers most want from their agent',
    takeaway: 'Marketing and pricing tie at the top. Spend your minutes there, not on your biography.',
  },
]

export function SellerChoiceFigure() {
  const [view, setView] = useState<View>('agents')
  const v = VIEWS.find((x) => x.value === view) ?? VIEWS[0]

  return (
    <Figure
      title="How sellers choose a listing agent, in three views"
      caption="Percent of recent sellers who sold with an agent between July 2025 and June 2026; each view is a separate survey question. In the last two views, answers under 3% and “other” are left out."
      source="NAR, 2026 Profile of Home Buyers and Sellers (November 2026), exhibits 7-3, 7-6 and 7-7."
    >
      <div className="mb-5">
        <Segmented<View> label="Survey question" value={view} onChange={setView} options={VIEWS.map(({ value, label }) => ({ value, label }))} />
      </div>
      <p className="tl-mono mb-4 text-[11px] font-semibold text-ink-2">{v.title}</p>
      <AnimatedBars key={view} format="pct" max={view === 'agents' ? 80 : 35} items={SELLER_DATA[view]} />
      <p key={`t-${view}`} className="blog-fade-up mt-5 border-l-4 border-ink bg-paper px-3 py-2 text-[14.5px] font-medium text-ink">
        {v.takeaway}
      </p>
    </Figure>
  )
}
