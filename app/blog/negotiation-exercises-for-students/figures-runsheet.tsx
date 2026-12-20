'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { useStepper } from './fx'

// ------------------------------------------------------------------------------
// run sheet: where the minutes go in a 50-minute period and a 90-minute block
// ------------------------------------------------------------------------------
type Slot = '50' | '90'

type Block = { label: string; min: number; fill: string; note: string }

const PLANS: Record<Slot, { title: string; blocks: Block[] }> = {
  '50': {
    title: 'Exercise 1, the bike sale, in a 50-minute period',
    blocks: [
      { label: 'Brief', min: 5, fill: 'bg-sheet', note: 'Pairs, sheets face down, the one rule: never show your sheet' },
      { label: 'Prepare', min: 7, fill: 'bg-butter', note: 'Write your walk-away and your first offer, with a reason' },
      { label: 'Negotiate', min: 15, fill: 'bg-sky', note: 'Deal or no deal, written on a slip' },
      { label: 'Post results', min: 5, fill: 'bg-peach', note: 'Every pair’s price goes on the board' },
      { label: 'Debrief', min: 15, fill: 'bg-mint', note: 'Reveal both sheets, then the four questions below' },
      { label: 'Exit ticket', min: 3, fill: 'bg-sheet', note: 'One sentence: what would you do differently?' },
    ],
  },
  '90': {
    title: 'Exercises 1 and 2 in a 90-minute block',
    blocks: [
      { label: 'Bike sale', min: 30, fill: 'bg-sky', note: 'Run as the 50-minute plan, with a shorter debrief' },
      { label: 'Compare 2 cases', min: 10, fill: 'bg-butter', note: 'Read two short trade-off cases side by side and name the shared idea' },
      { label: 'Prepare', min: 8, fill: 'bg-butter', note: 'Rank your four issues before you meet' },
      { label: 'Job offer', min: 22, fill: 'bg-sky', note: 'All four terms agreed, or no deal' },
      { label: 'Board + debrief', min: 20, fill: 'bg-mint', note: 'Post joint points, find the 240 pair, ask how' },
    ],
  },
}

export function RunSheet() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [slot, setSlot] = useState<Slot>('50')
  const plan = PLANS[slot]
  const step = useStepper(inView, plan.blocks.length, 420, slot)
  const total = plan.blocks.reduce((s, b) => s + b.min, 0)

  return (
    <Figure
      title="Where the minutes go: one class, start to finish"
      caption="Suggested timings, not measured ones. Protect the debrief first: if time runs short, cut preparation, never the board or the debrief."
    >
      <div ref={ref}>
        <Segmented<Slot>
          label="Class length"
          value={slot}
          onChange={setSlot}
          options={[
            { value: '50', label: '50-minute period' },
            { value: '90', label: '90-minute block' },
          ]}
        />
        <p className="mt-4 font-mono text-sm font-semibold uppercase text-ink">{plan.title}</p>
        <div className="mt-2 flex h-10 w-full border-2 border-ink bg-paper">
          {plan.blocks.map((b, i) => (
            <div
              key={`${slot}-${b.label}`}
              className={`flex items-center justify-center overflow-hidden border-r-2 border-ink transition-[width] duration-500 ease-out last:border-r-0 motion-reduce:transition-none ${b.fill}`}
              style={{ width: step > i ? `${(b.min / total) * 100}%` : '0%' }}
            >
              <span className="tl-mono truncate px-0.5 text-[9.5px] font-bold text-ink sm:text-[10.5px]">{b.min}</span>
            </div>
          ))}
        </div>
        <ol className="mt-3 grid gap-1.5 sm:grid-cols-2">
          {plan.blocks.map((b, i) => (
            <li
              key={`${slot}-${b.label}-note`}
              className={`flex gap-2 border-2 border-ink bg-sheet p-2 transition-opacity duration-300 ${step > i ? 'opacity-100' : 'opacity-30'}`}
            >
              <span className={`tl-mono flex h-6 w-9 shrink-0 items-center justify-center border-2 border-ink text-[10px] font-bold ${b.fill}`}>
                {b.min}′
              </span>
              <span className="text-[12.5px] leading-snug text-ink">
                <strong>{b.label}.</strong> {b.note}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </Figure>
  )
}
