'use client'

import { useEffect, useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// what enablement teams own, then how many say they are good at it
// ------------------------------------------------------------------------------
type View = 'own' | 'good'
type Job = { label: string; own: number; good: number }

const JOBS: Job[] = [
  { label: 'Sales training', own: 96, good: 70 },
  { label: 'Onboarding and certification', own: 93, good: 71 },
  { label: 'Content', own: 90, good: 64 },
  { label: 'Sales process', own: 89, good: 66 },
  { label: 'Measuring whether it worked', own: 89, good: 44 },
  { label: 'Sales tools', own: 87, good: 62 },
  { label: 'Keeping sales and marketing aligned', own: 87, good: 61 },
]
const WORST = 'Measuring whether it worked'
const FLIP_MS = 2600

export function ScopeAndSkill() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [view, setView] = useState<View>('own')
  const [touched, setTouched] = useState(false)

  // Plays once on its own, so a reader who only scrolls past still sees the drop.
  useEffect(() => {
    if (!inView || touched) return
    const id = window.setTimeout(() => setView('good'), FLIP_MS)
    return () => window.clearTimeout(id)
  }, [inView, touched])

  const choose = (v: View) => {
    setTouched(true)
    setView(v)
  }

  return (
    <Figure
      title="Seven jobs. Nearly every enablement team has them all"
      caption="134 US sales organizations, surveyed in September 2024. “Good at it” is the share of teams that rated their own skill high or very high, so it is a self-rating. The dashed mark is the first view."
      source="SBI with the Revenue Enablement Society, Modern Enablement Benchmarks Report, February 2025."
    >
      <div ref={ref}>
        <Segmented<View>
          label="View"
          value={view}
          onChange={choose}
          options={[
            { value: 'own', label: 'It’s our job' },
            { value: 'good', label: 'We’re good at it' },
          ]}
        />
        <ol className="mt-5 space-y-3">
          {JOBS.map((j, i) => {
            const value = view === 'own' ? j.own : j.good
            const worst = j.label === WORST && view === 'good'
            return (
              <li key={j.label}>
                <div className="mb-1 flex items-baseline justify-between gap-3">
                  <span className={`text-[15px] leading-snug text-ink ${worst ? 'font-bold' : 'font-semibold'}`}>{j.label}</span>
                  <CountUp value={value} start={inView} format={(n) => `${Math.round(n)}%`} className="font-mono text-[17px] font-bold text-ink" />
                </div>
                <div className="relative h-6 border-2 border-ink bg-paper">
                  <div
                    className={`h-full border-r-2 border-ink transition-[width,background-color] duration-1000 ease-out motion-reduce:transition-none ${
                      worst ? 'bg-peach' : view === 'own' ? 'bg-sky' : 'bg-mint'
                    }`}
                    style={{ width: inView ? `${value}%` : '0%', transitionDelay: `${i * 80}ms` }}
                  />
                  <div
                    className={`absolute -inset-y-1 border-l-[3px] border-dashed border-ink transition-opacity duration-500 ${view === 'good' ? 'opacity-100' : 'opacity-0'}`}
                    style={{ left: `${j.own}%` }}
                  />
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </Figure>
  )
}
