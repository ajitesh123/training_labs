'use client'

import { useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { useStepper } from './fx'

// ------------------------------------------------------------------------------
// one bad score climbs the stairs: every step up, it becomes a different thing
// ------------------------------------------------------------------------------
type Rung = { who: string; kind: string; fill: string; body: string }

const RUNGS: Rung[] = [
  {
    who: 'The rep',
    kind: 'Practice',
    fill: 'bg-mint',
    body: 'A bad call costs nothing, so people try the thing they are worst at. That is the whole point of practicing.',
  },
  {
    who: 'One coach',
    kind: 'Coaching',
    fill: 'bg-sky',
    body: 'Somebody can help. The rep knows exactly who is listening, and it is a person whose job is to make them better. Start here.',
  },
  {
    who: 'The manager',
    kind: 'A report',
    fill: 'bg-butter',
    body: 'Fine, if you told people first. Share who practiced and which skills are weak. Leave out the recordings, and anything that guesses at emotion.',
  },
  {
    who: 'The HR file',
    kind: 'A judgment',
    fill: 'bg-peach',
    body: 'Now it is a tool for judging people at work. In the European Union that puts it on the high-risk list, with strict duties from December 2, 2027.',
  },
]
const STEP_PX = 42
const BASE_PX = 40

export function ScoreStairs() {
  const { ref, inView } = useInView<HTMLDivElement>(0.35)
  const auto = useStepper(inView, RUNGS.length - 1, 1500, 'stairs')
  const [picked, setPicked] = useState<number | null>(null)
  const at = picked ?? auto
  const rung = RUNGS[at]

  return (
    <Figure
      title="Same 41 out of 100. Tap a step to see what it turns into"
      caption="Our reading of where practice stops and assessment starts. The European Union rule is in Annex III, point 4, of the AI Act."
    >
      <div ref={ref}>
        <div className="relative border-2 border-ink bg-paper pt-[62px]">
          <div
            aria-hidden
            className="absolute z-10 w-1/4 px-1 transition-[left,bottom] duration-700 ease-[cubic-bezier(0.3,1.3,0.5,1)] motion-reduce:transition-none"
            style={{ left: `${at * 25}%`, bottom: BASE_PX + at * STEP_PX + 6 }}
          >
            <div className="mx-auto w-[58px] border-2 border-ink bg-sheet py-1 text-center font-mono text-[22px] font-bold leading-none text-ink shadow-[3px_3px_0_var(--color-ink)] sm:w-[68px] sm:text-[26px]">
              41
            </div>
          </div>
          <div className="flex items-end">
            {RUNGS.map((r, i) => (
              <button
                key={r.who}
                type="button"
                aria-pressed={at === i}
                onClick={() => setPicked(i)}
                className={`flex min-w-0 flex-1 cursor-pointer flex-col items-center border-2 border-b-0 border-ink px-1 pt-2 transition-colors duration-300 first:border-l-0 last:border-r-0 hover:bg-butter [&:not(:first-child)]:-ml-0.5 ${at >= i ? r.fill : 'bg-sheet'}`}
                style={{ height: BASE_PX + i * STEP_PX }}
              >
                <span className="block text-center text-[13px] font-semibold leading-tight text-ink sm:text-[15px]">{r.who}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="min-h-[142px] border-2 border-t-0 border-ink bg-sheet p-3.5 sm:min-h-[112px]">
          <p key={rung.kind} className={`blog-fade-up inline-block border-2 border-ink px-2 py-1 font-mono text-[16px] font-bold leading-tight text-ink ${rung.fill}`}>
            {rung.kind}
          </p>
          <p className="mt-2 text-[15.5px] leading-snug text-ink">{rung.body}</p>
        </div>
      </div>
    </Figure>
  )
}
