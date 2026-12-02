'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { SEATS, type Seat } from './content'
import { printStyle, stampStyle, useReplay } from './fx'

const usd0 = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`

// ------------------------------------------------------------------------------
// the same four seats, priced three ways
// ------------------------------------------------------------------------------
type View = 'seat' | 'hour' | 'all'

const VALUE: Record<View, (s: Seat) => number> = {
  seat: (s) => s.price,
  hour: (s) => s.price / s.classHours,
  all: (s) => s.price / (s.classHours + s.followOnHours),
}

const NOTE: Record<View, string> = {
  seat: 'Sticker price per person',
  hour: 'Per scheduled hour in the room',
  all: 'Per live hour, counting included follow-on sessions',
}

export function PricePerHourFigure() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [view, setView] = useState<View>('seat')
  const values = SEATS.map(VALUE[view])
  const top = Math.max(...values)
  const ranked = [...values].sort((a, b) => a - b)

  return (
    <Figure
      title="Four Sandler entry seats: sticker price vs price per live hour"
      caption="Hours are each listing’s scheduled time from start to finish, lunch included (Overland Park states 14 hours; Bend and Irvine run 8:30 to 4:30 for two days; the Foundations course runs ten one-hour lessons). Bend’s seat includes five 90-minute follow-on sessions. Overland Park’s higher price buys things that are not hours: a one-year Sandler Online license and two behavioral assessments."
      source="OMEP (Bend, Dec 2026); Greater Irvine Chamber listing (May 2026); Ticketbud listing (Overland Park, Oct 2026); Remodelers Advantage store (Nov 2026)."
    >
      <div ref={ref}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Segmented<View>
            label="Price view"
            value={view}
            onChange={setView}
            options={[
              { value: 'seat', label: 'Seat' },
              { value: 'hour', label: 'Per class hour' },
              { value: 'all', label: 'With follow-ons' },
            ]}
          />
          <p className="tl-mono text-[10.5px] text-ink-2">{NOTE[view]}</p>
        </div>
        <div className="space-y-4">
          {SEATS.map((s, i) => {
            const v = values[i]
            const rank = ranked.indexOf(v) + 1
            const cheapest = rank === 1
            const dearest = rank === SEATS.length
            return (
              <div key={s.id}>
                <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
                  <span className="text-ink">
                    {s.office}
                    <span className="tl-mono ml-2 text-[10px] text-ink-2">{s.when}</span>
                  </span>
                  <CountUp value={v} start={inView} format={usd0} className="shrink-0 font-mono font-semibold text-ink" />
                </div>
                <div className="relative h-5 border-2 border-ink bg-paper">
                  <div
                    className={`h-full border-r-2 border-ink transition-[width,background-color] duration-700 ease-out motion-reduce:transition-none ${
                      cheapest ? 'bg-mint' : dearest ? 'bg-peach' : 'bg-sky'
                    }`}
                    style={{ width: inView ? `${(v / top) * 100}%` : '0%', transitionDelay: inView ? `${i * 90}ms` : '0ms' }}
                  />
                  {(cheapest || dearest) && (
                    <span
                      key={`${view}-${s.id}`}
                      className={`tl-stamp absolute right-1 top-1/2 -translate-y-1/2 bg-sheet px-1.5 py-0.5 text-[9px] ${
                        cheapest ? 'text-stamp-green' : 'text-stamp-red'
                      }`}
                      style={stampStyle(inView, 0.6, cheapest ? '-4deg' : '4deg')}
                    >
                      {cheapest ? 'Lowest' : 'Highest'}
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// what the seat buys: a receipt per office
// ------------------------------------------------------------------------------
export function SeatReceiptFigure() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [id, setId] = useState<Seat['id']>('overland')
  const seat = SEATS.find((s) => s.id === id) ?? SEATS[0]
  const live = useReplay(inView, id)
  const lineAt = (i: number) => 0.15 + i * 0.35
  const doneAt = lineAt(seat.includes.length) + 0.2
  const spaced = seat.followOnHours > 0 || seat.id === 'foundations'
  const stampText = seat.followOnHours > 0 ? 'Follow-ons included' : spaced ? 'Spaced weekly' : 'No follow-ons listed'

  return (
    <Figure
      title="What one Sandler seat buys, line by line"
      caption="Line items are copied from each public listing in plain words. A listing that does not mention an item may still include it, so ask the office before you compare."
      source="OMEP (Dec 2026); Greater Irvine Chamber via MyGovTools (May 2026); Ticketbud (Oct 2026); Remodelers Advantage store (Nov 2026)."
    >
      <div ref={ref}>
        <div className="mb-5">
          <Segmented<Seat['id']>
            label="Pick a listing"
            value={id}
            onChange={setId}
            options={SEATS.map((s) => ({ value: s.id, label: s.office.split(' (')[0].split(',')[0] }))}
          />
        </div>
        <div className="mx-auto max-w-md border-2 border-ink bg-paper shadow-[5px_5px_0_var(--color-ink)]">
          <div className="flex items-baseline justify-between gap-2 border-b-2 border-dashed border-ink px-4 py-3">
            <p className="tl-mono text-[11px] font-semibold text-ink">{seat.office}</p>
            <p className="tl-mono text-[10px] text-ink-2">{seat.when}</p>
          </div>
          <ul className="min-h-[210px] space-y-2 px-4 py-3">
            {seat.includes.map((line, i) => (
              <li key={`${id}-${line}`} className="flex items-start gap-2.5 text-[14px] leading-snug text-ink" style={printStyle(live, lineAt(i))}>
                <span className="mt-px font-mono text-[13px] font-bold leading-none text-stamp-green">✓</span>
                {line}
              </li>
            ))}
          </ul>
          <div className="flex items-end justify-between gap-3 border-t-2 border-dashed border-ink px-4 py-3">
            <div>
              <p className="tl-mono text-[10px] text-ink-2">Per person</p>
              <p className="font-mono text-2xl font-bold text-ink">
                <CountUp value={seat.price} start={live} format={usd0} />
              </p>
            </div>
            <span
              key={`stamp-${id}`}
              className={`tl-stamp px-2 py-1 text-[10px] ${spaced ? 'text-stamp-green' : 'text-stamp-red'}`}
              style={stampStyle(live, doneAt, spaced ? '-5deg' : '5deg')}
            >
              {stampText}
            </span>
          </div>
        </div>
      </div>
    </Figure>
  )
}
