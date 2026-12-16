'use client'

import { useState } from 'react'
import { CountUp, Figure, SliderField, useInView } from '@/components/blog/figures'
import { ENABLEMENT_SALARY, SEMINAR_SEAT, SOFTWARE_SEAT } from './content'

// ------------------------------------------------------------------------------
// cost per rep: a salary that spreads out against a price that does not move
// ------------------------------------------------------------------------------
const MIN = 10
const MAX = 100
const TOP = 12000
const PLOT = { x: 14, y: 22, w: 572, h: 246 }
const CROSS = ENABLEMENT_SALARY / SEMINAR_SEAT

const px = (reps: number) => round(PLOT.x + ((reps - MIN) / (MAX - MIN)) * PLOT.w)
const py = (usd: number) => round(PLOT.y + PLOT.h - (Math.min(usd, TOP) / TOP) * PLOT.h)
const CURVE = Array.from({ length: MAX - MIN + 1 }, (_, i) => MIN + i)
  .map((r, i) => `${i === 0 ? 'M' : 'L'}${px(r)} ${py(ENABLEMENT_SALARY / r)}`)
  .join(' ')

export function CostPerRep() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [reps, setReps] = useState(20)
  const hire = ENABLEMENT_SALARY / reps
  const cards = [
    { label: 'One enablement manager', value: hire, fill: 'bg-butter', note: 'per rep, every year' },
    { label: 'A two-day seminar', value: SEMINAR_SEAT, fill: 'bg-sky', note: 'per rep, once' },
    { label: 'An enablement tool', value: SOFTWARE_SEAT, fill: 'bg-mint', note: 'per rep, every year' },
  ]

  return (
    <Figure
      title="How many reps before a hire costs less than a seminar?"
      caption="Average US salary of $120,291 without benefits or bonus, a non-member seat at $2,445 without travel or time off the phones, and a published software price of $45 a user a month. Prices read in December 2026."
      source="Salary.com (figures as of November 2026), American Management Association and SalesHood."
    >
      <div ref={ref}>
        <svg viewBox="0 0 600 310" className="block w-full border-2 border-ink bg-paper" role="img" aria-label="Cost per rep of one enablement manager falls as the team grows and crosses the seminar price at about 49 reps">
          <rect x={PLOT.x} y={py(SOFTWARE_SEAT)} width={PLOT.w} height={PLOT.y + PLOT.h - py(SOFTWARE_SEAT)} fill="var(--color-mint)" stroke="var(--color-ink)" strokeWidth="2" />
          <line x1={PLOT.x} x2={PLOT.x + PLOT.w} y1={py(SEMINAR_SEAT)} y2={py(SEMINAR_SEAT)} stroke="var(--color-signal)" strokeWidth="6" />
          <path
            d={CURVE}
            pathLength={100}
            fill="none"
            stroke="var(--color-stamp-red)"
            strokeWidth="7"
            strokeDasharray="100"
            className="transition-[stroke-dashoffset] duration-[1600ms] ease-out motion-reduce:transition-none"
            style={{ strokeDashoffset: inView ? 0 : 100 }}
          />
          <line
            x1="0"
            x2="0"
            y1={PLOT.y - 12}
            y2={PLOT.y + PLOT.h}
            stroke="var(--color-ink)"
            strokeWidth="4"
            strokeDasharray="9 7"
            style={{ transform: `translateX(${px(reps)}px)` }}
          />
          <text x="150" y="78" fontSize="25" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--color-stamp-red)" stroke="var(--color-paper)" strokeWidth="10" paintOrder="stroke">
            One enablement manager
          </text>
          <text x="340" y={py(SEMINAR_SEAT) - 14} fontSize="25" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--color-signal)" stroke="var(--color-paper)" strokeWidth="10" paintOrder="stroke">
            Seminar seat
          </text>
          <g className="transition-opacity delay-[1500ms] duration-500" style={{ opacity: inView ? 1 : 0 }}>
            <circle cx={px(CROSS)} cy={py(SEMINAR_SEAT)} r="13" fill="var(--color-butter)" stroke="var(--color-ink)" strokeWidth="4" />
          </g>
          <text x={PLOT.x} y="298" fontSize="25" fontFamily="var(--font-mono)" fill="var(--color-ink)">
            10 reps
          </text>
          <text x={px(CROSS)} y="298" textAnchor="middle" fontSize="25" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--color-ink)">
            49
          </text>
          <text x={PLOT.x + PLOT.w} y="298" textAnchor="end" fontSize="25" fontFamily="var(--font-mono)" fill="var(--color-ink)">
            100 reps
          </text>
        </svg>
        <div className="mt-4">
          <SliderField label="Reps on the team" value={reps} min={MIN} max={MAX} step={1} onChange={setReps} format={(n) => `${n}`} />
        </div>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
          {cards.map((c) => (
            <div key={c.label} className={`flex items-center justify-between gap-3 border-2 border-ink p-3 sm:block ${c.fill}`}>
              <p className="text-[14.5px] font-semibold leading-snug text-ink">{c.label}</p>
              <div className="text-right sm:mt-1 sm:text-left">
                <CountUp
                  value={c.value}
                  start={inView}
                  durationMs={500}
                  format={(n) => `$${Math.round(n).toLocaleString('en-US')}`}
                  className="font-mono text-[23px] font-bold leading-none text-ink"
                />
                <p className="mt-0.5 text-[12.5px] text-ink">{c.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Figure>
  )
}

// Server and browser must print the same digits, so every coordinate is rounded.
function round(n: number) {
  return Math.round(n * 100) / 100
}
