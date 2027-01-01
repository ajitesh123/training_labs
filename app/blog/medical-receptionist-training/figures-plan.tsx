'use client'

import { useState } from 'react'
import { AnimatedBars, CountUp, Figure, Segmented, SliderField, StackedBar, useInView } from '@/components/blog/figures'
import { WAGE } from './content'

// ------------------------------------------------------------------------------
// fasting: what patients know without instruction, and what one sentence changes
// ------------------------------------------------------------------------------
type View = 'surveys' | 'trial'

export function FastingEvidence() {
  const [view, setView] = useState<View>('surveys')
  return (
    <Figure
      title="Fasting before a blood test: surveys, then a trial"
      caption="Surveys: share of outpatients at the lab. Trial: 200 outpatients randomly assigned when booking; half were told on the phone to fast for exactly 12 hours."
      source="Kackov and others, Biochemia Medica (2013, Croatia); Kadić and others, Medicinski Glasnik (survey June to July 2019, Zenica); Cork University Hospital randomized trial, Diagnosis (2023)."
    >
      <Segmented<View>
        label="Which evidence"
        value={view}
        onChange={setView}
        options={[
          { value: 'surveys', label: 'Two surveys' },
          { value: 'trial', label: 'One trial' },
        ]}
      />
      {view === 'surveys' ? (
        <div key="surveys" className="mt-5 grid gap-6 sm:grid-cols-2">
          <div>
            <p className="tl-mono mb-3 text-[11px] font-semibold text-ink">Croatia, 2013 (150 patients)</p>
            <AnimatedBars
              format="pct"
              max={100}
              items={[
                { label: 'Knew the correct definition', value: 39 },
                { label: 'Got no instructions at all', value: 52 },
                { label: 'Arrived properly prepared', value: 60, highlight: true },
              ]}
            />
          </div>
          <div>
            <p className="tl-mono mb-3 text-[11px] font-semibold text-ink">Zenica, 2019 (200 patients)</p>
            <AnimatedBars
              format="pct1"
              max={100}
              items={[
                { label: 'Knew the correct definition', value: 17.5 },
                { label: 'Told by family or other patients', value: 29 },
                { label: 'Arrived properly prepared', value: 37.5, highlight: true },
              ]}
            />
          </div>
        </div>
      ) : (
        <div key="trial" className="mt-5 grid gap-6 sm:grid-cols-2">
          <div>
            <p className="tl-mono mb-3 text-[11px] font-semibold text-ink">Said they fasted at all</p>
            <AnimatedBars
              format="pct"
              max={100}
              items={[
                { label: 'Told on the phone', value: 99, highlight: true },
                { label: 'Not told', value: 16 },
              ]}
            />
          </div>
          <div>
            <p className="tl-mono mb-3 text-[11px] font-semibold text-ink">Said they fasted the full 12 hours</p>
            <AnimatedBars
              format="pct"
              max={100}
              items={[
                { label: 'Told on the phone', value: 51, highlight: true },
                { label: 'Not told', value: 7 },
              ]}
            />
          </div>
        </div>
      )}
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// two-week plan: phases that scale with the days you give it, and what it costs
// ------------------------------------------------------------------------------
const PHASES = [
  { label: 'Shadow', short: 'Shadow', share: 0.2, color: 'bg-paper' },
  { label: 'Role play the six calls', short: 'Role play', share: 0.3, color: 'bg-butter' },
  { label: 'Live, supervisor listening', short: 'Live', share: 0.3, color: 'bg-sky' },
  { label: 'Sign-off calls', short: 'Sign-off', share: 0.2, color: 'bg-mint' },
]

const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`
const usd2 = (n: number) => `$${n.toFixed(2)}`

export function TrainingPlanCost() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [days, setDays] = useState(10)
  const [trainerHours, setTrainerHours] = useState(3)
  const [wage, setWage] = useState(WAGE.healthcareMedian)
  const hireCost = days * 8 * wage
  const trainerCost = days * trainerHours * WAGE.top10
  const total = hireCost + trainerCost

  return (
    <Figure
      title="Your two-week plan, and what it costs in paid hours"
      caption="Example inputs. Defaults: 10 eight-hour days at the May 2025 BLS median for receptionists in healthcare ($19.00 an hour), and a trainer paid $24.01, the BLS line above which the top 10% of receptionists earn."
      source="US Bureau of Labor Statistics, Occupational Outlook Handbook: Receptionists (May 2025 pay)."
    >
      <div ref={ref}>
        <div className="flex h-12 w-full border-2 border-ink bg-paper">
          {PHASES.map((p) => {
            const d = Math.max(1, Math.round(p.share * days))
            return (
              <div
                key={p.label}
                className={`flex min-w-0 flex-col justify-center border-r-2 border-ink px-1.5 transition-[width] duration-700 ease-out last:border-r-0 motion-reduce:transition-none ${p.color}`}
                style={{ width: inView ? `${p.share * 100}%` : '0%' }}
              >
                <span className="tl-mono truncate text-[9.5px] font-bold text-ink sm:text-[10.5px]">
                  <span className="sm:hidden">{p.short}</span>
                  <span className="hidden sm:inline">{p.label}</span>
                </span>
                <span className="font-mono text-[11px] text-ink-2">
                  {d} {d === 1 ? 'day' : 'days'}
                </span>
              </div>
            )
          })}
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div className="space-y-4">
            <SliderField label="Training days" value={days} min={5} max={20} step={1} onChange={setDays} format={(n) => `${n} days`} />
            <SliderField
              label="Trainer time per day"
              value={trainerHours}
              min={1}
              max={8}
              step={1}
              onChange={setTrainerHours}
              format={(n) => `${n} h`}
            />
            <SliderField label="New hire’s hourly pay" value={wage} min={14} max={28} step={0.5} onChange={setWage} format={usd2} />
          </div>
          <div className="border-2 border-ink bg-butter p-4 shadow-[5px_5px_0_var(--color-ink)]">
            <p className="tl-mono text-[10.5px] font-semibold text-ink-2">Paid hours for one new receptionist</p>
            <p className="font-mono text-3xl font-bold text-ink">
              <CountUp value={total} start={inView} format={usd} />
            </p>
            <div className="mt-4">
              <StackedBar
                start={inView}
                format={usd}
                legendCols={1}
                segments={[
                  { label: 'New hire’s pay', value: hireCost, colorClass: 'bg-sky' },
                  { label: 'Trainer’s time', value: trainerCost, colorClass: 'bg-peach' },
                ]}
              />
            </div>
          </div>
        </div>
      </div>
    </Figure>
  )
}
