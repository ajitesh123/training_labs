'use client'

import { useEffect, useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { printStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// evaluation calendar: what to collect on day 0, week 1, weekly, day 30 and day 60
// ------------------------------------------------------------------------------
type Stop = { id: string; when: string; name: string; at: number; collect: string[]; from: string; owner: string }

// `at` is the marker position along the line, in percent of 60 days.
const STOPS: Stop[] = [
  {
    id: 'd0',
    when: 'Day 0',
    name: 'Baseline',
    at: 0,
    collect: [
      'Score every rep in both teams on one fixed scenario',
      'Confidence on the target conversation, 1 to 5',
      'Practice conversations each rep had last month',
    ],
    from: 'Scored recordings, a three-question survey',
    owner: 'Pilot lead',
  },
  {
    id: 'w1',
    when: 'Week 1',
    name: 'Start',
    at: 11.7,
    collect: ['Invited vs started a first session', 'Setup hours, by person', 'Pulse: “Was this week’s scenario like your real calls?”'],
    from: 'Tool log, admin timesheet, one-question pulse',
    owner: 'Admin',
  },
  {
    id: 'w24',
    when: 'Weeks 2 to 4',
    name: 'Every Friday',
    at: 35,
    collect: ['Sessions per rep against the plan', 'Manager review minutes', 'Barriers log: what stopped practice this week'],
    from: 'Usage export, manager note, short pulse',
    owner: 'Manager',
  },
  {
    id: 'd30',
    when: 'Day 30',
    name: 'Close',
    at: 50,
    collect: [
      'Rescore the same scenario for both teams, scored blind',
      'Six-question survey (behavior, not satisfaction)',
      'Interview the three heaviest and three lightest users',
    ],
    from: 'Recordings, survey, 15-minute interviews',
    owner: 'Pilot lead',
  },
  {
    id: 'd60',
    when: 'Day 60',
    name: 'Follow-up',
    at: 100,
    collect: ['Who still practices with no reminders', 'Two observed real calls per rep', 'Cost at full size: seats, minutes, admin hours'],
    from: 'Usage export, call reviews, finance',
    owner: 'Manager and finance',
  },
]

const CYCLE_MS = 3200

export function EvaluationCalendar() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [picked, setPicked] = useState<number | null>(null)
  const [auto, setAuto] = useState(0)
  const idx = picked ?? auto % STOPS.length
  const stop = STOPS[idx]
  const drawn = useReplay(inView, 'line')
  const live = useReplay(inView, stop.id)

  // walk through the stops once so a scroller sees the whole calendar
  useEffect(() => {
    if (!inView || picked !== null || auto >= STOPS.length - 1) return
    const id = window.setTimeout(() => setAuto((a) => a + 1), CYCLE_MS)
    return () => window.clearTimeout(id)
  }, [inView, picked, auto])

  return (
    <Figure
      title="The evaluation calendar: what to collect, when, and who owns it"
      caption="Example plan for a 30-day pilot with a 30-day follow-up. Tap a point on the line to see what to collect then. The monitoring fields (measure, source, timing, owner) follow the Australian Treasury’s pilot evaluation guide."
      source="Australian Treasury, Evaluating pilot programs (July 2025); Kirkpatrick Partners on pulse checks during launch."
    >
      <div ref={ref}>
        <div className="relative mx-3 mb-14 mt-4 h-1 sm:mx-6">
          <div
            className="absolute left-0 top-0 h-1 bg-ink transition-[width] duration-[1400ms] ease-out motion-reduce:transition-none"
            style={{ width: drawn ? '100%' : '0%' }}
          />
          {STOPS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setPicked(i)}
              aria-pressed={i === idx}
              aria-label={`${s.when}: ${s.name}`}
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
              style={{ left: `${s.at}%` }}
            >
              <span
                className={`block h-5 w-5 border-2 border-ink transition-all duration-300 ${
                  i === idx ? 'scale-125 bg-butter shadow-[3px_3px_0_var(--color-ink)]' : drawn ? 'bg-sheet' : 'bg-paper opacity-0'
                }`}
              />
              <span
                className={`tl-mono absolute left-1/2 top-7 -translate-x-1/2 whitespace-nowrap text-[9.5px] font-semibold sm:text-[10.5px] ${
                  i === idx ? 'text-ink' : 'text-ink-2'
                } ${i % 2 === 1 ? 'max-sm:top-11' : ''}`}
              >
                {s.when}
              </span>
            </button>
          ))}
        </div>

        <div className="border-2 border-ink bg-paper p-4 shadow-[5px_5px_0_var(--color-ink)]">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-ink pb-2">
            <p className="text-[15px] font-semibold text-ink">
              {stop.when}: {stop.name}
            </p>
            <p className="tl-mono text-[10px] font-semibold text-ink-2">Owner: {stop.owner}</p>
          </div>
          <ul className="space-y-1.5">
            {stop.collect.map((c, i) => (
              <li key={c} className="flex gap-2 text-[13.5px] leading-snug text-ink">
                <span className="tl-mono mt-0.5 shrink-0 text-[10px] font-bold text-ink-2">{String(i + 1).padStart(2, '0')}</span>
                <span style={printStyle(live, 0.1 + i * 0.35)}>{c}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[12px] text-ink-2">
            <span className="tl-mono mr-1.5 font-semibold text-ink">From</span>
            {stop.from}
          </p>
        </div>
      </div>
    </Figure>
  )
}
