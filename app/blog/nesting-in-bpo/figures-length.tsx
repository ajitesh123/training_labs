'use client'

import { Figure, useInView } from '@/components/blog/figures'
import { LENGTHS } from './content'
import { stampStyle } from './fx'

// ------------------------------------------------------------------------------
// how long nesting lasts: six sources on one week axis
// ------------------------------------------------------------------------------
const AXIS = 6
const TICKS = [0, 1, 2, 3, 4, 5, 6]
const pct = (w: number) => `${(w / AXIS) * 100}%`

export function NestingLengths() {
  const { ref, inView } = useInView<HTMLDivElement>()

  return (
    <Figure
      title="How long nesting lasts: six sources, one axis in weeks"
      caption="Each bar is the range a source gives for nesting, not for the whole training program. The ProcedureFlow bar is the most common answer in its survey; over 20% of its centers ran five to six weeks."
      source="ZeniaHR (no date shown); ICMI 2006 Agent Training and Performance Development Report (May 2006 survey, 218 respondents); Reliasourcing (November 2026); TimeChamp (October 2026); PITON-Global (updated November 2026); ProcedureFlow State of Contact Center Training (June 2021)."
    >
      <div ref={ref}>
        <div className="relative space-y-3 pb-1">
          <div className="pointer-events-none absolute inset-y-0 left-[38%] right-0 sm:left-[34%]" aria-hidden>
            {TICKS.map((t) => (
              <span key={t} className="absolute inset-y-0 border-l border-dashed border-ink/20" style={{ left: pct(t) }} />
            ))}
            <span
              className={`absolute inset-y-0 bg-butter/40 transition-opacity duration-700 ${inView ? 'opacity-100' : 'opacity-0'}`}
              style={{ left: pct(2), width: pct(2), transitionDelay: '1.6s' }}
            />
          </div>
          {LENGTHS.map((l, i) => (
            <div key={l.source} className="relative grid grid-cols-[38%_1fr] items-center gap-0 sm:grid-cols-[34%_1fr]">
              <div className="pr-3">
                <p className="text-[13px] font-semibold leading-tight text-ink">{l.source}</p>
                <p className="text-[11.5px] leading-tight text-ink-2">{l.note}</p>
              </div>
              <div className="relative h-6">
                <div
                  className="absolute inset-y-0 border-2 border-ink bg-sky transition-[width] duration-700 ease-out motion-reduce:transition-none"
                  style={{ left: pct(l.low), width: inView ? pct(l.high - l.low) : '0%', transitionDelay: `${i * 160}ms` }}
                >
                  <span
                    className={`tl-mono absolute left-full ml-1.5 whitespace-nowrap text-[10.5px] font-bold text-ink transition-opacity duration-300 ${
                      inView ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{ transitionDelay: `${i * 160 + 600}ms` }}
                  >
                    {l.low} to {l.high} wk
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-[38%_1fr] sm:grid-cols-[34%_1fr]">
          <span />
          <div className="relative mt-1 h-4 border-t-2 border-ink">
            {TICKS.map((t) => (
              <span key={t} className="tl-mono absolute top-0.5 -translate-x-1/2 text-[10px] text-ink-2" style={{ left: pct(t) }}>
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="max-w-md text-[13.5px] leading-snug text-ink">
            All six ranges include week three, and most sit between weeks two and four. That is a planning range for staffing, not an exit rule.
          </p>
          <span className="tl-stamp text-stamp-red" style={stampStyle(inView, 1.9, '-4deg')}>
            Range, not a rule
          </span>
        </div>
      </div>
    </Figure>
  )
}
