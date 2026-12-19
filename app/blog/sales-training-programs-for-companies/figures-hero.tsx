'use client'

import { CountUp, useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: 51 programs, and how many have each feature a buyer should care about
// ------------------------------------------------------------------------------
// Counts from PitchMonster's directory, checked against provider sites on 15 December 2026.
const FILTERS = [
  { label: 'Programs compared', count: 51, fill: 'bg-sheet' },
  { label: 'Include live role-play', count: 32, fill: 'bg-sky' },
  { label: 'Offer a certificate', count: 28, fill: 'bg-sky' },
  { label: 'Publish a price', count: 23, fill: 'bg-butter' },
  { label: 'Can be bought without a sales call', count: 18, fill: 'bg-butter' },
  { label: 'Reinforcement built in', count: 4, fill: 'bg-mint' },
] as const

const TOTAL = 51
const LAST = FILTERS.length - 1
const STAMP_AT = LAST + 1

export function ProgramsSieveHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const step = useStepper(inView, STAMP_AT, 1100, 'sieve')
  const i = Math.min(step, LAST)
  const f = FILTERS[i]

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ 51 sales training programs, one directory ]</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-[1.25fr_1fr]">
        <div className="flex flex-col border-2 border-ink bg-paper p-3">
          <div className="grid grid-cols-[repeat(13,minmax(0,1fr))] gap-1">
            {Array.from({ length: TOTAL }, (_, k) => (
              <span
                key={k}
                className={`aspect-square border-[1.5px] border-ink transition-colors duration-500 ${
                  inView && k < f.count ? f.fill : 'bg-paper'
                } ${inView && k < f.count && i > 0 ? '' : 'opacity-60'}`}
                style={{ transitionDelay: `${k * 12}ms` }}
              />
            ))}
          </div>
          <div className="mt-auto flex items-end justify-between gap-3 pt-3">
            <p className="text-[13.5px] font-semibold leading-snug text-ink">{f.label}</p>
            <p className="font-mono text-2xl font-bold text-ink">
              <CountUp value={inView ? f.count : 0} start={inView} durationMs={700} />
              <span className="text-sm text-ink-2"> / {TOTAL}</span>
            </p>
          </div>
        </div>
        <ol className="space-y-1.5">
          {FILTERS.map((x, k) => (
            <li
              key={x.label}
              className={`flex items-center justify-between gap-2 border-2 border-ink px-2.5 py-1.5 text-[12.5px] transition-all duration-300 ${
                k === i && step <= LAST ? `${x.fill} translate-x-1 shadow-[3px_3px_0_var(--color-ink)]` : 'bg-sheet'
              } ${step >= k ? 'opacity-100' : 'opacity-40'}`}
            >
              <span className="text-ink">{x.label}</span>
              <span className="font-mono font-bold text-ink">{x.count}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <span className="tl-stamp text-stamp-red" style={stampStyle(step >= STAMP_AT, 0, '-4deg')}>
          Most sell the event
        </span>
        <p className="max-w-md text-[13px] leading-snug text-ink">
          Only <strong>4 of 51</strong> build in what happens after it, which is where calls actually change.
        </p>
      </div>
      <p className="mt-3 text-[11px] leading-snug text-ink-2">
        Each square is one program. Filled squares show how many have each feature, not which ones. Source: PitchMonster’s directory of
        51 programs from 40 providers, checked against provider sites on 15 December 2026.
      </p>
    </div>
  )
}
