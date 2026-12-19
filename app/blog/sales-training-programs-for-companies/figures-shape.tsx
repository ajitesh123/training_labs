'use client'

import { useState } from 'react'
import { Figure, SliderField, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// team shape: which ways of buying fit a team of n reps
// ------------------------------------------------------------------------------
type Fit = 'fit' | 'check' | 'no'

type Shape = {
  name: string
  example: string
  judge: (n: number) => { fit: Fit; note: string }
}

const MAX = 200
const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`

// Published prices from Kayvon Kay's comparison (vendor prices as of July 2026).
const SHAPES: Shape[] = [
  {
    name: 'Per-seat course or membership',
    example: 'MEDDIC Academy, $297 for the full course',
    judge: (n) => ({ fit: 'fit', note: `${usd(n * 297)} for the team` }),
  },
  {
    name: 'Seats on an open course',
    example: 'Winning by Design, $1,500 to $2,500 per person; private from $30,000',
    judge: (n) => {
      const note = `${usd(n * 1500)} to ${usd(n * 2500)}`
      if (n * 1500 >= 30000) return { fit: 'no', note: `${note}; a private course costs less` }
      if (n * 2500 >= 30000) return { fit: 'check', note: `${note}; ask for a private quote` }
      return { fit: 'fit', note }
    },
  },
  {
    name: 'Private two-day onsite',
    example: 'ASLAN, $15,000 to $27,500 per cohort of up to 20',
    judge: (n) => {
      const cohorts = Math.ceil(n / 20)
      const low = (cohorts * 15000) / n
      const note = `${cohorts} cohort${cohorts > 1 ? 's' : ''}, from ${usd(low)} per rep`
      return low > 2500 ? { fit: 'no', note: `${note}; you pay for empty seats` } : { fit: 'fit', note }
    },
  },
  {
    name: 'Enterprise program',
    example: 'Imparta, smallest pilot 50 to 200 users',
    judge: (n) => {
      if (n < 50) return { fit: 'no', note: 'Below the smallest pilot' }
      if (n < 200) return { fit: 'check', note: 'Check their minimum' }
      return { fit: 'fit', note: 'Built for this size' }
    },
  },
]

const FILL: Record<Fit, string> = { fit: 'bg-mint', check: 'bg-butter', no: 'bg-peach' }
const STAMP: Record<Fit, { text: string; cls: string }> = {
  fit: { text: 'Fits', cls: 'text-stamp-green' },
  check: { text: 'Compare', cls: 'text-ink' },
  no: { text: 'Wrong shape', cls: 'text-stamp-red' },
}

// Square-root scale, so small teams are not squeezed into the first pixels.
const pos = (n: number) => (Math.sqrt(n) - 1) / (Math.sqrt(MAX) - 1)

/** Contiguous runs of the same fit across 1..MAX reps. */
function runs(shape: Shape) {
  const out: { from: number; to: number; fit: Fit }[] = []
  for (let n = 1; n <= MAX; n++) {
    const fit = shape.judge(n).fit
    const last = out[out.length - 1]
    if (last && last.fit === fit) last.to = n
    else out.push({ from: n, to: n, fit })
  }
  return out
}

export function TeamShapeFit() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [reps, setReps] = useState(12)

  return (
    <Figure
      title="Your team size decides which way of buying makes sense"
      caption="Example programs chosen because they publish prices. The ‘empty seats’ line compares a private cohort’s cost per rep with the top of the open-course range ($2,500). Travel, materials and customization are extra and not included."
      source="Kayvon Kay’s comparison of 23 corporate sales training programs (May 2026), with vendor prices as of July 2026."
    >
      <div ref={ref}>
        <SliderField label="Reps to train" value={reps} min={1} max={MAX} step={1} onChange={setReps} format={(n) => `${n}`} />
        <div className="mt-5 space-y-4">
          {SHAPES.map((s, i) => {
            const j = s.judge(reps)
            return (
              <div key={s.name} className={inView ? 'blog-fade-up' : 'opacity-0'} style={{ animationDelay: `${i * 120}ms` }}>
                <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-ink">{s.name}</p>
                    <p className="text-xs text-ink-2">{s.example}</p>
                  </div>
                  <span key={`${j.fit}-${i}`} className={`tl-mono border-2 border-current px-1.5 py-0.5 text-[10px] font-bold ${STAMP[j.fit].cls}`}>
                    {STAMP[j.fit].text}
                  </span>
                </div>
                <div className="relative flex h-5 border-2 border-ink bg-sheet">
                  <span
                    className="absolute z-10 -top-1 bottom-[-4px] w-[3px] bg-ink transition-[left] duration-300"
                    style={{ left: `calc(${pos(reps) * 100}% - 1.5px)` }}
                  />
                  {runs(s).map((r) => (
                    <div
                      key={r.from}
                      className={`h-full border-r-2 border-ink last:border-r-0 ${FILL[r.fit]}`}
                      style={{ width: `${(pos(r.to) - pos(r.from) + (r.to === MAX ? 0 : pos(r.to + 1) - pos(r.to))) * 100}%` }}
                    />
                  ))}
                </div>
                <p className="mt-1 font-mono text-xs font-semibold text-ink">{j.note}</p>
              </div>
            )
          })}
        </div>
        <div className="tl-mono mt-4 flex flex-wrap gap-3 text-[10px] text-ink-2">
          <span className="flex items-center gap-1">
            <span className="h-3 w-3 border-2 border-ink bg-mint" /> Fits
          </span>
          <span className="flex items-center gap-1">
            <span className="h-3 w-3 border-2 border-ink bg-butter" /> Compare
          </span>
          <span className="flex items-center gap-1">
            <span className="h-3 w-3 border-2 border-ink bg-peach" /> Wrong shape
          </span>
          <span>Scale: 1 to {MAX} reps</span>
        </div>
      </div>
    </Figure>
  )
}
