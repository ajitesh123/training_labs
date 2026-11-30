'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, StackedBar, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// how long each phase runs, simple vs complex account
// ------------------------------------------------------------------------------
type Account = 'simple' | 'complex'
type Row = { label: string; min: number; max: number; fill: string; plus?: boolean }

// Weeks, from PITON-Global (Dec 2025). Five working days a week, so 1 to 2 days is 0.2 to 0.4.
const ROWS: Record<Account, Row[]> = {
  simple: [
    { label: 'Orientation', min: 0.2, max: 0.4, fill: 'bg-butter' },
    { label: 'Foundation skills', min: 1, max: 2, fill: 'bg-butter' },
    { label: 'Product and systems', min: 1, max: 1, fill: 'bg-sky' },
    { label: 'Nesting', min: 2, max: 4, fill: 'bg-mint' },
  ],
  complex: [
    { label: 'Orientation', min: 0.2, max: 0.4, fill: 'bg-butter' },
    { label: 'Foundation skills', min: 1, max: 2, fill: 'bg-butter' },
    { label: 'Product and systems', min: 4, max: 4, fill: 'bg-sky', plus: true },
    { label: 'Nesting', min: 2, max: 4, fill: 'bg-mint' },
  ],
}

const AXIS = 6
const pct = (w: number) => `${(w / AXIS) * 100}%`
const wk = (n: number) => (Math.round(n * 10) / 10).toString()

export function PhaseLengthFigure() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [account, setAccount] = useState<Account>('simple')
  const rows = ROWS[account]
  const lo = rows.reduce((s, r) => s + r.min, 0)
  const hi = rows.reduce((s, r) => s + r.max, 0)

  return (
    <Figure
      title="Weeks per phase, from first day to production"
      caption="Solid bars are the low end of each range and the lighter extension is the high end. PITON-Global gives one week of product training for a simple retail account and a month or more for complex technical support, so the complex total is a floor."
      source="PITON-Global, How Long is the Training Period in Philippine Call Centers? (December 2025)."
    >
      <div ref={ref}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Account>
            label="Account type"
            value={account}
            onChange={setAccount}
            options={[
              { value: 'simple', label: 'Simple account' },
              { value: 'complex', label: 'Complex account' },
            ]}
          />
          <p className="text-sm text-ink-2">
            Total:{' '}
            <CountUp value={lo} start={inView} format={wk} className="font-mono text-lg font-bold text-ink" /> to{' '}
            <CountUp value={hi} start={inView} format={wk} className="font-mono text-lg font-bold text-ink" />
            {account === 'complex' ? '+' : ''} weeks
          </p>
        </div>
        <div className="space-y-3">
          {rows.map((r, i) => (
            <div key={r.label} className="grid grid-cols-[minmax(0,7.5rem)_1fr] items-center gap-3 sm:grid-cols-[10rem_1fr]">
              <p className="tl-mono text-[10.5px] font-semibold leading-tight text-ink">{r.label}</p>
              <div className="relative h-7 border-2 border-ink bg-paper">
                <div
                  className={`absolute inset-y-0 left-0 opacity-40 transition-[width] duration-700 ease-out motion-reduce:transition-none ${r.fill}`}
                  style={{ width: inView ? pct(r.max) : '0%', transitionDelay: `${0.15 + i * 0.15}s` }}
                />
                <div
                  className={`absolute inset-y-0 left-0 border-r-2 border-ink transition-[width] duration-700 ease-out motion-reduce:transition-none ${r.fill}`}
                  style={{ width: inView ? pct(r.min) : '0%', transitionDelay: `${0.15 + i * 0.15}s` }}
                />
                <span
                  className="absolute top-1/2 -translate-y-1/2 pl-2 font-mono text-[11px] font-semibold text-ink transition-[left] duration-700 ease-out"
                  style={{ left: inView ? pct(r.max) : '0%' }}
                >
                  {r.min === r.max ? wk(r.min) : `${wk(r.min)} to ${wk(r.max)}`}
                  {r.plus ? '+' : ''}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-2 grid grid-cols-[minmax(0,7.5rem)_1fr] gap-3 sm:grid-cols-[10rem_1fr]">
          <span />
          <div className="tl-mono flex justify-between text-[9.5px] text-ink-2">
            {[0, 1, 2, 3, 4, 5, 6].map((n) => (
              <span key={n}>{n}w</span>
            ))}
          </div>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// India's national standards: where the hours go
// ------------------------------------------------------------------------------
type Qual = { name: string; code: string; theory: number; practical: number; ojt: number }

const QUALS: Qual[] = [
  { name: 'Customer Care Executive, Domestic Voice', code: 'SSC/Q2210, NSQF 3', theory: 118, practical: 272, ojt: 60 },
  { name: 'Associate Customer Care, Voice and Non-Voice', code: 'SSC/Q2202, NSQF 4', theory: 121, practical: 209, ojt: 60 },
  { name: 'IT Customer Care Executive (2025, uses Gen AI tools)', code: 'NSQF 3', theory: 90, practical: 120, ojt: 60 },
]

const SCALE = 450

export function StandardHoursFigure() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <Figure
      title="Theory, practice and on-the-job hours in three Indian BPO qualifications"
      caption="Hours from each qualification file on India’s National Qualifications Register. All three bars share one scale, so their lengths compare honestly."
      source="NQR qualification files: SSC/Q2210 v3 and SSC/Q2202 v3 (SSC NASSCOM, June 2024 files); IT Customer Care Executive (approved February 18, 2025)."
    >
      <div ref={ref} className="space-y-6">
        {QUALS.map((q) => {
          const total = q.theory + q.practical + q.ojt
          return (
            <div key={q.name}>
              <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <div>
                  <p className="text-sm font-semibold text-ink">{q.name}</p>
                  <p className="tl-mono text-[10px] text-ink-2">{q.code}</p>
                </div>
                <p className="text-xs text-ink-2">
                  <CountUp value={total} start={inView} className="font-mono text-xl font-bold text-ink" /> h,{' '}
                  <CountUp
                    value={(q.practical / total) * 100}
                    start={inView}
                    format={(n) => `${Math.round(n)}%`}
                    className="font-mono font-semibold text-ink"
                  />{' '}
                  practical
                </p>
              </div>
              <StackedBar
                start={inView}
                scaleMax={SCALE}
                format={(n) => `${Math.round(n)} h`}
                segments={[
                  { label: 'Theory', value: q.theory, colorClass: 'bg-butter' },
                  { label: 'Practical', value: q.practical, colorClass: 'bg-sky' },
                  { label: 'On-the-job (mandatory)', value: q.ojt, colorClass: 'bg-mint' },
                ]}
              />
            </div>
          )
        })}
      </div>
    </Figure>
  )
}
