'use client'

import { type ReactNode, useState } from 'react'
import { CountUp, Figure, Segmented, SliderField, StackedBar, useInView } from '@/components/blog/figures'
import { rates } from './content'
import { stampStyle, useReplay } from './fx'

const usd0 = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`

// ------------------------------------------------------------------------------
// the training treadmill: how much onboarding a desk team repeats each year
// ------------------------------------------------------------------------------
type Inputs = { team: number; quit: number; learn: number; coach: number; wage: number }

// Example inputs; the quit rate and wage defaults are BLS figures.
const DEFAULTS: Inputs = { team: 12, quit: rates.quitRate2025, learn: 40, coach: 20, wage: rates.deskClerkMedian }

export function TrainingTreadmill() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [inputs, setInputs] = useState<Inputs>(DEFAULTS)
  const set = (key: keyof Inputs) => (v: number) => setInputs((prev) => ({ ...prev, [key]: v }))

  const hires = inputs.team * (inputs.quit / 100) * 12
  const learnHours = hires * inputs.learn
  const coachHours = hires * inputs.coach
  const cost = (learnHours + coachHours) * inputs.wage
  const weeks = (learnHours + coachHours) / 40

  return (
    <Figure
      title="The training treadmill: onboarding a front desk team repeats every year"
      caption="Example inputs: 40 hours for a new agent to learn the job before a solo shift and 20 hours of an experienced colleague’s time are assumptions, not benchmarks. The quit rate default is the 2025 monthly average for accommodation and food services, a group that includes restaurants, so treat it as background and use your own. Both people’s hours are costed at the desk clerk median wage, before benefits, as a floor."
      source="BLS JOLTS Table 22 (2025 annual averages); BLS OEWS, May 2025."
    >
      <div ref={ref} className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4">
          <SliderField label="Front desk team" value={inputs.team} min={2} max={40} step={1} onChange={set('team')} format={(n) => `${n} people`} />
          <SliderField label="Quits per month" value={inputs.quit} min={0.5} max={8} step={0.1} onChange={set('quit')} format={(n) => `${n.toFixed(1)}%`} hint="Default: BLS 2025 average, hotels and restaurants" />
          <SliderField label="Hours for a new agent to learn the job" value={inputs.learn} min={8} max={120} step={4} onChange={set('learn')} format={(n) => `${n} h`} />
          <SliderField label="Trainer hours per new agent" value={inputs.coach} min={0} max={60} step={2} onChange={set('coach')} format={(n) => `${n} h`} />
          <SliderField label="Hourly wage" value={inputs.wage} min={10} max={40} step={0.01} onChange={set('wage')} format={(n) => `$${n.toFixed(2)}`} hint="Default: BLS median, hotel desk clerks" />
        </div>
        <div className="border-2 border-ink bg-paper p-5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="tl-mono text-[10px] text-ink-2">New agents a year</p>
              <CountUp value={hires} start={inView} format={(n) => n.toFixed(1)} className="block font-mono text-3xl font-bold text-ink" />
            </div>
            <div>
              <p className="tl-mono text-[10px] text-ink-2">Training hours a year</p>
              <CountUp value={learnHours + coachHours} start={inView} format={(n) => Math.round(n).toLocaleString('en-US')} className="block font-mono text-3xl font-bold text-ink" />
            </div>
          </div>
          <div className="my-5">
            <StackedBar
              segments={[
                { label: 'New agents learning', value: learnHours, colorClass: 'bg-sky' },
                { label: 'Trainers teaching', value: coachHours, colorClass: 'bg-butter' },
              ]}
              start={inView}
              format={(n) => `${Math.round(n)} h`}
              legendCols={1}
            />
          </div>
          <div className="border-2 border-dashed border-ink bg-sheet p-3 text-sm text-ink-2">
            About <CountUp value={cost} start={inView} format={usd0} className="font-bold text-ink" /> in wages and{' '}
            <CountUp value={weeks} start={inView} format={(n) => n.toFixed(1)} className="font-bold text-ink" /> full-time weeks, spent
            teaching the same job again.
          </div>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// Cornell CHR: same online course, with and without supervisor sessions
// ------------------------------------------------------------------------------
type Arm = 'online' | 'blended'

const BEHAVIORS = ['Engagement', 'Communication', 'Attitude']
const GUEST = ['Net promoter score', 'Overall rating', 'Service rating', 'Staff helpfulness', 'Problem resolution']

export function SupervisorSessionsFigure() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [arm, setArm] = useState<Arm>('blended')
  const live = useReplay(inView, arm)
  const blended = arm === 'blended'

  return (
    <Figure
      title="Same online course, two hotels: what changed when supervisors joined in"
      caption="Directions only. The study compared front desk staff at two hotels under one management group in Nevada. Both took modules of an online service course; one hotel added meetings where staff and supervisors reviewed the material. Only the blended hotel’s guest measures are reported as rising; staff helpfulness was the statistically significant gain."
      source="Martyn and Anderson, Cornell Center for Hospitality Research (December 2018), summarized by Cornell SC Johnson College of Business (February 2019)."
    >
      <div ref={ref}>
        <div className="mb-5">
          <Segmented<Arm>
            label="Training approach"
            value={arm}
            onChange={setArm}
            options={[
              { value: 'online', label: 'Online course only' },
              { value: 'blended', label: 'Online + supervisor sessions' },
            ]}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Panel title="Staff behaviors the study measured">
            {BEHAVIORS.map((b, i) => (
              <Row key={`${arm}-${b}`} label={b} live={live} at={0.2 + i * 0.3} good={blended} text={blended ? 'Improved' : 'No change'} />
            ))}
          </Panel>
          <Panel title="Guest satisfaction measures">
            {GUEST.map((g, i) => (
              <Row
                key={`${arm}-${g}`}
                label={g}
                live={live}
                at={1.1 + i * 0.3}
                good={blended}
                text={blended ? (g === 'Staff helpfulness' ? 'Up, significant' : 'Up') : 'Not reported'}
              />
            ))}
          </Panel>
        </div>
      </div>
    </Figure>
  )
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-2 border-ink bg-paper p-3">
      <p className="tl-mono mb-2.5 text-[10.5px] font-semibold text-ink">{title}</p>
      <ul className="space-y-1.5">{children}</ul>
    </div>
  )
}

function Row({ label, live, at, good, text }: { label: string; live: boolean; at: number; good: boolean; text: string }) {
  return (
    <li className="flex min-h-[34px] items-center justify-between gap-2 border-2 border-ink bg-sheet px-2.5 py-1 text-[13px] text-ink">
      {label}
      <span
        className={`tl-stamp px-1.5 py-0.5 text-[9px] ${good ? 'text-stamp-green' : 'text-ink-2'}`}
        style={stampStyle(live, at, good ? '-4deg' : '3deg')}
      >
        {text}
      </span>
    </li>
  )
}
