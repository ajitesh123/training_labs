'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { useStepper } from './fx'

// ------------------------------------------------------------------------------
// the same needle, two sentences: 101 patients
// ------------------------------------------------------------------------------
type Reaction = 'cried' | 'pulled'

const REACTIONS: Record<Reaction, { tab: string; counts: [number, number]; mark: string; read: string }> = {
  cried: {
    tab: 'Cried out',
    counts: [6, 0],
    mark: 'Ow',
    read: 'Six against none. This difference is unlikely to be chance.',
  },
  pulled: {
    tab: 'Pulled the arm away',
    counts: [3, 0],
    mark: '!',
    read: 'Three against none. With numbers this small it could be chance.',
  },
}
const GROUPS = [
  { size: 49, fill: 'bg-peach', words: '“It’s a sharp scratch and it may sting a little.”' },
  { size: 52, fill: 'bg-mint', words: '“As I do this many people find the arm becomes heavy, numb and tingly.”' },
]
const SHOW_AT = 6

export function NeedleWords() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [reaction, setReaction] = useState<Reaction>('cried')
  const step = useStepper(inView, SHOW_AT + 4, 180, reaction)
  const r = REACTIONS[reaction]

  return (
    <Figure
      title="101 patients, one sentence apart. What happened when the needle went in"
      caption="Each square is a patient having a drip placed before surgery. Average pain scores were the same in both groups, so the wording changed how people reacted and not how they rated it."
      source="Dutt-Gupta, Bown and Cyna, British Journal of Anaesthesia, 2007."
    >
      <div ref={ref}>
        <Segmented<Reaction>
          label="Reaction"
          value={reaction}
          onChange={setReaction}
          options={(Object.keys(REACTIONS) as Reaction[]).map((k) => ({ value: k, label: REACTIONS[k].tab }))}
        />
        <div className="mt-5 space-y-4">
          {GROUPS.map((g, gi) => {
            const hits = r.counts[gi]
            return (
              <div key={g.size} className="border-2 border-ink bg-paper p-3 sm:p-4">
                <p className={`w-fit max-w-full border-2 border-ink px-3 py-2 text-[15.5px] font-semibold leading-snug text-ink sm:text-[17px] ${g.fill}`}>{g.words}</p>
                <div className="mt-3 flex items-center gap-3 sm:gap-5">
                  <div aria-hidden className="grid flex-1 grid-cols-[repeat(13,minmax(0,1fr))] gap-[3px] sm:gap-1.5">
                    {Array.from({ length: g.size }, (_, i) => {
                      const hit = spread(i, hits, g.size)
                      const on = hit && step >= SHOW_AT
                      return (
                        <span
                          key={i}
                          className={`flex aspect-square items-center justify-center border-2 border-ink font-mono text-[8px] font-bold leading-none text-sheet transition-[background-color,scale,opacity] duration-300 motion-reduce:transition-none sm:text-[12px] ${
                            on ? 'scale-110 bg-stamp-red' : 'bg-sheet'
                          } ${step > i / 13 ? 'opacity-100' : 'opacity-0'}`}
                        >
                          {on ? r.mark : ''}
                        </span>
                      )
                    })}
                  </div>
                  <p className="w-[64px] shrink-0 text-right sm:w-[84px]">
                    <span className="block font-mono text-[38px] font-bold leading-none text-ink sm:text-[48px]">{step >= SHOW_AT ? hits : 0}</span>
                    <span className="text-[12.5px] text-ink-2">of {g.size}</span>
                  </p>
                </div>
              </div>
            )
          })}
        </div>
        <p className="mt-3 text-[14px] leading-snug text-ink-2">{r.read}</p>
      </div>
    </Figure>
  )
}

/** Spreads `hits` marked squares across the grid so they do not sit in one corner. */
function spread(i: number, hits: number, size: number) {
  if (hits === 0) return false
  return Array.from({ length: hits }, (_, h) => Math.floor(((h + 0.5) / hits) * size + (h % 2 ? 2 : -2))).includes(i)
}
