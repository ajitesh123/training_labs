'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, type Segment, SliderField, StackedBar, useInView } from '@/components/blog/figures'
import { DESK_WAGE } from './content'
import { SCENARIOS } from './data'
import { GROUP_FILL } from './figures-hero'

const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`
const usd2 = (n: number) => `$${n.toFixed(2)}`

// ------------------------------------------------------------------------------
// incidental hold: what is charged, what is held, and when the bank lets go
// ------------------------------------------------------------------------------
type Bank = 'hilton' | 'marriott' | 'ihg'
const ROOM = 2 * 189
const INCIDENTALS = 150
const USED = 20
const HELD = ROOM + INCIDENTALS

const BANKS: Record<Bank, { label: string; when: string; who: string }> = {
  hilton: { label: 'Within 72 hours', when: 'within 72 hours of checkout, sometimes longer', who: 'Hilton' },
  marriott: { label: '3 to 7 business days', when: 'in 3 to 7 business days at most banks', who: 'Marriott' },
  ihg: { label: 'Up to 30 business days', when: 'in up to 30 business days, depending on the bank', who: 'IHG' },
}

export function HoldBars() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [bank, setBank] = useState<Bank>('marriott')
  const b = BANKS[bank]
  const moments: { title: string; note: string; segments: Segment[] }[] = [
    {
      title: 'Check-in',
      note: 'Hold placed for the room and incidentals',
      segments: [
        { label: 'Charged', value: 0, colorClass: 'bg-sky' },
        { label: 'Held, not charged', value: HELD, colorClass: 'bg-butter' },
      ],
    },
    {
      title: 'Checkout',
      note: 'Room and one $20 room-service charge are billed; the hotel releases the rest',
      segments: [
        { label: 'Charged', value: ROOM + USED, colorClass: 'bg-sky' },
        { label: 'Held, not charged', value: INCIDENTALS - USED, colorClass: 'bg-butter' },
      ],
    },
    {
      title: 'Bank releases it',
      note: `${b.who} tells guests: ${b.when}`,
      segments: [
        { label: 'Charged', value: ROOM + USED, colorClass: 'bg-sky' },
        { label: 'Held, not charged', value: 0, colorClass: 'bg-butter' },
      ],
    },
  ]

  return (
    <Figure
      title="The $130 the guest is asking about: held at checkout, freed by the bank"
      caption={`Example numbers: two nights at $189 ($${ROOM}), a $${INCIDENTALS} incidental hold and one $${USED} charge. On a debit card the held amount is the guest’s cash; on a credit card it is available credit. Timings are what each brand’s help page tells guests, and the card’s bank decides.`}
      source="Marriott help center (October 2026); IHG help center; Hilton Honors payment FAQ; Nebraska Department of Banking and Finance, read December 2026."
    >
      <div ref={ref}>
        <Segmented<Bank>
          label="Release time"
          value={bank}
          onChange={setBank}
          options={(Object.keys(BANKS) as Bank[]).map((k) => ({ value: k, label: BANKS[k].label }))}
        />
        <div className="mt-5 space-y-5">
          {moments.map((m) => (
            <div key={m.title}>
              <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-ink">{m.title}</p>
                <p className="text-xs text-ink-2">{m.note}</p>
              </div>
              <StackedBar segments={m.segments} start={inView} format={usd} scaleMax={HELD} />
            </div>
          ))}
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// practice planner: how long until every agent has played all twelve
// ------------------------------------------------------------------------------
const RUN_MIN = 5
const ROUND_MIN = SCENARIOS.length * RUN_MIN * 2

export function PracticePlanner() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [runs, setRuns] = useState(1)
  const [shifts, setShifts] = useState(4)
  const [agents, setAgents] = useState(8)
  const perWeek = runs * shifts
  const weeks = Math.ceil(SCENARIOS.length / perWeek)
  const perAgent = (ROUND_MIN / 60) * DESK_WAGE

  return (
    <Figure
      title="How fast does a team get through all twelve scripts?"
      caption={`Example assumptions: each run takes about ${RUN_MIN} minutes (three to play, two to score), and every run needs a colleague as the guest, so each agent spends about ${ROUND_MIN} minutes on a full round. Wage cost uses the May 2025 median for hotel desk clerks, $${DESK_WAGE} an hour, before benefits.`}
      source="BLS Occupational Employment and Wage Statistics, May 2025, via O*NET OnLine."
    >
      <div ref={ref} className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4">
          <SliderField label="Runs per agent, per shift" value={runs} min={1} max={3} step={1} onChange={setRuns} format={(n) => `${n}`} />
          <SliderField label="Shifts per week" value={shifts} min={2} max={6} step={1} onChange={setShifts} format={(n) => `${n}`} />
          <SliderField label="Agents on the team" value={agents} min={2} max={40} step={1} onChange={setAgents} format={(n) => `${n}`} />
        </div>
        <div className="border-2 border-ink bg-paper p-4">
          <p className="tl-mono text-[10.5px] text-ink-2">All twelve, once, in</p>
          <CountUp
            value={weeks}
            start={inView}
            format={(n) => `${Math.round(n)} ${Math.round(n) === 1 ? 'week' : 'weeks'}`}
            className="block font-mono text-4xl font-bold text-ink"
          />
          <div className="mt-3 grid grid-cols-6 gap-1">
            {SCENARIOS.map((s, i) => {
              const week = Math.floor(i / perWeek)
              return (
                <span
                  key={s.id}
                  className={`h-6 border-2 border-ink transition-colors duration-300 ${inView ? GROUP_FILL[s.group] : 'bg-sheet'}`}
                  style={{ transitionDelay: `${week * 350 + (i % perWeek) * 60}ms` }}
                  title={`Week ${week + 1}: ${s.title}`}
                />
              )
            })}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
            <p className="border-2 border-ink bg-sheet p-2 text-ink-2">
              <CountUp value={perAgent} start={inView} format={usd2} className="block font-mono text-lg font-bold text-ink" />
              wages per agent
            </p>
            <p className="border-2 border-ink bg-sheet p-2 text-ink-2">
              <CountUp value={perAgent * agents} start={inView} format={usd} className="block font-mono text-lg font-bold text-ink" />
              for the team
            </p>
          </div>
        </div>
      </div>
    </Figure>
  )
}
