'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { CERTS, PROOF, type Proof, usd } from './certs'

// ------------------------------------------------------------------------------
// the same eight programs, re-racked by price or by how hard they are to fake
// ------------------------------------------------------------------------------
type Sort = 'price' | 'proof'

const ROW = 54
const TOP = Math.max(...CERTS.map((c) => c.price))
const LEGEND: Proof[] = ['online', 'proctored', 'live']

const rankOf = (sort: Sort): string[] =>
  [...CERTS]
    .sort((a, b) =>
      sort === 'price' ? a.price - b.price : PROOF[b.proof].rank - PROOF[a.proof].rank || a.price - b.price
    )
    .map((c) => c.id)

export function CertBoard() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const [sort, setSort] = useState<Sort>('price')
  const order = rankOf(sort)

  return (
    <Figure
      title="Re-rack the list: by price, or by what you have to do"
      caption="Price for one person buying without a membership discount. SMEI is the lower of two published totals, including the exam fee. Winning by Design has role plays in class, but the certificate itself comes from an online exam."
      source="Provider pages, read December 4, 2026."
    >
      <div ref={ref}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <Segmented<Sort>
            label="Sort programs"
            value={sort}
            onChange={setSort}
            options={[
              { value: 'price', label: 'Cheapest first' },
              { value: 'proof', label: 'Hardest to fake first' },
            ]}
          />
        </div>

        <div className="relative" style={{ height: CERTS.length * ROW }}>
          {CERTS.map((c, i) => (
            <div
              key={c.id}
              className="absolute inset-x-0 top-0 transition-transform duration-700 ease-in-out motion-reduce:transition-none"
              style={{ transform: `translateY(${order.indexOf(c.id) * ROW}px)`, transitionDelay: `${i * 25}ms` }}
            >
              <div className="mb-1 flex items-baseline justify-between gap-3 text-sm">
                <span className="flex min-w-0 items-center gap-2 font-semibold text-ink">
                  <span className={`h-3 w-3 shrink-0 border-[1.5px] border-ink ${PROOF[c.proof].fill}`} />
                  <span className="truncate">{c.name}</span>
                </span>
                <CountUp value={c.price} start={inView} format={(n) => usd(Math.round(n))} className="shrink-0 font-mono font-semibold text-ink" />
              </div>
              <div className="h-4 border-2 border-ink bg-paper">
                <div
                  className={`h-full border-ink transition-[width] duration-1000 ease-out motion-reduce:transition-none ${PROOF[c.proof].fill} ${
                    c.price > 0 && c.price < TOP ? 'border-r-2' : ''
                  }`}
                  style={{ width: inView ? `${(c.price / TOP) * 100}%` : '0%' }}
                />
              </div>
            </div>
          ))}
        </div>

        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-ink-2">
          {LEGEND.map((p) => (
            <li key={p} className="flex items-center gap-2">
              <span className={`h-3 w-3 border-[1.5px] border-ink ${PROOF[p].fill}`} />
              {PROOF[p].label}
            </li>
          ))}
        </ul>
      </div>
    </Figure>
  )
}
