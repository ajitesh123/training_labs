'use client'

import { useState } from 'react'
import { CountUp, Figure, useInView } from '@/components/blog/figures'
import { useStepper } from './fx'

// ------------------------------------------------------------------------------
// 200 people at a lab: who was told, who thought they were ready, who was
// ------------------------------------------------------------------------------
const TOTAL = 200
const STAGES = [
  { count: 200, tab: 'Came for a blood test', fill: 'bg-sky', note: '200 adults in a row at one hospital lab.' },
  { count: 134, tab: 'Had been told to fast', fill: 'bg-butter', note: 'Of those, 58 heard it from family, friends or other patients. Seven heard it from the lab.' },
  { count: 102, tab: 'Said they were fasting', fill: 'bg-peach', note: 'Another 55 said they did not know.' },
  { count: 75, tab: 'Had really fasted 12 hours', fill: 'bg-mint', note: '45 people had drunk coffee or tea that morning. 36 of the 200 thought a light breakfast or a coffee was allowed.' },
]

export function FastingGrid() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const auto = useStepper(inView, STAGES.length, 1500, 'fasting')
  const [picked, setPicked] = useState<number | null>(null)
  const index = picked ?? Math.max(auto - 1, 0)
  const stage = STAGES[index]
  const shown = inView ? stage.count : 0

  return (
    <Figure
      title="“Are you fasting?” is the wrong question"
      caption="Each square is one person. The groups overlap, and the survey does not say how, so read each step as a count and not as a path. The lab’s rule was 12 hours with water allowed. Yours may differ by test."
      source="Survey at Cantonal Hospital Zenica, Bosnia and Herzegovina, June and July 2019, published in Medicinski Glasnik."
    >
      <div ref={ref}>
        <div className="grid gap-2 sm:grid-cols-4">
          {STAGES.map((s, i) => (
            <button
              key={s.tab}
              type="button"
              aria-pressed={i === index}
              onClick={() => setPicked(i)}
              className={`flex cursor-pointer items-baseline justify-between gap-2 border-2 border-ink px-3 py-2 text-left transition-colors sm:block ${i === index ? s.fill : 'bg-sheet hover:bg-paper'}`}
            >
              <span className="block text-[13.5px] leading-tight text-ink">{s.tab}</span>
              <span className="block font-mono text-[20px] font-bold leading-none text-ink sm:mt-1.5">{s.count}</span>
            </button>
          ))}
        </div>
        <div aria-hidden className="mt-4 grid grid-cols-[repeat(20,minmax(0,1fr))] gap-[3px] border-2 border-ink bg-paper p-2 sm:gap-1 sm:p-3">
          {Array.from({ length: TOTAL }, (_, i) => (
            <span
              key={i}
              className={`aspect-square border-[1.5px] transition-[background-color,border-color] duration-300 motion-reduce:transition-none ${
                i < shown ? `border-ink ${stage.fill}` : 'border-ink/25 bg-transparent'
              }`}
              style={{ transitionDelay: `${(i % 20) * 12 + Math.floor(i / 20) * 24}ms` }}
            />
          ))}
        </div>
        <div className="mt-3 flex items-center gap-4 border-2 border-ink bg-sheet p-3.5">
          <CountUp value={shown} start={inView} durationMs={700} className="w-[86px] shrink-0 font-mono text-[40px] font-bold leading-none text-ink" />
          <p key={index} className="blog-fade-up text-[14.5px] leading-snug text-ink">
            {stage.note}
          </p>
        </div>
      </div>
    </Figure>
  )
}
