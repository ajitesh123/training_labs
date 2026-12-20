'use client'

import { useEffect, useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// renewal with low usage: two takes of the same call, scored line by line
// ------------------------------------------------------------------------------
type Take = 'first' | 'second'

type Line = { who: 'Customer' | 'CSM'; text: string; ticks: number[] }

const RUBRIC = [
  'Says the usage number first',
  'Asks what got in the way before offering anything',
  'Offers a plan with a date',
  'No discount to hold the seat count',
] as const

const TAKES: Record<Take, { lines: Line[]; pass: boolean; stamp: string }> = {
  first: {
    lines: [
      { who: 'Customer', text: 'Finance wants us to cut to 14 seats at renewal.', ticks: [] },
      { who: 'CSM', text: 'I understand. If you stay at 40, I can take 20% off.', ticks: [] },
      { who: 'Customer', text: 'We’d still be paying for 26 seats nobody uses.', ticks: [] },
      { who: 'CSM', text: 'Okay. I’ll send over a quote for 14.', ticks: [] },
    ],
    pass: false,
    stamp: 'Renews at 14 seats',
  },
  second: {
    lines: [
      { who: 'Customer', text: 'Finance wants us to cut to 14 seats at renewal.', ticks: [] },
      { who: 'CSM', text: 'Fair question. Fourteen of forty are active. Before numbers, what got in the way for the other teams?', ticks: [0, 1, 3] },
      { who: 'Customer', text: 'Support never got trained. Their lead left in March.', ticks: [] },
      { who: 'CSM', text: 'Then I’ll run two sessions for support this month. If they aren’t active by February 15, we renew at 25.', ticks: [2] },
      { who: 'Customer', text: 'If support is using it, I can defend 40 to finance.', ticks: [] },
    ],
    pass: true,
    stamp: 'Plan agreed, date set',
  },
}

export function RenewalCall() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [take, setTake] = useState<Take>('first')
  const [touched, setTouched] = useState(false)
  const t = TAKES[take]
  const end = t.lines.length + 1
  const step = useStepper(inView, end, 1100, take)

  // After the first take finishes, play the second once unless the reader has taken over.
  useEffect(() => {
    if (touched || take !== 'first' || step < end) return
    const id = window.setTimeout(() => setTake('second'), 2600)
    return () => window.clearTimeout(id)
  }, [touched, take, step, end])

  const choose = (v: Take) => {
    setTouched(true)
    setTake(v)
  }
  const tickedAt = (row: number) => t.lines.findIndex((l) => l.ticks.includes(row)) + 1

  return (
    <Figure
      title="Renewal in 60 days, 14 of 40 seats active: two takes of the same call"
      caption="Example call and numbers. The rubric is the one from the CSM column of the role planner above; the second take passes it, the first fails every row."
    >
      <div ref={ref}>
        <Segmented<Take>
          label="Take"
          value={take}
          onChange={choose}
          options={[
            { value: 'first', label: 'First take' },
            { value: 'second', label: 'Second take' },
          ]}
        />
        <div className="mt-4 grid gap-3 md:grid-cols-[1.5fr_1fr]">
          <ol className="min-h-[17rem] space-y-2 border-2 border-ink bg-paper p-3">
            {t.lines.map((l, i) => (
              <li key={`${take}-${i}`} className="flex gap-2 text-[13.5px] leading-snug text-ink" style={printStyle(step > i, 0)}>
                <span
                  className={`tl-mono flex h-5 shrink-0 items-center border-2 border-ink px-1 text-[9px] font-bold ${
                    l.who === 'CSM' ? 'bg-mint' : 'bg-sky'
                  }`}
                >
                  {l.who}
                </span>
                <span>{l.text}</span>
              </li>
            ))}
          </ol>
          <div className="border-2 border-ink bg-sheet p-3">
            <p className="tl-mono mb-2 text-[10px] font-semibold text-ink-2">Rubric</p>
            <ul className="space-y-2">
              {RUBRIC.map((r, i) => {
                const at = tickedAt(i)
                const ok = t.pass && at > 0 && step >= at
                const miss = !t.pass && step >= end
                return (
                  <li key={r} className="flex items-start gap-2 text-[12.5px] leading-snug text-ink">
                    <span
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border-2 border-ink font-mono text-[10px] font-bold transition-colors duration-300 ${
                        ok ? 'bg-mint' : miss ? 'bg-peach' : 'bg-sheet'
                      }`}
                    >
                      {ok ? '✓' : miss ? '✗' : ''}
                    </span>
                    {r}
                  </li>
                )
              })}
            </ul>
            <span
              className={`tl-stamp mt-4 ${t.pass ? 'text-stamp-green' : 'text-stamp-red'}`}
              style={stampStyle(step >= end, 0, t.pass ? '-4deg' : '4deg')}
            >
              {t.stamp}
            </span>
          </div>
        </div>
      </div>
    </Figure>
  )
}
