'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, SliderField, useInView } from '@/components/blog/figures'
import { useReplay } from './fx'

// ------------------------------------------------------------------------------
// reach planner: how many weeks until every family has heard from you once
// ------------------------------------------------------------------------------
type Kind = 'call' | 'text'

// Planning minutes per family: a three-minute call plus dialing and a note; a one-sentence message.
const MINUTES: Record<Kind, number> = { call: 5, text: 1 }
const SCHOOL_WEEKS = 36
const WEEK_FILLS = ['bg-mint', 'bg-sky', 'bg-butter', 'bg-peach'] as const

export function ReachPlanner() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [kind, setKind] = useState<Kind>('call')
  const [roster, setRoster] = useState(28)
  const [perWeek, setPerWeek] = useState(20)
  const live = useReplay(inView, `${kind}-${roster}-${perWeek}`)

  const families = Math.floor(perWeek / MINUTES[kind])
  const weeks = Math.ceil(roster / families)
  const minutes = roster * MINUTES[kind]
  const tooLong = weeks > SCHOOL_WEEKS
  const square = roster <= 40 ? 'h-7 w-7' : roster <= 80 ? 'h-[22px] w-[22px]' : 'h-[18px] w-[18px]'

  return (
    <Figure
      title="How long until every family has heard from you once?"
      caption="Planning math, not data: five minutes per call (three to talk, two to dial and write a note) and one minute per message. Each square is a family; each color is a week. A school year is counted as 36 weeks."
    >
      <div ref={ref} className="grid gap-5 lg:grid-cols-[1fr_1.35fr]">
        <div className="space-y-4">
          <Segmented<Kind>
            label="Contact type"
            value={kind}
            onChange={setKind}
            options={[
              { value: 'call', label: 'Three-minute call' },
              { value: 'text', label: 'One-sentence text' },
            ]}
          />
          <SliderField label="Students on your roster" value={roster} min={10} max={150} step={1} onChange={setRoster} format={(n) => `${n}`} />
          <SliderField label="Minutes you set aside a week" value={perWeek} min={10} max={60} step={5} onChange={setPerWeek} format={(n) => `${n} min`} />
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className={`border-2 border-ink p-2 ${tooLong ? 'bg-peach' : 'bg-mint'}`}>
              <p className="tl-mono text-[9.5px] font-semibold text-ink-2">{weeks === 1 ? 'Week' : 'Weeks'}</p>
              <CountUp value={weeks} start={inView} className="font-mono text-2xl font-bold text-ink" />
            </div>
            <div className="border-2 border-ink bg-sheet p-2">
              <p className="tl-mono text-[9.5px] font-semibold text-ink-2">Total minutes</p>
              <CountUp value={minutes} start={inView} className="font-mono text-2xl font-bold text-ink" />
            </div>
          </div>
        </div>
        <div className="flex flex-col border-2 border-ink bg-paper p-3">
          <p className="tl-mono mb-2.5 text-[10.5px] font-semibold text-ink-2">
            {families} {families === 1 ? 'family' : 'families'} a week
          </p>
          <div className="flex flex-wrap gap-[5px]" role="img" aria-label={`${roster} families reached in ${weeks} weeks`}>
            {Array.from({ length: roster }, (_, i) => {
              const week = Math.floor(i / families)
              return (
                <span
                  key={i}
                  className={`${square} border-[1.5px] border-ink transition-colors duration-300 motion-reduce:transition-none ${
                    live ? WEEK_FILLS[week % WEEK_FILLS.length] : 'bg-sheet'
                  }`}
                  style={{ transitionDelay: `${Math.min(week * 180, 2600)}ms` }}
                />
              )
            })}
          </div>
          <p className="mt-auto pt-3 text-[13px] leading-snug text-ink">
            {tooLong
              ? 'That is longer than a school year. Send everyone a message first, and keep calls for the families you have not reached.'
              : kind === 'call'
                ? 'Start with the families you expect to call about a problem later. The good call has to come first.'
                : 'Short enough to repeat. The messages in the study above went out every week.'}
          </p>
        </div>
      </div>
    </Figure>
  )
}
