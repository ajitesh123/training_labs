'use client'

import { useState } from 'react'
import { Figure, Segmented, SliderField, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// the calling window: who can you call right now?
// ------------------------------------------------------------------------------
type Market = 'us' | 'india'

type Zone = { name: string; offset: number }

// Standard-time offsets from US Eastern, as in December.
const US_ZONES: Zone[] = [
  { name: 'Eastern', offset: 0 },
  { name: 'Central', offset: -1 },
  { name: 'Mountain', offset: -2 },
  { name: 'Pacific', offset: -3 },
  { name: 'Alaska', offset: -4 },
  { name: 'Hawaii', offset: -5 },
]
const INDIA_ZONES: Zone[] = [{ name: 'India (IST)', offset: 0 }]

const RULES: Record<Market, { open: number; close: number; zones: Zone[]; clock: string; note: string }> = {
  us: { open: 8, close: 21, zones: US_ZONES, clock: 'Agent’s time (US Eastern)', note: '8:00 a.m. to 9:00 p.m. at the consumer’s location, unless the agent knows another time is inconvenient.' },
  india: { open: 8, close: 19, zones: INDIA_ZONES, clock: 'Agent’s time (IST)', note: '08:00 to 19:00 hours from January 1, 2027, unless the borrower has asked for or authorised another time.' },
}

const wrap = (h: number) => (h + 24) % 24
const fmt = (h: number) => {
  const hh = Math.floor(wrap(h))
  const mm = Math.round((wrap(h) - hh) * 60)
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`
}

export function CallingWindow() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [market, setMarket] = useState<Market>('us')
  const [time, setTime] = useState(10)
  const rule = RULES[market]
  const openCount = rule.zones.filter((z) => {
    const local = wrap(time + z.offset)
    return local >= rule.open && local < rule.close
  }).length

  return (
    <Figure
      title="Drag the clock: which consumers can an agent call right now?"
      caption="Shaded bands are the hours each rule treats as acceptable, drawn on a 24-hour day. US offsets are standard time, as in December. Both rules also bend to the consumer: a known inconvenient time in the US, or a borrower’s request in India, narrows the window further."
      source="12 CFR 1006.6(b)(1) (eCFR, December 2026); RBI NBFC Responsible Business Conduct Third Amendment Directions, August 6, 2026, para 100Y(4)."
    >
      <div ref={ref}>
        <div className="mb-5 grid gap-4 sm:grid-cols-[auto_1fr] sm:items-end">
          <Segmented<Market>
            label="Market"
            value={market}
            onChange={(m) => {
              setMarket(m)
              setTime(m === 'us' ? 10 : 18.5)
            }}
            options={[
              { value: 'us', label: 'US · Regulation F' },
              { value: 'india', label: 'India · RBI 2027' },
            ]}
          />
          <SliderField label={rule.clock} value={time} min={5} max={23.5} step={0.5} onChange={setTime} format={fmt} />
        </div>

        <div className="space-y-2.5">
          {rule.zones.map((z, i) => {
            const local = wrap(time + z.offset)
            const open = local >= rule.open && local < rule.close
            return (
              <div key={z.name} className="grid grid-cols-[72px_1fr_64px] items-center gap-2 sm:grid-cols-[96px_1fr_118px] sm:gap-3">
                <p className="tl-mono text-[10px] font-semibold text-ink sm:text-[11px]">{z.name}</p>
                <div className="relative h-7 border-2 border-ink bg-paper">
                  <div
                    className="absolute inset-y-0 border-x-2 border-ink bg-mint transition-opacity duration-700 motion-reduce:transition-none"
                    style={{
                      left: `${(rule.open / 24) * 100}%`,
                      width: `${((rule.close - rule.open) / 24) * 100}%`,
                      opacity: inView ? 1 : 0,
                      transitionDelay: `${i * 80}ms`,
                    }}
                  />
                  <div
                    className="absolute inset-y-[-6px] w-[3px] bg-ink transition-[left] duration-500 ease-out motion-reduce:transition-none"
                    style={{ left: `calc(${(local / 24) * 100}% - 1px)` }}
                  />
                </div>
                <p
                  className={`tl-mono border-2 border-current px-1 py-0.5 text-center text-[9.5px] font-bold sm:whitespace-nowrap sm:text-[10.5px] ${open ? 'text-stamp-green' : 'text-stamp-red'}`}
                >
                  {open ? 'Open' : 'Closed'} {fmt(local)}
                </p>
              </div>
            )
          })}
          <div className="tl-mono grid grid-cols-[72px_1fr_64px] gap-2 text-[9px] text-ink-2 sm:grid-cols-[96px_1fr_118px] sm:gap-3">
            <span />
            <span className="flex justify-between">
              <span>00</span>
              <span>06</span>
              <span>12</span>
              <span>18</span>
              <span>24</span>
            </span>
            <span />
          </div>
        </div>

        <div className="mt-5 border-2 border-dashed border-ink bg-sheet p-3 text-[13.5px] leading-relaxed text-ink">
          <span className="font-mono font-bold">
            {openCount} of {rule.zones.length}
          </span>{' '}
          {rule.zones.length === 1 ? 'zone is' : 'zones are'} open. Window: {rule.note}
        </div>
      </div>
    </Figure>
  )
}
