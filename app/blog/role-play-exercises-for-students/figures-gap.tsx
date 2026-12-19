'use client'

import { CountUp, Figure, useInView } from '@/components/blog/figures'
import { stampStyle } from './fx'

// ------------------------------------------------------------------------------
// NACE: how proficient new graduates are, in their own eyes and in employers' eyes
// ------------------------------------------------------------------------------
const ROWS = [
  { label: 'Communication', self: 78.1, employer: 53.5, focus: true },
  { label: 'Critical thinking', self: 80.8, employer: 55.9, focus: false },
  { label: 'Professionalism', self: 79.7, employer: 50.3, focus: false },
  { label: 'Teamwork', self: 83.5, employer: 81.5, focus: false },
] as const

const pct1 = (n: number) => `${n.toFixed(1)}%`

export function ProficiencyGap() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <Figure
      title="Is the new graduate proficient? Students and employers disagree most on communication"
      caption="Share rating recent graduates very or extremely proficient, on a five-point scale. Both groups rate communication as very or extremely important (96.3% of students, 96.1% of employers). Teamwork is shown for contrast: there, the two groups agree."
      source="NACE, 2024 Student Survey (20,482 college students) and Job Outlook 2025 employer survey, published January 2025."
    >
      <div ref={ref} className="space-y-5">
        <div className="tl-mono flex flex-wrap gap-4 text-[10.5px] font-semibold text-ink">
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 border-2 border-ink bg-butter" /> Students rate themselves
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 border-2 border-ink bg-sky" /> Employers rate new grads
          </span>
        </div>
        {ROWS.map((r, i) => {
          const gap = r.self - r.employer
          return (
            <div key={r.label} className={r.focus ? 'border-2 border-ink bg-paper p-3 shadow-[5px_5px_0_var(--color-ink)]' : 'px-3'}>
              <div className="mb-1.5 flex items-baseline justify-between gap-3">
                <p className="text-sm font-semibold text-ink">{r.label}</p>
                <span
                  className={`tl-stamp ${gap > 10 ? 'text-stamp-red' : 'text-stamp-green'}`}
                  style={stampStyle(inView, 1.1 + i * 0.25, i % 2 ? '3deg' : '-3deg')}
                >
                  {gap > 10 ? `${gap.toFixed(1)} pt gap` : 'They agree'}
                </span>
              </div>
              {[
                { v: r.self, fill: 'bg-butter' },
                { v: r.employer, fill: 'bg-sky' },
              ].map((b, j) => (
                <div key={b.fill} className="mb-1 flex items-center gap-2">
                  <div className="h-5 flex-1 border-2 border-ink bg-sheet">
                    <div
                      className={`h-full border-r-2 border-ink transition-[width] duration-1000 ease-out motion-reduce:transition-none ${b.fill}`}
                      style={{ width: inView ? `${b.v}%` : '0%', transitionDelay: `${i * 150 + j * 120}ms` }}
                    />
                  </div>
                  <CountUp value={b.v} start={inView} format={pct1} className="w-12 text-right font-mono text-xs font-semibold text-ink" />
                </div>
              ))}
            </div>
          )
        })}
      </div>
    </Figure>
  )
}
