'use client'

import { useState } from 'react'
import { CountUp, Figure, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// 100 recent sellers, by how many times they cut the asking price (NAR 2026)
// ------------------------------------------------------------------------------
const BANDS = [
  { key: 'none', label: 'Never', pct: 58, fill: 'bg-mint' },
  { key: 'one', label: 'Once', pct: 22, fill: 'bg-butter' },
  { key: 'two', label: 'Twice', pct: 11, fill: 'bg-peach' },
  { key: 'three', label: '3 times', pct: 5, fill: 'bg-sky' },
  { key: 'four', label: '4 or more', pct: 4, fill: 'bg-ink' },
] as const

type Key = (typeof BANDS)[number]['key'] | 'all'

const SQUARES = BANDS.flatMap((b) => Array.from({ length: b.pct }, () => b))

export function PriceCutGrid() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [focus, setFocus] = useState<Key>('all')

  return (
    <Figure
      title="One hundred recent sellers, by how many times they cut the asking price"
      caption="Each square is one percent of sellers who sold between July 2025 and June 2026. Tap a band to pick it out. NAR also reports that the longer a home stayed on the market, the larger the discount from the listing price at sale."
      source="NAR, 2026 Profile of Home Buyers and Sellers (November 2026), Exhibits 6-19 and 6-21."
    >
      <div ref={ref} className="grid gap-5 sm:grid-cols-[1fr_0.8fr] sm:items-center">
        <div className="grid grid-cols-10 gap-1 border-2 border-ink bg-paper p-2" aria-label="Unit chart of price reductions">
          {SQUARES.map((b, i) => (
            <div
              key={i}
              className={`aspect-square border-[1.5px] border-ink transition-all duration-300 ${b.fill} ${
                !inView ? 'scale-50 opacity-0' : focus !== 'all' && focus !== b.key ? 'scale-90 opacity-20' : 'scale-100 opacity-100'
              }`}
              style={{ transitionDelay: inView && focus === 'all' ? `${i * 14}ms` : '0ms' }}
            />
          ))}
        </div>
        <div>
          <ul className="space-y-1.5">
            {BANDS.map((b) => (
              <li key={b.key}>
                <button
                  type="button"
                  onClick={() => setFocus(focus === b.key ? 'all' : b.key)}
                  aria-pressed={focus === b.key}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 border-2 border-ink px-2.5 py-1.5 text-left text-sm transition-colors ${
                    focus === b.key ? 'bg-butter shadow-[3px_3px_0_var(--color-ink)]' : 'bg-sheet hover:bg-paper'
                  }`}
                >
                  <span className="flex items-center gap-2 text-ink">
                    <span className={`h-3.5 w-3.5 border-[1.5px] border-ink ${b.fill}`} />
                    {b.label}
                  </span>
                  <CountUp value={b.pct} start={inView} format={(n) => `${Math.round(n)}%`} className="font-mono font-semibold text-ink" />
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-2 border-dashed border-ink bg-sheet p-3 text-sm text-ink-2">
            Median time on the market: <CountUp value={4} start={inView} className="font-mono text-lg font-bold text-ink" /> weeks. About four in
            ten sellers cut the price at least once.
          </div>
        </div>
      </div>
    </Figure>
  )
}
