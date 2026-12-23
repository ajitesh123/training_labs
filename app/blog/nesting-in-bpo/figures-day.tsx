'use client'

import { CountUp, Figure, useInView } from '@/components/blog/figures'
import { useStepper } from './fx'

// ------------------------------------------------------------------------------
// a nesting day: where the coaching minutes go in one shift
// ------------------------------------------------------------------------------
type Block = { label: string; min: number; what: string; fill: string; live?: boolean }

// Example shift. Short breaks are left out; lunch is shown so the day reads true.
const BLOCKS: Block[] = [
  { label: 'Huddle', min: 15, what: 'One fix from yesterday’s scored calls, said out loud', fill: 'bg-butter' },
  { label: 'Live calls', min: 105, what: 'SME listens in; the agent can raise a hand mid-call', fill: 'bg-sky', live: true },
  { label: 'Side-by-side', min: 15, what: 'Replay one call with the SME and agree one change', fill: 'bg-mint' },
  { label: 'Live calls', min: 120, what: 'Same call mix, the change tried on every call', fill: 'bg-sky', live: true },
  { label: 'Lunch', min: 30, what: 'Off the floor', fill: 'bg-paper' },
  { label: 'Live calls', min: 90, what: 'Harder call types added if the morning went well', fill: 'bg-sky', live: true },
  { label: 'Practice', min: 20, what: 'Three mock calls on the weakest call type of the day', fill: 'bg-peach' },
  { label: 'Scorecard', min: 15, what: 'QA on three calls, logged against the exit rule', fill: 'bg-butter' },
]

const total = BLOCKS.reduce((s, b) => s + b.min, 0)
const liveMin = BLOCKS.filter((b) => b.live).reduce((s, b) => s + b.min, 0)
const coachMin = BLOCKS.filter((b) => !b.live && b.label !== 'Lunch').reduce((s, b) => s + b.min, 0)
const hm = (n: number) => `${Math.floor(n / 60)}h ${String(Math.round(n % 60)).padStart(2, '0')}m`

export function NestingDay() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const step = useStepper(inView, BLOCKS.length, 500, 'day')

  return (
    <Figure
      title="One nesting shift: most of it is live calls, and the rest is aimed at tomorrow’s calls"
      caption="An example shift written for this post, not a published schedule. Short breaks are left out. The point is the shape: coaching, practice and scoring happen every day, in small blocks."
    >
      <div ref={ref}>
        <div className="flex h-9 w-full border-2 border-ink bg-paper" aria-hidden>
          {BLOCKS.map((b, i) => (
            <div
              key={`${b.label}-${i}`}
              className={`h-full border-r-2 border-ink transition-opacity duration-500 last:border-r-0 ${b.fill} ${step > i ? 'opacity-100' : 'opacity-0'}`}
              style={{ width: `${(b.min / total) * 100}%` }}
            />
          ))}
        </div>
        <ol className="mt-4 grid gap-2 sm:grid-cols-2">
          {BLOCKS.map((b, i) => (
            <li
              key={`${b.label}-${i}`}
              className={`flex gap-2.5 border-2 border-ink bg-paper p-2.5 transition-opacity duration-500 ${step > i ? 'opacity-100' : 'opacity-25'}`}
            >
              <span className={`mt-0.5 h-4 w-4 shrink-0 border-2 border-ink ${b.fill}`} aria-hidden />
              <div>
                <p className="tl-mono text-[10.5px] font-bold text-ink">
                  {b.label} · {b.min} min
                </p>
                <p className="text-[13px] leading-snug text-ink-2">{b.what}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <div className="border-2 border-ink bg-sky-soft p-3">
            <p className="tl-mono text-[10px] font-semibold text-ink-2">Live calls</p>
            <p className="font-mono text-xl font-bold text-ink">
              <CountUp value={liveMin} start={step >= BLOCKS.length} format={hm} />
            </p>
          </div>
          <div className="border-2 border-ink bg-sheet p-3 shadow-[4px_4px_0_var(--color-ink)]">
            <p className="tl-mono text-[10px] font-semibold text-ink-2">Coaching, practice, scoring</p>
            <p className="font-mono text-xl font-bold text-ink">
              <CountUp value={coachMin} start={step >= BLOCKS.length} format={hm} />
            </p>
          </div>
        </div>
      </div>
    </Figure>
  )
}
