'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, SliderField, useInView } from '@/components/blog/figures'
import { plan } from './content'
import { useReplay } from './fx'

// ------------------------------------------------------------------------------
// the hours question: a week that fits federal limits for 14 and 15 year olds
// ------------------------------------------------------------------------------
type Age = 'young' | 'older'
type Season = 'school' | 'summer'
type Block = { day: number; from: number; to: number }

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const FIRST = 7
const LAST = 21
const HOURS = LAST - FIRST

const weekdays = (from: number, to: number): Block[] => [0, 1, 2, 3, 4].map((day) => ({ day, from, to }))

const SCHEDULES: Record<Age, Record<Season, { blocks: Block[]; cap: number | null; answer: string }>> = {
  young: {
    school: {
      blocks: [...weekdays(16, 19), { day: 5, from: 9, to: 12 }],
      cap: 18,
      answer: '“After school from 4 to 7 on weekdays, and Saturday mornings. That’s 18 hours, the most I can work in a school week.”',
    },
    summer: {
      blocks: weekdays(9, 17),
      cap: 40,
      answer: '“Weekdays 9 to 5 in summer, up to 40 hours a week, and I can do evenings until 9.”',
    },
  },
  older: {
    school: {
      blocks: [...[0, 2, 4].map((day) => ({ day, from: 16, to: 20 })), { day: 5, from: 10, to: 18 }],
      cap: null,
      answer: '“Monday, Wednesday and Friday from 4 to 8, and all day Saturday. I keep Tuesdays and Thursdays for practice.”',
    },
    summer: {
      blocks: [...weekdays(8, 16), { day: 5, from: 9, to: 13 }],
      cap: null,
      answer: '“Weekdays 8 to 4 and Saturday mornings, about 44 hours. I’m free all summer except the first week of August.”',
    },
  },
}

