'use client'

import { Figure, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// what moved when people were monitored: performance stays on the line
// ------------------------------------------------------------------------------
const ROWS = [
  { label: 'How well they worked', r: -0.01, read: 'No change', fill: 'bg-sky' },
  { label: 'Stress', r: 0.16, read: 'Up a little', fill: 'bg-butter' },
  { label: 'Feeling their privacy was invaded', r: 0.28, read: 'Up more', fill: 'bg-peach' },
]
const SCALE = 0.3

export function WatchedBars() {
  const { ref, inView } = useInView<HTMLDivElement>(0.4)
  return (
    <Figure
      title="What moved when people were watched at work"
      caption="Corrected correlations with being electronically monitored, where 0 is no link and 1 is a perfect one. These are small to moderate, and the studies cover many kinds of monitoring, not roleplay tools."
      source="Ravid and others, Personnel Psychology, 2023. The whole review covers 94 samples and 23,461 people."
    >
      <div ref={ref} className="space-y-4">
        {ROWS.map((row, i) => (
          <div key={row.label}>
            <p className="flex items-baseline justify-between gap-3 text-[15.5px]">
              <span className="font-semibold text-ink">{row.label}</span>
              <span className={`font-mono text-[15px] font-bold text-ink transition-opacity duration-500 ${inView ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: `${500 + i * 350}ms` }}>
                {row.read} ({row.r.toFixed(2).replace('-', '−')})
              </span>
            </p>
            <div className="mt-1 h-8 border-2 border-ink bg-paper">
              <div
                className={`h-full border-r-[3px] border-ink transition-[width] duration-1000 ease-out motion-reduce:transition-none ${row.fill}`}
                style={{ width: inView ? `${Math.max((Math.abs(row.r) / SCALE) * 100, 0.8)}%` : '0%', transitionDelay: `${i * 350}ms` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Figure>
  )
}
