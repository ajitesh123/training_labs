'use client'

import { useState } from 'react'
import { CountUp, Figure, SliderField, useInView } from '@/components/blog/figures'
import { SHRM_MEDIAN_DAYS } from './content'

// ------------------------------------------------------------------------------
// the feedback deal: days spent waiting on the manager, against the median search
// ------------------------------------------------------------------------------
const ROUNDS = ['First profiles', 'Screen notes', 'First interview', 'Panel', 'Offer sign-off', 'Counteroffer']
const SCALE = 60

const FILL = ['bg-peach', 'bg-butter']

export function FeedbackDelay() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [days, setDays] = useState(5)
  const [rounds, setRounds] = useState(4)
  const waiting = days * rounds
  const share = Math.round((waiting / SHRM_MEDIAN_DAYS) * 100)
  const pct = (d: number) => `${Math.min((d / SCALE) * 100, 100)}%`

  return (
    <Figure
      title="How long does the search spend waiting on the hiring manager?"
      caption="Days per round and rounds per hire are example inputs; move them to match your own process. The dashed line is SHRM’s median time to fill for nonexecutive roles, from requisition to accepted offer."
      source="SHRM Benchmarking Report: Recruiting, data collected January to March 2025 (n = 1,467 organizations for this measure)."
    >
      <div ref={ref}>
        <div className="grid gap-4 sm:grid-cols-2">
          <SliderField
            label="Calendar days to get a yes or no, each round"
            value={days}
            min={1}
            max={7}
            step={1}
            onChange={setDays}
            format={(n) => `${n} ${n === 1 ? 'day' : 'days'}`}
          />
          <SliderField
            label="Rounds that wait on the manager"
            value={rounds}
            min={2}
            max={6}
            step={1}
            onChange={setRounds}
            format={(n) => `${n} rounds`}
            hint={ROUNDS.slice(0, rounds).join(', ')}
          />
        </div>

        <div className="relative mt-6 pb-1 pt-7">
          <div className="absolute bottom-0 top-0 z-10 border-l-2 border-dashed border-ink" style={{ left: pct(SHRM_MEDIAN_DAYS) }}>
            <span className="tl-mono absolute -top-0.5 right-1.5 whitespace-nowrap text-[9.5px] font-bold text-ink sm:text-[10.5px]">
              Median search: {SHRM_MEDIAN_DAYS} days
            </span>
          </div>
          <div className="flex h-11 border-2 border-ink bg-paper">
            {ROUNDS.map((r, i) => {
              const on = inView && i < rounds
              return (
                <div
                  key={r}
                  title={r}
                  style={{ width: on ? pct(days) : '0%', transitionDelay: `${i * 120}ms` }}
                  className={`flex items-center justify-center overflow-hidden whitespace-nowrap font-mono text-[10px] font-bold text-ink transition-[width] duration-700 ease-out motion-reduce:transition-none ${
                    FILL[i % 2]
                  } ${on ? 'border-r-2 border-ink' : ''}`}
                >
                  {days >= 3 ? `R${i + 1}` : ''}
                </div>
              )
            })}
          </div>
          <div className="tl-mono mt-1 flex justify-between text-[9.5px] text-ink-2">
            <span>0</span>
            <span>30 days</span>
            <span>{SCALE}</span>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="border-2 border-ink bg-peach p-3">
            <p className="tl-mono text-[10px] font-bold text-ink-2">Days spent waiting</p>
            <CountUp value={waiting} start={inView} className="font-mono text-3xl font-bold text-ink" />
          </div>
          <div className="border-2 border-ink bg-sheet p-3">
            <p className="tl-mono text-[10px] font-bold text-ink-2">Share of the median search</p>
            <p className="font-mono text-3xl font-bold text-ink">
              <CountUp value={share} start={inView} />%
            </p>
          </div>
        </div>
        <p className="mt-3 text-[13px] leading-snug text-ink-2">
          At 2 days a round, the same {rounds} rounds wait {2 * rounds} days. The difference, {Math.max(waiting - 2 * rounds, 0)} days, is
          what one line on the intake form is worth.
        </p>
      </div>
    </Figure>
  )
}