export function HoursCheck() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [age, setAge] = useState<Age>('young')
  const [season, setSeason] = useState<Season>('school')
  const live = useReplay(inView, `${age}-${season}`)
  const s = SCHEDULES[age][season]
  const total = s.blocks.reduce((sum, b) => sum + (b.to - b.from), 0)
  const windowEnd = age === 'young' ? (season === 'summer' ? 21 : 19) : LAST
  const inSchool = (day: number, h: number) => season === 'school' && day < 5 && h >= 8 && h < 15

  return (
    <Figure
      title="“What hours can you work?” A week a student can honestly offer, by age"
      caption="Example schedules written for this post. Federal limits for 14 and 15 year olds: outside school hours only, no more than 3 hours on a school day, 18 hours in a school week, 8 hours on a non-school day and 40 hours in a non-school week, between 7 a.m. and 7 p.m. (9 p.m. from June 1 through Labor Day). Federal law sets no hour limits at 16 and 17; many states add their own. School hours are shown as 8 to 3 for illustration."
      source="U.S. Department of Labor, YouthRules; youth.gov; both read December 25, 2026."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap gap-3">
          <Segmented<Age>
            label="Student age"
            value={age}
            onChange={setAge}
            options={[
              { value: 'young', label: 'Age 14 or 15' },
              { value: 'older', label: 'Age 16 or 17' },
            ]}
          />
          <Segmented<Season>
            label="Season"
            value={season}
            onChange={setSeason}
            options={[
              { value: 'school', label: 'School week' },
              { value: 'summer', label: 'Summer' },
            ]}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-[1.4fr_1fr]">
          <div className="border-2 border-ink bg-paper p-2">
            <div className="grid grid-cols-[28px_repeat(7,1fr)] gap-px">
              <span />
              {DAYS.map((d) => (
                <span key={d} className="tl-mono text-center text-[9.5px] font-bold text-ink-2">
                  {d}
                </span>
              ))}
              {Array.from({ length: HOURS }, (_, r) => FIRST + r).map((h) => (
                <div key={h} className="contents">
                  <span className="tl-mono pr-1 text-right text-[8.5px] leading-[14px] text-ink-2">{h % 2 === 1 ? `${((h + 11) % 12) + 1}${h < 12 ? 'a' : 'p'}` : ''}</span>
                  {DAYS.map((d, day) => {
                    const block = s.blocks.find((b) => b.day === day && h >= b.from && h < b.to)
                    const outside = h >= windowEnd
                    return (
                      <span
                        key={d}
                        className={`relative h-[14px] border border-ink/15 ${outside ? 'bg-ink/15' : inSchool(day, h) ? 'bg-sky-soft' : 'bg-sheet'}`}
                      >
                        {block && (
                          <span
                            className="absolute inset-0 origin-top border-x-2 border-ink bg-butter transition-transform duration-500 ease-out"
                            style={{ transform: live ? 'scaleY(1)' : 'scaleY(0)', transitionDelay: `${day * 90 + (h - block.from) * 40}ms` }}
                          />
                        )}
                      </span>
                    )
                  })}
                </div>
              ))}
            </div>
            <div className="tl-mono mt-2 flex flex-wrap gap-3 text-[9.5px] text-ink-2">
              <span><span className="mr-1 inline-block h-2.5 w-2.5 border border-ink bg-butter" />Offered hours</span>
              <span><span className="mr-1 inline-block h-2.5 w-2.5 border border-ink bg-sky-soft" />School</span>
              <span><span className="mr-1 inline-block h-2.5 w-2.5 border border-ink bg-ink/15" />Not allowed</span>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <div className="border-2 border-ink bg-sheet p-3">
              <p className="tl-mono text-[10px] font-bold text-ink-2">Hours offered this week</p>
              <p className="font-mono text-3xl font-bold text-ink">
                <CountUp value={total} start={inView} />
                <span className="text-base text-ink-2"> / {s.cap ?? 'no federal cap'}</span>
              </p>
            </div>
            <div className="border-2 border-ink bg-paper p-3 shadow-[4px_4px_0_var(--color-ink)]">
              <p className="tl-mono text-[10px] font-bold text-ink-2">The answer</p>
              <p className="mt-1 text-[13.5px] leading-snug text-ink">{s.answer}</p>
            </div>
          </div>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// volunteer planner: how many interviewers a grade-level event needs
// ------------------------------------------------------------------------------
const MAX_ICONS = 60

export function VolunteerPlanner() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [students, setStudents] = useState(plan.students)
  const [slot, setSlot] = useState(plan.slotMinutes)
  const [hours, setHours] = useState(plan.eventHours)
  const perVolunteer = Math.max(1, Math.floor((hours * 60) / slot))
  const volunteers = Math.ceil(students / perVolunteer)
  const spares = Math.ceil(volunteers * 0.1)
  const icons = Math.min(volunteers + spares, MAX_ICONS)

  return (
    <Figure
      title="How many volunteer interviewers does your event need?"
      caption="Defaults are example inputs: 320 students, 20-minute slots and a four-hour event. Spares are our suggestion, 10% extra for no-shows and late starts. Rounds down partial slots, so no volunteer runs over."
    >
      <div ref={ref} className="grid gap-6 sm:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4">
          <SliderField label="Students" value={students} min={40} max={600} step={10} onChange={setStudents} format={(n) => `${n}`} />
          <SliderField label="Minutes per student" value={slot} min={10} max={30} step={1} onChange={setSlot} format={(n) => `${n} min`} />
          <SliderField label="Event length" value={hours} min={1} max={6} step={0.5} onChange={setHours} format={(n) => `${n} h`} />
          <p className="border-2 border-dashed border-ink bg-sheet p-3 text-sm text-ink-2">
            Each volunteer sees{' '}
            <CountUp value={perVolunteer} start={inView} className="font-mono font-bold text-ink" /> students.
          </p>
        </div>
        <div className="border-2 border-ink bg-paper p-4">
          <p className="tl-mono text-[10px] font-bold text-ink-2">Interviewers needed</p>
          <p className="font-mono text-4xl font-bold text-ink">
            <CountUp value={volunteers} start={inView} />
            <span className="ml-2 text-base text-ink-2">
              + <CountUp value={spares} start={inView} /> spare
            </span>
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {Array.from({ length: icons }, (_, i) => (
              <span
                key={i}
                className={`h-5 w-4 border-2 border-ink transition-all duration-300 ${i >= volunteers ? 'bg-peach' : 'bg-sky'} ${
                  inView ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
                }`}
                style={{ transitionDelay: `${Math.min(i, 40) * 25}ms` }}
              />
            ))}
            {volunteers + spares > MAX_ICONS && (
              <span className="tl-mono self-end text-[10px] font-bold text-ink-2">+{volunteers + spares - MAX_ICONS} more</span>
            )}
          </div>
          <div className="tl-mono mt-3 flex gap-3 text-[9.5px] text-ink-2">
            <span><span className="mr-1 inline-block h-2.5 w-2.5 border border-ink bg-sky" />Interviewer</span>
            <span><span className="mr-1 inline-block h-2.5 w-2.5 border border-ink bg-peach" />Spare</span>
          </div>
        </div>
      </div>
    </Figure>
  )
}
