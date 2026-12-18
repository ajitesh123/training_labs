'use client'

import { useState } from 'react'
import { AnimatedBars, type BarItem, Figure, Segmented } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// what employers hear vs what they use (iSpring 2026)
// ------------------------------------------------------------------------------
type View = 'heard' | 'used'

const DATA: Record<View, { items: BarItem[]; note: string }> = {
  heard: {
    items: [
      { label: '“I’m too busy to learn”', value: 81, highlight: true },
      { label: '“I already know this”', value: 32 },
    ],
    note: 'Share of employers who hear each explanation when staff skip training.',
  },
  used: {
    items: [
      { label: 'Certificates of completion', value: 40, highlight: true },
      { label: 'One-to-one talks', value: 21 },
      { label: 'Leaderboards', value: 18 },
      { label: 'Gifts', value: 10 },
      { label: 'Penalties or reprimands', value: 8 },
    ],
    note: 'Share of employers using each way to motivate staff to learn.',
  },
}

export function HeardVsUsed() {
  const [view, setView] = useState<View>('heard')
  const d = DATA[view]
  return (
    <Figure
      title="The top excuse is time. The top fix is a certificate."
      caption="Multiple answers were allowed, so shares do not add to 100%. Respondents were training, HR and L&D professionals who follow iSpring on social media, 78% in the US and Canada, so this is a picture of what employers report, not a random sample."
      source="iSpring, “Employee Resistance to Training” (published April 2026, updated September 2026)."
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Segmented<View>
          label="Survey question"
          value={view}
          onChange={setView}
          options={[
            { value: 'heard', label: 'What employers hear' },
            { value: 'used', label: 'What employers use' },
          ]}
        />
      </div>
      <AnimatedBars key={view} items={d.items} format="pct" max={100} />
      <p className="mt-4 text-[13px] text-ink-2">{d.note}</p>
      <p className="mt-4 border-2 border-ink bg-butter px-3 py-2 text-[15px] font-semibold leading-snug text-ink">
        A certificate is a reward at the end. It does not give anyone an hour in the middle of the week.
      </p>
    </Figure>
  )
}
