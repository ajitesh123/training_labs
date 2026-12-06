'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, SliderField, useInView } from '@/components/blog/figures'
import { plan } from './content'
import { stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// the four-week plan board
// ------------------------------------------------------------------------------
type Week = '1' | '2' | '3' | '4'
type Day = { day: string; learn: string; drill: string }

const WEEKS: Record<Week, { theme: string; days: Day[]; pass: string }> = {
  '1': {
    theme: 'Ask before you pitch',
    days: [
      { day: 'Mon', learn: 'Write a buyer brief: who buys, their problem, what they use today', drill: 'Explain that problem back in 30 seconds, three times' },
      { day: 'Tue', learn: 'Open vs closed questions', drill: 'Three calls with a buyer who gives one-word answers' },
      { day: 'Wed', learn: 'Questions about impact: “what happens if…”', drill: 'Three calls; find one cost of the problem' },
      { day: 'Thu', learn: 'Summarizing in one sentence', drill: 'Three calls; summarize before any pitch' },
      { day: 'Fri', learn: 'Score the week', drill: 'Three recorded calls against the pass mark' },
    ],
    pass: 'Two open questions and a one-line summary before you mention the product, three calls in a row.',
  },
  '2': {
    theme: 'Open the call and explain value',
    days: [
      { day: 'Mon', learn: 'Openers for an inbound lead and a cold call', drill: 'The same opener to three different buyers' },
      { day: 'Tue', learn: 'Features into benefits', drill: 'The “so what?” drill: partner asks after every feature' },
      { day: 'Wed', learn: 'A 30-second value statement', drill: 'Deliver it to three buyer types' },
      { day: 'Thu', learn: 'Tie each benefit to the buyer’s words', drill: 'Three calls; reuse one phrase the buyer said' },
      { day: 'Fri', learn: 'Score the week', drill: 'Three recorded calls against the pass mark' },
    ],
    pass: 'Every benefit you mention connects to something the buyer said earlier in the call.',
  },
  '3': {
    theme: 'Handle pushback',
    days: [
      { day: 'Mon', learn: 'List the five objections you will hear most', drill: 'Price, three times' },
      { day: 'Tue', learn: 'Clarify before you answer', drill: '“Just send me some information”' },
      { day: 'Wed', learn: 'Acknowledge, ask, answer, check', drill: '“We already use something”' },
      { day: 'Thu', learn: 'When no means no', drill: '“Not interested”, with a stop rule' },
      { day: 'Fri', learn: 'Score the week', drill: 'A mixed set of objections, recorded' },
    ],
    pass: 'A clarifying question before every answer, and you stop politely after a second clear no.',
  },
  '4': {
    theme: 'Run the whole call',
    days: [
      { day: 'Mon', learn: 'Asking for a next step with a date', drill: 'Three call endings; each books a time' },
      { day: 'Tue', learn: 'The full call in order', drill: 'Two 8-minute calls, start to finish' },
      { day: 'Wed', learn: 'Your weakest part, from the recordings', drill: 'Three short calls on that part only' },
      { day: 'Thu', learn: 'A harder, skeptical buyer', drill: 'Two full calls' },
      { day: 'Fri', learn: 'Final check', drill: 'Three full recorded calls' },
    ],
    pass: 'Three full calls in a row that each end with a specific next step on a specific day.',
  },
}

export function PlanBoard() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [week, setWeek] = useState<Week>('1')
  const live = useReplay(inView, week)
  const w = WEEKS[week]

  return (
    <Figure
      title="Four weeks, five days each: what to learn, what to drill, and the mark to move on"
      caption="A plan written for this post. Each session is 30 minutes: about 10 to learn, 15 to drill and 5 to listen back to one recording. Swap the example product and buyers for your own."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Week>
            label="Choose a week"
            value={week}
            onChange={setWeek}
            options={(Object.keys(WEEKS) as Week[]).map((k) => ({ value: k, label: `Week ${k}` }))}
          />
          <p className="tl-mono text-[11px] font-semibold text-ink">{w.theme}</p>
        </div>
        <div className="grid gap-2 sm:grid-cols-5">
          {w.days.map((d, i) => (
            <div
              key={`${week}-${d.day}`}
              className={`flex flex-col border-2 border-ink p-2.5 ${d.day === 'Fri' ? 'bg-butter' : 'bg-paper'} ${live ? 'blog-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${i * 110}ms` }}
            >
              <p className="tl-mono mb-1.5 text-[10.5px] font-bold text-ink">{d.day}</p>
              <p className="tl-mono text-[9.5px] text-ink-2">Learn</p>
              <p className="mb-2 text-[12.5px] leading-snug text-ink">{d.learn}</p>
              <p className="tl-mono text-[9.5px] text-ink-2">Drill</p>
              <p className="text-[12.5px] font-semibold leading-snug text-ink">{d.drill}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-2 border-ink bg-mint p-3 shadow-[5px_5px_0_var(--color-ink)]">
          <div className="min-w-0 flex-1 basis-56">
            <p className="tl-mono mb-1 text-[10px] text-ink-2">Pass mark to move on</p>
            <p className="text-[14px] font-semibold leading-snug text-ink">{w.pass}</p>
          </div>
          <span className="tl-stamp shrink-0 text-[10px] text-stamp-green" style={stampStyle(live, 0.8, '-6deg')}>
            Week {week} done
          </span>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// how many practice calls your plan really gives you
// ------------------------------------------------------------------------------
const MAX_TILES = 120

export function PracticeCallsCalc() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [days, setDays] = useState(plan.days)
  const [calls, setCalls] = useState(plan.calls)
  const [minutes, setMinutes] = useState(plan.minutes)
  const [weeks, setWeeks] = useState(plan.weeks)
  const total = days * calls * weeks
  const selling = total * minutes
  const daily = calls * minutes + 15
  const shown = Math.min(total, MAX_TILES)

  return (
    <Figure
      title="How many practice calls does your plan give you?"
      caption="Defaults are this guide’s plan: five days a week, three five-minute calls a session, for four weeks. Session length adds about 15 minutes for learning and listening back. Change the inputs to fit your week."
    >
      <div ref={ref} className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4">
          <SliderField label="Practice days a week" value={days} min={1} max={7} step={1} onChange={setDays} format={(n) => `${n}`} />
          <SliderField label="Calls per session" value={calls} min={1} max={6} step={1} onChange={setCalls} format={(n) => `${n}`} />
          <SliderField label="Minutes per call" value={minutes} min={3} max={10} step={1} onChange={setMinutes} format={(n) => `${n} min`} />
          <SliderField label="Weeks" value={weeks} min={1} max={8} step={1} onChange={setWeeks} format={(n) => `${n}`} />
        </div>
        <div className="border-2 border-ink bg-paper p-5">
          <p className="tl-mono text-[10.5px] text-ink-2">Practice calls</p>
          <CountUp value={total} start={inView} className="block font-mono text-4xl font-bold text-ink" />
          <p className="mb-4 text-sm text-ink-2">
            <CountUp value={selling} start={inView} className="font-semibold text-ink" /> minutes selling out loud ·{' '}
            <CountUp value={daily} start={inView} className="font-semibold text-ink" /> min a session
          </p>
          <div className="flex flex-wrap gap-1" aria-hidden>
            {Array.from({ length: shown }, (_, i) => (
              <span
                key={i}
                className={`h-3 w-3 border-[1.5px] border-ink transition-colors duration-300 motion-reduce:transition-none ${inView ? 'bg-sky' : 'bg-sheet'}`}
                style={{ transitionDelay: `${Math.min(i * 12, 1400)}ms` }}
              />
            ))}
          </div>
          {total > MAX_TILES && <p className="tl-mono mt-2 text-[10px] text-ink-2">+{total - MAX_TILES} more</p>}
        </div>
      </div>
    </Figure>
  )
}
