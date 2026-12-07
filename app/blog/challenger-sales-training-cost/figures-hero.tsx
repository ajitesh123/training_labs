'use client'

import { CountUp, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: the Challenger price sheet, line by line
// ------------------------------------------------------------------------------
type Line = { item: string; kind: string; price?: string }

const LINES: Line[] = [
  { item: 'Challenger Selling Foundations', kind: 'Online course' },
  { item: 'Challenger Coaching Foundations', kind: 'Online course' },
  { item: 'Challenger Marketing Foundations', kind: 'Online course' },
  { item: 'Challenger Activation platform', kind: 'License' },
  { item: 'Instructor-led workshop', kind: 'Live training' },
  { item: 'Certified trainer license', kind: 'Certification' },
  { item: 'The Challenger Sale (book)', kind: 'Hardcover', price: '$34 list' },
]

const STEP_MS = 650

export function PriceSheetHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  const step = useStepper(inView, LINES.length, STEP_MS, 'hero')
  const listed = LINES.slice(0, step).filter((l) => l.price).length

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-4 pb-6 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-8"
    >
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ Challenger price sheet, December 2026 ]</p>
        <p className="tl-mono text-[10.5px] font-semibold text-ink">
          Priced <CountUp value={listed} start={inView} className="font-mono text-[15px] font-bold" /> of {LINES.length}
        </p>
      </div>

      <div className="border-2 border-ink bg-paper">
        <div className="tl-mono grid grid-cols-[1fr_auto] gap-3 border-b-2 border-ink bg-butter px-3 py-1.5 text-[10px] font-semibold text-ink">
          <span>Item</span>
          <span>Price</span>
        </div>
        {LINES.map((l, i) => {
          const on = step > i
          return (
            <div
              key={l.item}
              className={`grid min-h-[52px] grid-cols-[1fr_auto] items-center gap-3 border-b border-ink/20 px-3 py-2 last:border-b-0 ${
                l.price && on ? 'bg-mint' : ''
              }`}
            >
              <div className="min-w-0 motion-reduce:![clip-path:none]" style={printStyle(on, 0)}>
                <p className="text-[13.5px] font-semibold leading-tight text-ink sm:text-sm">{l.item}</p>
                <p className="tl-mono text-[9.5px] text-ink-2">{l.kind}</p>
              </div>
              <span
                className={`tl-stamp text-[9px] sm:text-[10px] ${l.price ? 'text-stamp-green' : 'text-stamp-red'}`}
                style={stampStyle(on, 0.35, i % 2 ? '4deg' : '-4deg')}
              >
                {l.price ?? 'Quote only'}
              </span>
            </div>
          )
        })}
      </div>

      <div className="tl-mono mt-4 grid grid-cols-2 gap-3 text-center text-[10px] font-semibold sm:text-[11px]">
        <p className="border-2 border-ink bg-sheet py-1">Every course: book a demo</p>
        <p className="border-2 border-ink bg-mint py-1">One item has a price</p>
      </div>
    </div>
  )
}
