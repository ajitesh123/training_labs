'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { useStepper } from './fx'

// ------------------------------------------------------------------------------
// average and skilled negotiators, counted habit by habit
// ------------------------------------------------------------------------------
type Habit = 'praise' | 'counter' | 'reasons' | 'questions' | 'options'
type Row = { tab: string; unit: string; average: number; skilled: number; more: boolean; sounds: string; drill: string }

const HABITS: Record<Habit, Row> = {
  praise: {
    tab: 'Praising the offer',
    unit: 'times an hour',
    average: 10.8,
    skilled: 2.3,
    more: false,
    sounds: '“I think that’s a very fair price.” It tells the buyer they are being unfair, and persuades nobody.',
    drill: 'Ban five words in role play: fair, reasonable, generous, competitive, honest.',
  },
  counter: {
    tab: 'Instant counteroffers',
    unit: 'times an hour',
    average: 3.1,
    skilled: 1.7,
    more: false,
    sounds: '“We were thinking 40.” “How about 55?” The buyer is still thinking about their own number and hears a no.',
    drill: 'Ask one question about their proposal before you make yours. Every time.',
  },
  reasons: {
    tab: 'Reasons per argument',
    unit: 'reasons',
    average: 3.0,
    skilled: 1.8,
    more: false,
    sounds: '“There’s the support, and the roadmap, and also the discount.” The buyer picks the weakest one and argues with that.',
    drill: 'Write your three reasons down. Cross out two. Say the one that is left.',
  },
  questions: {
    tab: 'Asking questions',
    unit: '% of what they do',
    average: 9.6,
    skilled: 21.3,
    more: true,
    sounds: '“What is that number based on?” Questions get you facts, and time to think.',
    drill: 'Two questions before any number leaves your mouth.',
  },
  options: {
    tab: 'Options planned',
    unit: 'options per issue',
    average: 2.6,
    skilled: 5.1,
    more: true,
    sounds: 'For payment terms: 30 days, 60 days, half up front, quarterly, or annual with a price lock.',
    drill: 'Five options for each issue, on paper, before the call.',
  },
}
const MAX = 22

export function HabitCounter() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const [habit, setHabit] = useState<Habit>('praise')
  const h = HABITS[habit]
  const step = useStepper(inView, MAX, 60, habit)

  return (
    <Figure
      title="Researchers sat in on real negotiations and counted. Pick a habit"
      caption="49 negotiators rated effective by both sides, watched over 103 sessions and compared with an average group. Many were union and contract negotiators, not sales reps, and the study is from 1978. The examples and drills are ours."
      source="Rackham and Carlisle, The Effective Negotiator, parts I and II, Journal of European Industrial Training, 1978."
    >
      <div ref={ref}>
        <Segmented<Habit>
          label="Habit"
          value={habit}
          onChange={setHabit}
          options={(Object.keys(HABITS) as Habit[]).map((k) => ({ value: k, label: HABITS[k].tab }))}
        />
        <div className="mt-5 space-y-4">
          <Tally who="Average" value={h.average} unit={h.unit} step={step} fill="bg-peach" />
          <Tally who="Skilled" value={h.skilled} unit={h.unit} step={step} fill="bg-mint" />
        </div>
        <div key={habit} className="blog-fade-up mt-5 grid gap-3 sm:grid-cols-2">
          <div className="border-2 border-ink bg-paper p-3.5">
            <p className="tl-mono text-[10.5px] font-semibold text-ink-2">{h.more ? 'Do more of this' : 'Do less of this'}</p>
            <p className="mt-1 text-[14.5px] leading-snug text-ink">{h.sounds}</p>
          </div>
          <div className="border-2 border-ink bg-butter p-3.5">
            <p className="tl-mono text-[10.5px] font-semibold text-ink">Drill</p>
            <p className="mt-1 text-[14.5px] font-semibold leading-snug text-ink">{h.drill}</p>
          </div>
        </div>
      </div>
    </Figure>
  )
}

type TallyProps = { who: string; value: number; unit: string; step: number; fill: string }

/** One block per unit; the last block is cut to the fraction. */
function Tally({ who, value, unit, step, fill }: TallyProps) {
  const blocks = Math.ceil(value)
  const shown = Math.min(value, step)
  return (
    <div>
      <p className="mb-1.5 flex items-baseline justify-between gap-3 text-[14px] text-ink">
        <span className="font-semibold">{who}</span>
        <span>
          <span className="font-mono text-[18px] font-bold tabular-nums">{(step >= blocks ? value : shown).toFixed(1)}</span>{' '}
          <span className="text-[12.5px] text-ink-2">{unit}</span>
        </span>
      </p>
      <div aria-hidden className="flex min-h-[34px] flex-wrap gap-1 border-2 border-ink bg-paper p-1.5">
        {Array.from({ length: blocks }, (_, i) => {
          const part = Math.min(value - i, 1)
          return (
            <span
              key={i}
              className={`h-[18px] border-2 border-ink transition-[opacity,scale] duration-200 ease-out motion-reduce:transition-none ${fill} ${
                step > i ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
              }`}
              style={{ width: `${Math.max(part * 18, 5)}px` }}
            />
          )
        })}
      </div>
    </div>
  )
}
