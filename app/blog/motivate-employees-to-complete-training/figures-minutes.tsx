'use client'

import { useState } from 'react'
import { CountUp, Figure, SliderField, useInView } from '@/components/blog/figures'
import { PLANS } from './content'

// ------------------------------------------------------------------------------
// how many practice minutes a team uses, and which team plan covers it
// ------------------------------------------------------------------------------
const WEEKS_PER_MONTH = 52 / 12
const int = (n: number) => Math.round(n).toLocaleString('en-US')
const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`

type Inputs = { people: number; sessions: number; minutes: number }

/** The cheapest plan once extra minutes are counted; null when the team needs more seats than any listed plan. */
function bestPlan(i: Inputs, monthly: number) {
  const fits = PLANS.filter((p) => p.seats >= i.people).map((p) => ({
    plan: p,
    cost: p.price + Math.max(0, monthly - p.minutes) * p.extra,
  }))
  return fits.sort((a, b) => a.cost - b.cost)[0] ?? null
}

export function MinutesCheck() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [inputs, setInputs] = useState<Inputs>({ people: 12, sessions: 2, minutes: 8 })
  const set = (k: keyof Inputs) => (v: number) => setInputs((prev) => ({ ...prev, [k]: v }))
  const monthly = inputs.people * inputs.sessions * inputs.minutes * WEEKS_PER_MONTH
  const best = bestPlan(inputs, monthly)
  const share = best ? Math.min(monthly / best.plan.minutes, 1) : 0

  return (
    <Figure
      title="Two short sessions a week: how many minutes is that?"
      caption="Defaults are example inputs: twelve people, two sessions a week, eight minutes each. A month is 52 ÷ 12 weeks. On these plans unused minutes roll over, and extra minutes are billed at the plan’s rate."
      source="toughtongueai.com/pricing, read December 18, 2026."
    >
      <div ref={ref} className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4">
          <SliderField label="People practicing" value={inputs.people} min={1} max={50} step={1} onChange={set('people')} format={(n) => `${n}`} />
          <SliderField label="Sessions per person, per week" value={inputs.sessions} min={1} max={5} step={1} onChange={set('sessions')} format={(n) => `${n}`} />
          <SliderField label="Minutes per session" value={inputs.minutes} min={5} max={20} step={1} onChange={set('minutes')} format={(n) => `${n} min`} />
        </div>
        <div className="border-2 border-ink bg-paper p-4 sm:p-5">
          <p className="tl-mono text-[10.5px] font-semibold text-ink-2">Practice minutes a month</p>
          <CountUp value={monthly} start={inView} format={int} className="block font-mono text-4xl font-bold text-ink" />
          {best ? (
            <>
              <p className="mt-3 text-[14.5px] text-ink">
                Fits the <strong>{best.plan.name}</strong> plan: {best.plan.seats} seats, {int(best.plan.minutes)} minutes a month.
              </p>
              <div className="mt-2 h-6 border-2 border-ink bg-sheet">
                <div
                  className={`h-full border-r-2 border-ink transition-[width] duration-700 ease-out motion-reduce:transition-none ${share >= 1 ? 'bg-peach' : 'bg-mint'}`}
                  style={{ width: inView ? `${Math.max(share * 100, 2)}%` : '0%' }}
                />
              </div>
              <p className="mt-1.5 text-[12.5px] text-ink-2">
                {share >= 1 ? 'Over the included minutes; the rest bill as extra minutes.' : `${Math.round(share * 100)}% of the included minutes.`}
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Stat label="Per month" value={best.cost} start={inView} />
                <Stat label="Per person" value={best.cost / inputs.people} start={inView} />
              </div>
            </>
          ) : (
            <p className="mt-3 text-[14.5px] text-ink">More than 50 seats: the Enterprise plan is priced per minute at $0.07.</p>
          )}
        </div>
      </div>
    </Figure>
  )
}

function Stat({ label, value, start }: { label: string; value: number; start: boolean }) {
  return (
    <div className="border-2 border-ink bg-sheet p-2.5">
      <p className="tl-mono text-[10px] font-semibold text-ink-2">{label}</p>
      <CountUp value={value} start={start} format={usd} className="font-mono text-xl font-bold text-ink" />
    </div>
  )
}
