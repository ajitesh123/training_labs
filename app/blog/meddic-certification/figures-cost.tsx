'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, SliderField, useInView } from '@/components/blog/figures'
import { useStepper } from './fx'

const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`

// ------------------------------------------------------------------------------
// what it costs to keep access, year by year
// ------------------------------------------------------------------------------
type Plan = { name: string; first: number; renew: number | null; note: string }

const PLANS: Plan[] = [
  { name: 'MEDDIC Academy, Full', first: 297, renew: 97, note: '$97 a year after' },
  { name: 'MEDDIC Academy, Advanced', first: 597, renew: 197, note: '$197 a year after' },
  { name: 'MEDDICC Masterclass only', first: 499, renew: null, note: 'one payment, 12 months' },
  { name: 'Ascender Pro', first: 499, renew: 499, note: '$499 a year, plus tax' },
  { name: 'MEDDICC Membership', first: 899, renew: 899, note: '$899 a year' },
]

type Mode = 'keep' | 'cancel'

const costOf = (p: Plan, years: number, mode: Mode) =>
  p.first + (mode === 'keep' && p.renew !== null ? p.renew * (years - 1) : 0)

export function RenewalMath() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [years, setYears] = useState(3)
  const [reps, setReps] = useState(5)
  const [mode, setMode] = useState<Mode>('keep')
  const rows = PLANS.map((p) => ({ ...p, total: costOf(p, years, mode) * reps }))
  const top = Math.max(...PLANS.map((p) => costOf(p, years, 'keep') * reps))
  const saved = rows.reduce((s, r, i) => s + costOf(PLANS[i], years, 'keep') * reps - r.total, 0)

  return (
    <Figure
      title="The certificate lasts. The subscription renews. What each does to your bill"
      caption="List prices for individual plans, times the number of reps. Team quotes can differ: MEDDICC lists the same $899 a seat for teams of 2 to 10, and MEDDIC Academy quotes corporate training separately. The Masterclass is shown as one payment because no renewal price is published."
      source="MEDDIC Academy course pages, MEDDICC pricing and Ascender subscription plans, all read December 2026."
    >
      <div ref={ref}>
        <div className="mb-5 grid gap-4 sm:grid-cols-2">
          <SliderField label="Years you keep access" value={years} min={1} max={5} step={1} onChange={setYears} format={(n) => `${n}`} />
          <SliderField label="Reps" value={reps} min={1} max={10} step={1} onChange={setReps} format={(n) => `${n}`} />
        </div>
        <div className="mb-5">
          <Segmented<Mode>
            label="Renewal"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'keep', label: 'Let it renew' },
              { value: 'cancel', label: 'Cancel after year one' },
            ]}
          />
        </div>
        <div className="space-y-3.5">
          {rows.map((r, i) => {
            const firstPct = ((r.first * reps) / top) * 100
            const restPct = ((r.total - r.first * reps) / top) * 100
            return (
              <div key={r.name}>
                <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
                  <span className="text-ink">
                    {r.name} <span className="tl-mono block text-[10px] text-ink-2 sm:ml-1 sm:inline">{r.note}</span>
                  </span>
                  <CountUp value={r.total} start={inView} format={usd} className="shrink-0 font-mono font-semibold text-ink" />
                </div>
                <div className="flex h-5 border-2 border-ink bg-paper">
                  <div
                    className="h-full border-r-2 border-ink bg-sky transition-[width] duration-700 ease-out motion-reduce:transition-none"
                    style={{ width: inView ? `${firstPct}%` : '0%', transitionDelay: `${i * 80}ms` }}
                  />
                  <div
                    className={`h-full bg-butter transition-[width] duration-700 ease-out motion-reduce:transition-none ${restPct > 0 && firstPct + restPct < 99.9 ? 'border-r-2 border-ink' : ''}`}
                    style={{ width: inView ? `${restPct}%` : '0%', transitionDelay: `${i * 80}ms` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[11.5px] text-ink-2">
          <span className="flex gap-4">
            <Key fill="bg-sky" label="Year one" />
            <Key fill="bg-butter" label="Renewals" />
          </span>
          <span className={`font-semibold text-ink transition-opacity ${mode === 'cancel' && saved > 0 ? 'opacity-100' : 'opacity-0'}`}>
            The certificate is still yours
          </span>
        </div>
      </div>
    </Figure>
  )
}

function Key({ fill, label }: { fill: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={`h-3 w-3 border-[1.5px] border-ink ${fill}`} />
      {label}
    </span>
  )
}

// ------------------------------------------------------------------------------
// what each level asks you to do
// ------------------------------------------------------------------------------
type Cell = 'yes' | 'no' | 'unsaid'
type Level = { name: string; price: string; cells: [Cell, Cell, Cell, Cell, Cell] }

const TASKS = ['Watch lessons', 'Pass a quiz', 'Use it on your deal', 'Timed written exam', 'Oral exam'] as const

// Read from each provider's public pages; "unsaid" means the page does not say.
const LEVELS: Level[] = [
  { name: 'Academy Intro', price: 'Free', cells: ['yes', 'yes', 'no', 'no', 'no'] },
  { name: 'Academy Full', price: '$297', cells: ['yes', 'yes', 'no', 'no', 'no'] },
  { name: 'Academy Advanced', price: '$597', cells: ['yes', 'yes', 'no', 'no', 'no'] },
  { name: 'MEDDICC Masterclass', price: '$499', cells: ['yes', 'unsaid', 'yes', 'unsaid', 'unsaid'] },
  { name: 'Ascender Pro', price: '$499/yr', cells: ['yes', 'unsaid', 'unsaid', 'unsaid', 'unsaid'] },
  { name: 'Academy Trainer', price: '$3,970', cells: ['yes', 'yes', 'no', 'yes', 'yes'] },
]

const CELL_STYLE: Record<Cell, string> = { yes: 'bg-mint', no: 'bg-paper', unsaid: 'bg-butter' }

export function ProofGrid() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const step = useStepper(inView, LEVELS.length * TASKS.length, 70, 'proof')

  return (
    <Figure
      title="What you do to earn it: read across for each certificate"
      caption="A tick means the provider’s public page says you do this. “No” means it names its test and this is not part of it. “Not stated” means the page does not say, so ask before you buy. None of these pages describes a scored sales call with a live buyer."
      source="MEDDIC Academy, MEDDICC and Ascender pages, read December 2026."
    >
      <div ref={ref} className="space-y-2.5">
        <div className="hidden grid-cols-[1.5fr_repeat(5,1fr)] gap-1.5 sm:grid">
          <span />
          {TASKS.map((t) => (
            <p key={t} className="tl-mono text-center text-[10px] font-semibold leading-tight text-ink-2">
              {t}
            </p>
          ))}
        </div>
        {LEVELS.map((l, r) => (
          <div key={l.name} className="grid gap-1.5 sm:grid-cols-[1.5fr_repeat(5,1fr)]">
            <p className="flex items-baseline justify-between gap-2 text-sm font-semibold text-ink sm:flex-col sm:justify-center sm:gap-0">
              {l.name}
              <span className="font-mono text-[12px] font-medium text-ink-2">{l.price}</span>
            </p>
            <div className="grid grid-cols-5 gap-1.5 sm:contents">
              {l.cells.map((c, i) => {
                const on = step > r * TASKS.length + i
                return (
                  <div
                    key={TASKS[i]}
                    className={`flex min-h-12 flex-col items-center justify-center border-2 border-ink px-0.5 py-1 text-center transition-all duration-300 ease-out motion-reduce:transition-none ${
                      on ? `${CELL_STYLE[c]} scale-100 opacity-100` : 'scale-75 bg-paper opacity-0'
                    }`}
                  >
                    <span className="tl-mono mb-0.5 text-[8px] leading-tight text-ink-2 sm:hidden">{SHORT[i]}</span>
                    <Mark cell={c} />
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </Figure>
  )
}

const SHORT = ['Lessons', 'Quiz', 'Own deal', 'Written', 'Oral'] as const

function Mark({ cell }: { cell: Cell }) {
  if (cell === 'yes')
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-stamp-green" role="img" aria-label="Yes">
        <path d="M4 13l5.5 5.5L20 6" fill="none" stroke="currentColor" strokeWidth="4" />
      </svg>
    )
  return <span className="text-[10.5px] font-semibold leading-tight text-ink-2">{cell === 'no' ? 'No' : 'Not stated'}</span>
}
