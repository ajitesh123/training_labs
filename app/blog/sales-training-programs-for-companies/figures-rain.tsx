'use client'

import { CountUp, Figure, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// RAIN Group and Allego, 2024: what the effective third does differently
// ------------------------------------------------------------------------------
const ROWS = [
  { label: 'Use in-person, instructor-led training', hi: 93, lo: 65, better: 'higher' },
  { label: 'Encourage mentoring or coaching on a regular basis', hi: 55.7, lo: 19, better: 'higher' },
  { label: 'Onboarding moves straight into continuous learning', hi: 30, lo: 7.6, better: 'higher' },
  { label: 'Undesired seller turnover', hi: 33.8, lo: 45.5, better: 'lower' },
] as const

const pct0 = (n: number) => `${Math.round(n)}%`
const pct1 = (n: number) => `${n.toFixed(1)}%`

export function EffectiveThird() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <Figure
      title="Only 33% rate their sales training highly effective. Here is what that third does differently"
      caption="Survey of 242 sales professionals; organizations are grouped by how effective respondents rated their own training. Self-reported, and RAIN Group sells sales training, so treat the gaps as direction rather than proof. For turnover, lower is better."
      source="RAIN Group and Allego, Continuous Learning in Sales, November 2024; coaching figures as reported by Sales and Marketing Management, November 2025."
    >
      <div ref={ref} className="space-y-5">
        <div className="tl-mono flex flex-wrap gap-4 text-[10.5px] font-semibold text-ink">
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 border-2 border-ink bg-mint" /> Highly effective training
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 border-2 border-ink bg-peach" /> Less effective
          </span>
        </div>
        {ROWS.map((r, i) => (
          <div key={r.label}>
            <p className="mb-1.5 text-sm font-semibold text-ink">
              {r.label}
              {r.better === 'lower' && <span className="tl-mono ml-2 text-[10px] text-ink-2">(lower is better)</span>}
            </p>
            {[
              { v: r.hi, fill: 'bg-mint' },
              { v: r.lo, fill: 'bg-peach' },
            ].map((b, j) => (
              <div key={b.fill} className="mb-1 flex items-center gap-2">
                <div className="h-5 flex-1 border-2 border-ink bg-sheet">
                  <div
                    className={`h-full border-r-2 border-ink transition-[width] duration-1000 ease-out motion-reduce:transition-none ${b.fill}`}
                    style={{ width: inView ? `${b.v}%` : '0%', transitionDelay: `${i * 160 + j * 120}ms` }}
                  />
                </div>
                <CountUp value={b.v} start={inView} format={Number.isInteger(b.v) ? pct0 : pct1} className="w-12 text-right font-mono text-xs font-semibold text-ink" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </Figure>
  )
}
