'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, SliderField, useInView } from '@/components/blog/figures'
import { plans } from './content'
import { usd2 } from './fx'

// ------------------------------------------------------------------------------
// practice plan: role plays a week -> repetitions a quarter, minutes, cost
// ------------------------------------------------------------------------------
type Who = 'solo' | 'team'

const WEEKS_PER_QUARTER = 13
const WEEKS_PER_MONTH = 52 / 12
const TEAM_SIZE = 10

const DRILLS = ['Sphere call', 'Buyer agreement', 'Listing appointment', 'Price talk', 'Commission question', 'Offer and counter']
const DRILL_FILL = ['bg-butter', 'bg-sky', 'bg-mint', 'bg-peach', 'bg-sheet', 'bg-sky-soft']

function monthlyCost(who: Who, minutes: number) {
  const p = plans[who]
  return p.monthly + Math.max(0, minutes - p.included) * p.extra
}

export function PracticePlanFigure() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [who, setWho] = useState<Who>('solo')
  const [perWeek, setPerWeek] = useState(3)
  const [length, setLength] = useState(10)
  const agents = who === 'team' ? TEAM_SIZE : 1
  const reps = perWeek * WEEKS_PER_QUARTER
  const minutesPerMonth = Math.round(perWeek * length * WEEKS_PER_MONTH * agents)
  const cost = monthlyCost(who, minutesPerMonth)
  const perAgent = cost / agents

  return (
    <Figure
      title="Three short role plays a week add up to dozens of repetitions a quarter"
      caption={`Example inputs. A quarter is 13 weeks. Costs use Tough Tongue AI’s published plans: Starter at $${plans.solo.monthly} a month for ${plans.solo.included} minutes ($${plans.solo.extra} a minute after), and Business at $${plans.team.monthly} a month for ${plans.team.included.toLocaleString('en-US')} pooled minutes and 15 seats ($${plans.team.extra.toFixed(2)} a minute after). A partner or broker playing the client costs nothing but their time.`}
      source="toughtongueai.com/pricing, read November 2026."
    >
      <div ref={ref} className="grid gap-6 md:grid-cols-[1fr_1.1fr]">
        <div className="space-y-5">
          <Segmented<Who>
            label="Who is practicing"
            value={who}
            onChange={setWho}
            options={[
              { value: 'solo', label: 'Solo agent' },
              { value: 'team', label: `Team of ${TEAM_SIZE}` },
            ]}
          />
          <SliderField label="Role plays per agent, per week" value={perWeek} min={1} max={10} step={1} onChange={setPerWeek} format={(n) => `${n}`} />
          <SliderField label="Minutes per role play" value={length} min={5} max={20} step={1} onChange={setLength} format={(n) => `${n} min`} />
        </div>
        <div className="border-2 border-ink bg-paper p-4">
          <p className="tl-mono text-[10.5px] font-semibold text-ink-2">Repetitions per agent, per quarter</p>
          <CountUp value={reps} start={inView} className="block font-mono text-5xl font-bold text-ink" />
          <div className="mt-3 grid grid-cols-13 gap-[3px]" aria-hidden>
            {Array.from({ length: WEEKS_PER_QUARTER }, (_, w) => (
              <div key={w} className="flex flex-col-reverse gap-[3px]">
                {Array.from({ length: perWeek }, (_, r) => (
                  <span
                    key={r}
                    className={`block h-[7px] border border-ink ${DRILL_FILL[(w + r) % DRILL_FILL.length]} ${inView ? 'blog-fade-up' : 'opacity-0'}`}
                    style={{ animationDelay: `${w * 0.06 + r * 0.03}s` }}
                  />
                ))}
              </div>
            ))}
          </div>
          <p className="tl-mono mt-2 text-[9.5px] text-ink-2">Each block is one role play; colors rotate through the {DRILLS.length} role plays</p>
          <div className="mt-4 grid grid-cols-2 gap-3 border-t-2 border-ink pt-3 text-sm">
            <div>
              <p className="text-xs text-ink-2">Practice minutes a month{who === 'team' ? ', team' : ''}</p>
              <CountUp value={minutesPerMonth} start={inView} className="font-mono text-xl font-bold text-ink" />
            </div>
            <div>
              <p className="text-xs text-ink-2">AI client cost per agent, a month</p>
              <CountUp value={perAgent} start={inView} format={usd2} className="font-mono text-xl font-bold text-ink" />
            </div>
          </div>
        </div>
      </div>
    </Figure>
  )
}
