'use client'

import { useState } from 'react'
import { CountUp, Figure, SliderField, useInView } from '@/components/blog/figures'
import { useReplay, useStepper } from './fx'

// ------------------------------------------------------------------------------
// one bank, the same six days of training, two calendars
// ------------------------------------------------------------------------------
const DAYS = 35
const BLOCK = [0, 1, 2, 3, 4, 5]
// The paper says four to seven days of work between units; five is drawn here.
const SPREAD = [0, 6, 12, 18, 24, 30]
const pct = (n: number) => `${n > 0 ? '+' : n < 0 ? '−' : ''}${Math.abs(n).toFixed(1)}%`

export function SpacedStudy() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const step = useStepper(inView, DAYS + 4, 70, 'study')
  const done = step > DAYS

  return (
    <Figure
      title="The same six days of sales training. Only the calendar changed"
      caption="64 sales staff at a large German bank, 32 in each group. Revenue per employee was compared at branch level four months later, so it is a small study. The bank’s other branches also lost revenue in that period, more than the six-days-in-a-row group did."
      source="Kauffeld and Lehmann-Willenbrock, Journal of European Industrial Training, 2010."
    >
      <div ref={ref} className="space-y-5">
        <Row title="Six days in a row" days={BLOCK} step={step} value={-4.38} done={done} fill="bg-peach" />
        <Row title="One day, then back to work, six times" days={SPREAD} step={step} value={6.45} done={done} fill="bg-mint" />
      </div>
    </Figure>
  )
}

type RowProps = { title: string; days: number[]; step: number; value: number; done: boolean; fill: string }

function Row({ title, days, step, value, done, fill }: RowProps) {
  const width = `${(Math.abs(value) / 8) * 50}%`
  return (
    <div className="border-2 border-ink bg-paper p-3.5">
      <div className="mb-2.5 flex items-baseline justify-between gap-3">
        <p className="text-[15px] font-semibold text-ink">{title}</p>
        <p className="tl-mono shrink-0 text-[10px] text-ink-2">6 training days</p>
      </div>
      <div aria-hidden className="grid grid-cols-[repeat(35,minmax(0,1fr))] gap-[2px] sm:gap-1">
        {Array.from({ length: DAYS }, (_, d) => {
          const on = step > d
          const training = days.includes(d)
          return (
            <span
              key={d}
              className={`h-7 border transition-colors duration-200 motion-reduce:transition-none sm:h-8 ${
                on && training ? `border-ink ${fill}` : on ? 'border-ink/35 bg-sheet' : 'border-ink/15 bg-transparent'
              }`}
            />
          )
        })}
      </div>
      <p className="tl-mono mt-1.5 flex justify-between text-[9.5px] text-ink-2">
        <span>Day 1</span>
        <span>Day {DAYS}</span>
      </p>
      <div className="mt-3 flex items-center gap-3">
        <p className="w-[86px] shrink-0 text-[12px] leading-tight text-ink-2">Revenue per employee</p>
        <div className="relative h-7 flex-1 border-2 border-ink bg-sheet">
          <span aria-hidden className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-ink" />
          <div
            className={`absolute inset-y-0 transition-[width] duration-1000 ease-out motion-reduce:transition-none ${fill} ${
              value > 0 ? 'left-1/2 border-r-2' : 'right-1/2 border-l-2'
            } border-ink`}
            style={{ width: done ? width : '0%' }}
          />
        </div>
        <CountUp value={value} start={done} format={pct} className="w-[58px] shrink-0 text-right font-mono text-[15px] font-bold text-ink" />
      </div>
    </div>
  )
}

// ------------------------------------------------------------------------------
// gap finder: how long after training to bring it back
// ------------------------------------------------------------------------------
type Point = { last: number; gap: number; gain: number }

