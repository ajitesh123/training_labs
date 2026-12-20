'use client'

import { CountUp, useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: the SaaS deal as a bow tie, read top to bottom
// ------------------------------------------------------------------------------
// Widths draw the bow tie: wide at prospecting, narrow at the signature, wide again at expansion.
const ROWS = [
  { stage: 'Prospect', role: 'SDR', width: 100, fill: 'bg-butter' },
  { stage: 'Discover', role: 'AE', width: 82, fill: 'bg-sky' },
  { stage: 'Demo', role: 'AE', width: 66, fill: 'bg-sky' },
  { stage: 'Price', role: 'AE', width: 50, fill: 'bg-sky' },
  { stage: 'Sign', role: 'AE', width: 30, fill: 'bg-sheet' },
  { stage: 'Onboard', role: 'CSM', width: 50, fill: 'bg-mint' },
  { stage: 'Adopt', role: 'CSM', width: 66, fill: 'bg-mint' },
  { stage: 'Renew', role: 'CSM or AE', width: 82, fill: 'bg-mint' },
  { stage: 'Expand', role: 'AM or AE', width: 100, fill: 'bg-mint' },
] as const

const KNOT = 4
const STAMP_AT = ROWS.length + 1

export function BowTieHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const step = useStepper(inView, STAMP_AT, 650, 'bowtie')

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ One SaaS customer, nine conversations ]</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-[1.6fr_1fr]">
        <ol className="space-y-1.5" aria-label="Stages of a SaaS deal, from prospecting to expansion">
          {ROWS.map((r, i) => {
            const on = step > i
            const knot = i === KNOT
            return (
              <li key={r.stage} className="grid grid-cols-[1fr_4.8rem] items-center gap-2 sm:grid-cols-[1fr_5.5rem]">
                <div className="flex h-8 justify-center">
                  <div
                    className={`flex items-center justify-center border-2 border-ink transition-[width,opacity] duration-500 ease-out motion-reduce:transition-none ${r.fill} ${
                      knot && on ? 'shadow-[3px_3px_0_var(--color-ink)]' : ''
                    }`}
                    style={{ width: on ? `${r.width}%` : '8%', opacity: on ? 1 : 0.25 }}
                  >
                    <span className="tl-mono truncate px-1 text-[10.5px] font-semibold text-ink sm:text-[11.5px]">{r.stage}</span>
                  </div>
                </div>
                <span
                  className={`tl-mono text-[9.5px] font-semibold text-ink-2 transition-opacity duration-300 sm:text-[10.5px] ${on ? 'opacity-100' : 'opacity-0'}`}
                >
                  {r.role}
                </span>
              </li>
            )
          })}
        </ol>
        <div className="flex flex-col gap-3">
          <div className="border-2 border-ink bg-paper p-3">
            <p className="tl-mono text-[10px] font-semibold text-ink-2">Above the knot</p>
            <p className="mt-1 text-[13px] leading-snug text-ink">
              Win the customer: four conversations, then a signature.
            </p>
          </div>
          <div className={`border-2 border-ink p-3 transition-colors duration-500 ${step > KNOT + 1 ? 'bg-mint' : 'bg-paper'}`}>
            <p className="tl-mono text-[10px] font-semibold text-ink-2">Below the knot</p>
            <p className="mt-1 text-[13px] leading-snug text-ink">Keep and grow them. Median share of new ARR from existing customers:</p>
            <p className="mt-1 font-mono text-3xl font-bold text-ink">
              <CountUp value={step > KNOT + 1 ? 40 : 0} start={inView} format={(n) => `${Math.round(n)}%`} />
            </p>
          </div>
          <span className="tl-stamp self-start text-stamp-green" style={stampStyle(step >= STAMP_AT, 0, '-4deg')}>
            The sale keeps going
          </span>
        </div>
      </div>
      <p className="mt-3 text-[11px] leading-snug text-ink-2">
        The bow tie shape follows Winning by Design’s Bowtie model. Roles vary: in the Bridge Group’s 2026 survey, 38% of companies gave AEs sole or
        blended ownership of renewal and expansion. The 40% is Benchmarkit’s median for 2024 (2025 report).
      </p>
    </div>
  )
}
