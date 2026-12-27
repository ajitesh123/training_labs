'use client'

import { useEffect, useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// shift map: which manual pages each part of the shift needs, and the solo-shift pass mark
// ------------------------------------------------------------------------------
type Part = { id: string; name: string; span: string; grow: number; pages: string[]; pass: string }

// `grow` sets each block's share of the bar (roughly its hours in a 9-hour shift).
const PARTS: Part[] = [
  {
    id: 'open',
    name: 'Open',
    span: '8:30',
    grow: 1,
    pages: ['Opening checklist', 'Count and sign the float', 'Safety walk: exits, spills, ladders'],
    pass: 'Opens the till with the float counted and signed, without help.',
  },
  {
    id: 'floor',
    name: 'Floor',
    span: '9:00',
    grow: 2.5,
    pages: ['Greeting and approach', 'Product cards for the top lines', 'Fitting rooms, holds and stock checks'],
    pass: 'Finds any item a customer asks for, or someone who can, within two minutes.',
  },
  {
    id: 'till',
    name: 'Till',
    span: 'all day',
    grow: 2,
    pages: ['Sales, discounts and promotions', 'Refunds, exchanges and overrides', 'ID check for age-restricted items', 'Gift card scam check'],
    pass: 'Handles a no-receipt return by the policy and calls a manager at the right point.',
  },
  {
    id: 'peak',
    name: 'Peak',
    span: '12:00',
    grow: 2,
    pages: ['Queue: when to open a second till', 'Price disputes at the counter', 'Suspected theft: notice, tell, never chase'],
    pass: 'Calls for a second till before the line passes five, without leaving a sale half done.',
  },
  {
    id: 'close',
    name: 'Close',
    span: '17:30',
    grow: 1.2,
    pages: ['Last customer and the door', 'Cash-up and safe drop', 'Alarm and keys'],
    pass: 'Cash-up inside the store’s tolerance, counted and signed by a second person.',
  },
]

const CYCLE_MS = 3400

export function ShiftMap() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [picked, setPicked] = useState<number | null>(null)
  const [auto, setAuto] = useState(0)
  const idx = picked ?? auto % PARTS.length
  const part = PARTS[idx]
  const live = useReplay(inView, part.id)
  const built = useReplay(inView, 'bar')

  useEffect(() => {
    if (!inView || picked !== null || auto >= PARTS.length - 1) return
    const id = window.setTimeout(() => setAuto((a) => a + 1), CYCLE_MS)
    return () => window.clearTimeout(id)
  }, [inView, picked, auto])

  return (
    <Figure
      title="One shift, five parts: the manual pages each part needs"
      caption="Example shift and pages for a clothing or general store; tap a part of the shift. Each pass mark is something a supervisor can watch on a new hire’s first solo shift, not a quiz score."
      source="Page list written for this post. The topic modules it reorders appear in free templates from Disprz (October 2026) and Endear (November 2026)."
    >
      <div ref={ref}>
        <div className="flex h-12 border-2 border-ink bg-paper">
          {PARTS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPicked(i)}
              aria-pressed={i === idx}
              className={`relative flex cursor-pointer flex-col items-center justify-center border-r-2 border-ink transition-colors duration-300 last:border-r-0 ${
                i === idx ? 'bg-butter' : 'bg-sheet hover:bg-sky-soft'
              } ${built ? 'blog-fade-up' : 'opacity-0'}`}
              style={{ flexGrow: p.grow, flexBasis: 0, animationDelay: `${i * 90}ms` }}
            >
              <span className="tl-mono text-[10.5px] font-bold text-ink sm:text-[11.5px]">{p.name}</span>
              <span className="font-mono text-[9px] text-ink-2">{p.span}</span>
            </button>
          ))}
        </div>
        <div className="relative h-4">
          <span
            className="absolute top-0 h-0 w-0 -translate-x-1/2 border-x-[8px] border-t-[10px] border-x-transparent border-t-ink transition-[left] duration-500 ease-out"
            style={{ left: `${markerLeft(idx)}%` }}
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-[1.2fr_1fr]">
          <div className="border-2 border-ink bg-paper p-4">
            <p className="tl-mono mb-2 text-[10px] font-bold text-ink-2">Pages for {part.name.toLowerCase()}</p>
            <ul className="space-y-1.5">
              {part.pages.map((pg, i) => (
                <li key={pg} className="flex gap-2 text-[13.5px] leading-snug text-ink">
                  <span className="mt-1.5 h-2 w-2 shrink-0 border-[1.5px] border-ink bg-sky" />
                  <span style={printStyle(live, 0.05 + i * 0.3)}>{pg}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative border-2 border-ink bg-mint p-4 shadow-[5px_5px_0_var(--color-ink)]">
            <p className="tl-mono mb-2 text-[10px] font-bold text-ink-2">Solo-shift pass mark</p>
            <p className="text-[13.5px] leading-snug text-ink">{part.pass}</p>
            <span className="tl-stamp absolute -top-3 right-2 text-[0.6rem] text-stamp-green" style={stampStyle(live, 1.1, '-5deg')}>
              Watched, not quizzed
            </span>
          </div>
        </div>
      </div>
    </Figure>
  )
}

/** Centre of block `i` along the bar, in percent, from the blocks' grow weights. */
function markerLeft(i: number): number {
  const total = PARTS.reduce((s, p) => s + p.grow, 0)
  const before = PARTS.slice(0, i).reduce((s, p) => s + p.grow, 0)
  return ((before + PARTS[i].grow / 2) / total) * 100
}
