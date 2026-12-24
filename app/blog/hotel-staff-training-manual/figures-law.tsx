'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { LAW_ROWS, type LawRow, PLACE_ROWS, type Place } from './data'
import { useReplay } from './fx'

// ------------------------------------------------------------------------------
// training the law asks for, by where the hotel is, on a two-year timeline
// ------------------------------------------------------------------------------
const PLACES: { value: Place; label: string }[] = [
  { value: 'us', label: 'Any US hotel' },
  { value: 'ca', label: 'California' },
  { value: 'la', label: 'Los Angeles' },
  { value: 'nj', label: 'New Jersey' },
  { value: 'wa', label: 'Washington' },
]

const LEVEL: Record<LawRow['place'], { tag: string; fill: string }> = {
  us: { tag: 'Federal', fill: 'bg-sky-soft' },
  ca: { tag: 'State', fill: 'bg-butter' },
  nj: { tag: 'State', fill: 'bg-butter' },
  wa: { tag: 'State', fill: 'bg-butter' },
  la: { tag: 'City', fill: 'bg-peach' },
}

const TICKS = [
  { m: 0, label: 'Day one' },
  { m: 6, label: '6 months' },
  { m: 12, label: '1 year' },
  { m: 24, label: '2 years' },
]

const pos = (m: number) => `${(m / 24) * 100}%`
const LETTERS = 'ABCDEFG'

export function LawPages() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [place, setPlace] = useState<Place>('ca')
  const live = useReplay(inView, place)
  const rows = LAW_ROWS.filter((r) => PLACE_ROWS[place].includes(r.place))
  const markers = rows.flatMap((r, i) => r.due.map((m, j) => ({ key: `${i}-${j}`, m, letter: LETTERS[i], row: r, i })))

  return (
    <Figure
      title="Training the law asks a hotel to give, and when it falls due"
      caption="Rules read on their official pages on December 24, 2026. Not legal advice: these rows are the rules this guide cites, not a complete list, and local rules change. Los Angeles rows add to California’s, which add to the federal ones."
      source="OSHA 29 CFR 1910.1200(h) and 1910.38(f); California Government Code 12950.3; Cal/OSHA Title 8 section 3345; City of Los Angeles Office of Wage Standards; New Jersey Department of Labor; Washington WAC 296-137-030."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Place> label="Where the hotel is" value={place} onChange={setPlace} options={PLACES} />
          <p className="text-sm text-ink-2">
            <CountUp value={rows.length} start={inView} className="font-mono text-xl font-bold text-ink" /> training rules
          </p>
        </div>

        <div className="relative mb-8 mt-4 h-[100px] border-b-2 border-ink">
          {TICKS.map((t) => (
            <div key={t.m} className="absolute bottom-0 h-3 border-l-2 border-ink" style={{ left: pos(t.m) }}>
              <span
                className={`tl-mono absolute top-4 whitespace-nowrap text-[9px] text-ink-2 sm:text-[10px] ${
                  t.m === 24 ? '-translate-x-full' : t.m === 0 ? '' : '-translate-x-1/2'
                }`}
              >
                {t.label}
              </span>
            </div>
          ))}
          {markers.map((k, n) => {
            const stack = markers.filter((o, idx) => idx < n && o.m === k.m).length
            return (
              <div
                key={k.key}
                className={`absolute flex h-6 w-6 items-center justify-center border-2 border-ink font-mono text-[11px] font-bold text-ink transition-all duration-500 ease-out ${
                  LEVEL[k.row.place].fill
                } ${live ? 'opacity-100' : 'opacity-0'}`}
                style={{
                  left: `calc(${pos(k.m)} - ${k.m === 24 ? 24 : k.m === 0 ? 0 : 12}px)`,
                  bottom: `${6 + stack * 28}px`,
                  transform: live ? 'translateY(0)' : 'translateY(-18px)',
                  transitionDelay: live ? `${150 + n * 120}ms` : '0ms',
                }}
              >
                {k.letter}
              </div>
            )
          })}
        </div>

        <ul className="space-y-2">
          {rows.map((r, i) => (
            <li
              key={r.title}
              className={`grid grid-cols-[28px_1fr] gap-x-3 border-2 border-ink p-2.5 transition-all duration-500 ${LEVEL[r.place].fill} ${
                live ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
              }`}
              style={{ transitionDelay: live ? `${i * 90}ms` : '0ms' }}
            >
              <span className="flex h-6 w-6 items-center justify-center border-2 border-ink bg-sheet font-mono text-[11px] font-bold text-ink">
                {LETTERS[i]}
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <p className="text-[14px] font-semibold leading-snug text-ink">{r.title}</p>
                  <span className="tl-mono text-[9.5px] font-bold text-ink-2">{LEVEL[r.place].tag} · {r.source}</span>
                </div>
                <p className="text-[12.5px] leading-snug text-ink-2">
                  <span className="font-semibold text-ink">Who:</span> {r.who}. <span className="font-semibold text-ink">When:</span> {r.when}.
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Figure>
  )
}
