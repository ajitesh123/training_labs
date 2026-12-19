'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// gap finder: what you hear on calls -> the kind of program to shortlist
// ------------------------------------------------------------------------------
type Gap = 'meetings' | 'discovery' | 'stall' | 'price' | 'managers'

type GapInfo = {
  label: string
  hear: string
  buy: string
  examples: string
  skip: string
}

// Example prices as listed in PitchMonster's directory (checked 15 December 2026).
const GAPS: Record<Gap, GapInfo> = {
  meetings: {
    label: 'Too few meetings',
    hear: 'Reps pitch in the first twenty seconds, and most calls end at the first brush-off.',
    buy: 'A prospecting or cold-calling program',
    examples: 'Sales Gravy’s Fanatical Prospecting (free, $50 or $97 a month, or $899 a year); JB Sales’ Filling the Funnel ($497 a year, PRO)',
    skip: 'A full methodology rollout. The problem happens before there is a deal to qualify.',
  },
  discovery: {
    label: 'Shallow discovery',
    hear: 'Three questions, then the demo. The buyer’s problem is never said out loud.',
    buy: 'A questioning method',
    examples: 'SPIN Selling from Huthwaite (price not published); Gap Selling’s Gap Plus ($59 a month, 12-month minimum)',
    skip: 'Negotiation training. Deals that were never qualified do not need better closing.',
  },
  stall: {
    label: 'Deals stall',
    hear: 'No dated next step, one contact at the buyer, and “they’re still thinking about it.”',
    buy: 'A qualification framework',
    examples: 'MEDDIC Academy ($297 full course); Force Management’s Command of the Message (price not published)',
    skip: 'More prospecting. A fuller pipeline of stalled deals is still stalled.',
  },
  price: {
    label: 'Late discounting',
    hear: 'The rep offers a discount before the buyer has asked for one.',
    buy: 'A negotiation program',
    examples: 'The Black Swan Group (self-paced, $59.99 a month); KARRASS Effective Negotiating (from $839 a seat)',
    skip: 'A presentation-skills workshop. The slides are not where the margin goes.',
  },
  managers: {
    label: 'No coaching',
    hear: 'Pipeline reviews every week, call reviews never.',
    buy: 'A manager coaching program',
    examples: 'RAIN Sales Coaching ($199 a month); Force Management’s Front-Line Manager Leadership Training (price not published)',
    skip: 'Another rep workshop. Without a coach, the last one already faded.',
  },
}

export function GapFinder() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [gap, setGap] = useState<Gap>('discovery')
  const live = useReplay(inView, gap)
  const g = GAPS[gap]
  const rows = [
    { k: 'What you hear on ten calls', v: g.hear, fill: 'bg-paper' },
    { k: 'Shortlist', v: g.buy, fill: 'bg-mint' },
    { k: 'Examples, as priced in December 2026', v: g.examples, fill: 'bg-sheet' },
    { k: 'Skip for now', v: g.skip, fill: 'bg-peach' },
  ]

  return (
    <Figure
      title="Pick what is breaking on your calls; see which kind of program to shortlist"
      caption="Examples are named to show the kind of program, not as recommendations; prices as listed in PitchMonster’s directory. Most programs teach more than one thing, so check the syllabus against your gap."
      source="PitchMonster, Sales Training Programs: 51 Compared, checked 15 December 2026."
    >
      <div ref={ref}>
        <Segmented<Gap>
          label="What is breaking"
          value={gap}
          onChange={setGap}
          options={(Object.keys(GAPS) as Gap[]).map((k) => ({ value: k, label: GAPS[k].label }))}
        />
        <div className="mt-4 space-y-2">
          {rows.map((r, i) => (
            <div key={r.k} className={`grid gap-1 border-2 border-ink p-3 sm:grid-cols-[180px_1fr] sm:gap-4 ${r.fill}`}>
              <p className="tl-mono text-[10.5px] font-semibold text-ink-2">{r.k}</p>
              <p className="text-[14px] leading-snug text-ink" style={printStyle(live, i * 0.3)}>
                {r.v}
              </p>
            </div>
          ))}
        </div>
        <span className="tl-stamp mt-4 text-stamp-green" style={stampStyle(live, 1.4, '-3deg')}>
          Shortlist: one kind
        </span>
      </div>
    </Figure>
  )
}
