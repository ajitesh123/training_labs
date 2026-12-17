'use client'

import { Figure, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// what moved when people were monitored, on the full scale from no link to perfect
// ------------------------------------------------------------------------------
const ROWS = [
  { label: 'How well they worked', r: 0.01, shown: '-0.01', read: 'No change', fill: 'bg-sky' },
  { label: 'Stress', r: 0.16, shown: '0.16', read: 'Up a little', fill: 'bg-butter' },
  { label: 'Feeling that privacy was invaded', r: 0.28, shown: '0.28', read: 'Up more', fill: 'bg-peach' },
]

export function WatchedBars() {
  const { ref, inView } = useInView<HTMLDivElement>(0.4)
  return (
    <Figure
      title="What moved when people were watched at work"
      caption="Corrected correlations with being electronically monitored. These are small to moderate, and the studies cover many kinds of monitoring, not roleplay tools."
      source="Ravid and others, Personnel Psychology, 2023. The whole review covers 94 samples and 23,461 people."
    >
      <div ref={ref} className="space-y-4">
        {ROWS.map((row, i) => (
          <div key={row.label}>
            <p className="flex items-baseline justify-between gap-3 text-[15.5px] font-semibold text-ink">
              {row.label}
              <span className="font-mono font-bold">{row.shown}</span>
            </p>
            <div className="mt-1 flex h-9 items-center border-2 border-ink bg-paper">
              <div
                className={`h-full border-r-[3px] border-ink transition-[width] duration-1000 ease-out motion-reduce:transition-none ${row.fill}`}
                style={{ width: inView ? `${row.r * 100}%` : '0%', transitionDelay: `${i * 350}ms` }}
              />
              <span
                className={`pl-2.5 text-[15px] font-semibold text-ink transition-opacity duration-500 ${inView ? 'opacity-100' : 'opacity-0'}`}
                style={{ transitionDelay: `${700 + i * 350}ms` }}
              >
                {row.read}
              </span>
            </div>
          </div>
        ))}
        <p aria-hidden className="flex justify-between font-mono text-[13px] font-semibold text-ink">
          <span>0, no link</span>
          <span>1, perfect link</span>
        </p>
      </div>
    </Figure>
  )
}
