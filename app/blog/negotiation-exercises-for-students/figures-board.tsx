'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { BEST_JOINT } from './content'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// results board: twelve pairs, same sheets, very different deals
// ------------------------------------------------------------------------------
type View = 'handed' | 'sorted'

// Example class. `course` is whether the pair kept the barista course both sides wanted.
const PAIRS = [
  { id: 'A', joint: 175, course: false },
  { id: 'B', joint: 240, course: true },
  { id: 'C', joint: 145, course: false },
  { id: 'D', joint: 210, course: true },
  { id: 'E', joint: 155, course: true },
  { id: 'F', joint: 200, course: false },
  { id: 'G', joint: 120, course: false },
  { id: 'H', joint: 185, course: true },
  { id: 'I', joint: 215, course: true },
  { id: 'J', joint: 145, course: false },
  { id: 'K', joint: 160, course: true },
  { id: 'L', joint: 180, course: true },
]

const SORTED = [...PAIRS].sort((a, b) => b.joint - a.joint)
const DONE = PAIRS.length + 1

export function ResultsBoard() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [view, setView] = useState<View>('handed')
  const step = useStepper(inView, DONE, 260, view)
  const rows = view === 'sorted' ? SORTED : PAIRS
  const best = PAIRS.filter((p) => p.joint === BEST_JOINT).length
  const dropped = PAIRS.filter((p) => !p.course).length
  const low = Math.min(...PAIRS.map((p) => p.joint))

  return (
    <Figure
      title="The results board: twelve pairs, the same two sheets, joint points"
      caption="Example class running exercise 2. Each column is one pair’s joint total out of 240. Peach columns dropped the course both sides wanted, a lose-lose term. Posting every pair’s result is what starts the debrief."
    >
      <div ref={ref}>
        <Segmented<View>
          label="Board order"
          value={view}
          onChange={setView}
          options={[
            { value: 'handed', label: 'As handed in' },
            { value: 'sorted', label: 'Sorted' },
          ]}
        />
        <div className="relative mt-4 border-2 border-ink bg-paper px-2 pb-2 pt-6">
          <div className="pointer-events-none absolute inset-x-2 top-6 border-t-2 border-dashed border-ink" />
          <span className="tl-mono absolute right-2 top-1 text-[9.5px] font-semibold text-ink-2">Best possible · {BEST_JOINT}</span>
          <div className="flex h-44 items-end gap-1 sm:gap-2">
            {rows.map((p, i) => (
              <div key={p.id} className="flex h-full flex-1 flex-col justify-end">
                <div
                  className={`relative border-2 border-b-0 border-ink transition-[height] duration-500 ease-out motion-reduce:transition-none ${
                    p.course ? 'bg-mint' : 'bg-peach'
                  }`}
                  style={{ height: step > i ? `${(p.joint / BEST_JOINT) * 100}%` : '0%' }}
                >
                  <span
                    className={`absolute inset-x-0 bottom-full mb-0.5 text-center font-mono text-[9px] font-semibold text-ink sm:text-[11px] ${
                      step > i ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {p.joint}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-1 border-t-2 border-ink pt-1 sm:gap-2">
            {rows.map((p) => (
              <span key={p.id} className="tl-mono flex-1 text-center text-[9px] text-ink-2 sm:text-[10px]">
                {p.id}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          <div className="border-2 border-ink bg-sheet p-2">
            <p className="tl-mono text-[9.5px] font-semibold text-ink-2">Found 240</p>
            <p className="whitespace-nowrap font-mono text-base font-bold text-ink sm:text-xl">{best} of 12</p>
          </div>
          <div className="border-2 border-ink bg-sheet p-2">
            <p className="tl-mono text-[9.5px] font-semibold text-ink-2">Dropped the course</p>
            <p className="whitespace-nowrap font-mono text-base font-bold text-ink sm:text-xl">{dropped} of 12</p>
          </div>
          <div className="border-2 border-ink bg-sheet p-2">
            <p className="tl-mono text-[9.5px] font-semibold text-ink-2">Lowest joint</p>
            <p className="whitespace-nowrap font-mono text-base font-bold text-ink sm:text-xl">{low}</p>
          </div>
        </div>
        <span className="tl-stamp mt-4 text-stamp-red" style={stampStyle(step >= DONE, 0, '3deg')}>
          Same sheets, {BEST_JOINT - low} points apart
        </span>
      </div>
    </Figure>
  )
}