// Days until the test, best gap (interpolated by the authors), and recall gain over a same-day review.
const POINTS: Point[] = [
  { last: 7, gap: 3, gain: 10 },
  { last: 35, gap: 8, gain: 59 },
  { last: 70, gap: 12, gain: 111 },
  { last: 350, gap: 27, gain: 77 },
]

const PRESETS = [
  { label: 'A launch next week', value: 7 },
  { label: 'This quarter', value: 70 },
  { label: 'All year', value: 350 },
] as const

function bestGap(last: number): number {
  const hi = Math.max(POINTS.findIndex((p) => p.last >= last), 1)
  const a = POINTS[hi - 1]
  const b = POINTS[hi]
  return Math.round(a.gap + ((last - a.last) / (b.last - a.last)) * (b.gap - a.gap))
}

const nearest = (last: number) => POINTS.reduce((m, p) => (Math.abs(p.last - last) < Math.abs(m.last - last) ? p : m))
const span = (n: number) => (n >= 28 ? `${n} days, ${Math.round(n / 7)} weeks` : `${n} days`)

export function GapFinder() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [last, setLast] = useState(70)
  const live = useReplay(inView, 'gap')
  const gap = bestGap(last)
  const near = nearest(last)
  const at = (gap / (gap + last)) * 100

  return (
    <Figure
      title="When should the first follow-up happen? Slide to how long the skill must last"
      caption="Between the four delays the researchers tested, this draws a straight line. They taught trivia facts to adults online, with one review, so use the answer as a starting point for a sales skill and shorten it if reps fail the first follow-up."
      source="Cepeda, Vul, Rohrer, Wixted and Pashler, Psychological Science, 2008. More than 1,350 people."
    >
      <div ref={ref} className="space-y-5">
        <div role="group" aria-label="Common cases" className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.value}
              type="button"
              onClick={() => setLast(p.value)}
              aria-pressed={last === p.value}
              className={`tl-mono cursor-pointer border-2 border-ink px-3 py-1.5 text-[11.5px] font-semibold transition-colors ${
                last === p.value ? 'bg-ink text-sheet' : 'bg-sheet text-ink hover:bg-butter'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <SliderField label="It must still work after" value={last} min={7} max={350} step={7} onChange={setLast} format={span} />

        <div className="border-2 border-ink bg-paper px-4 pb-4 pt-12">
          <div className="relative h-5 border-2 border-ink bg-sheet">
            <div
              className="absolute inset-y-0 left-0 border-r-2 border-ink bg-butter transition-[width] duration-700 ease-out motion-reduce:transition-none"
              style={{ width: live ? `${at}%` : '0%' }}
            />
            <div
              className="absolute bottom-full mb-1 -translate-x-1/2 transition-[left] duration-700 ease-out motion-reduce:transition-none"
              style={{ left: live ? `${Math.max(at, 12)}%` : '12%' }}
            >
              <p className="tl-mono whitespace-nowrap border-2 border-ink bg-mint px-2 py-1 text-[11px] font-bold text-ink">Follow up</p>
            </div>
          </div>
          <p className="tl-mono mt-2 flex justify-between text-[10px] font-semibold text-ink-2">
            <span>Training</span>
            <span>Still works</span>
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-[1fr_1.6fr]">
          <div className="border-2 border-ink bg-butter p-3.5 shadow-[5px_5px_0_var(--color-ink)]">
            <p className="tl-mono text-[10px] font-semibold text-ink-2">Wait about</p>
            <p className="font-mono text-3xl font-bold text-ink">
              <CountUp value={gap} start={inView} durationMs={500} /> days
            </p>
            <p className="text-xs text-ink-2">before the first follow-up</p>
          </div>
          <div className="border-2 border-ink bg-sheet p-3.5">
            <p className="text-[14.5px] leading-snug text-ink">
              The nearest delay in the study was {near.last} days. There, people who reviewed after the best gap recalled{' '}
              <strong>{near.gain}% more</strong> than people who reviewed within minutes of the first session.
            </p>
          </div>
        </div>
      </div>
    </Figure>
  )
}
