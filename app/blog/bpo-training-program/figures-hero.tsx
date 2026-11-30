'use client'

import type { ReactNode } from 'react'
import { CountUp, useInView } from '@/components/blog/figures'
import { stampStyle } from './fx'

// ------------------------------------------------------------------------------
// hero: one batch, from offer letter to the live queue
// ------------------------------------------------------------------------------
// Widths follow the upper end of each phase in weeks (PITON-Global, Dec 2025).
type Phase = { label: string; span: string; grow: number; fill: string; live?: boolean }

const PHASES: Phase[] = [
  { label: 'Orientation', span: '1 to 2 days', grow: 0.5, fill: 'bg-butter' },
  { label: 'Foundation skills', span: '1 to 2 weeks', grow: 2, fill: 'bg-butter' },
  { label: 'Process and systems', span: '1 to 4 weeks', grow: 4, fill: 'bg-sky' },
  { label: 'Nesting', span: '2 to 4 weeks', grow: 4, fill: 'bg-mint', live: true },
]

const STEP = 0.55

export function BatchTrackHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const gateAt = STEP * 3 + 0.5

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-4 pb-6 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-8"
    >
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 sm:mb-14">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ One BPO batch, offer letter to live queue ]</p>
        <p className="tl-mono text-[10.5px] text-ink-2">Voice process</p>
      </div>

      {/* desktop: one track, phases fill left to right */}
      <div className="hidden sm:block">
        <div className="flex items-stretch">
          {PHASES.map((p, i) => (
            <div key={p.label} className="relative flex flex-col" style={{ flexGrow: p.grow, flexBasis: 0 }}>
              <div className="relative h-12 border-y-2 border-l-2 border-ink bg-paper">
                <div
                  className={`h-full origin-left transition-transform duration-700 ease-out motion-reduce:transition-none ${p.fill}`}
                  style={{ transform: inView ? 'scaleX(1)' : 'scaleX(0)', transitionDelay: `${0.2 + i * STEP}s` }}
                />
              </div>
              {i === 3 && (
                <span className="absolute -top-10 left-0 -translate-x-1/2">
                  <span className="tl-stamp text-stamp-green" style={stampStyle(inView, gateAt, '-6deg')}>
                    Client cert
                  </span>
                </span>
              )}
              <p className="tl-mono mt-2 pr-2 text-[10.5px] font-semibold leading-tight text-ink">{p.label}</p>
              <p className="mt-0.5 pr-2 text-[12px] leading-tight text-ink-2">{p.span}</p>
            </div>
          ))}
          <div className="flex w-24 shrink-0 flex-col">
            <div
              className={`flex h-12 items-center justify-center border-2 border-ink bg-peach px-2 transition-shadow duration-300 ${
                inView ? 'shadow-[5px_5px_0_var(--color-ink)]' : ''
              }`}
              style={{ transitionDelay: `${0.2 + 4 * STEP}s` }}
            >
              <span className="tl-mono text-center text-[10.5px] font-bold leading-tight text-ink">Live queue</span>
            </div>
            <p className="mt-2 text-[12px] leading-tight text-ink-2">Production targets</p>
          </div>
        </div>
      </div>

      {/* mobile: the same phases as stacked rows */}
      <ol className="space-y-2.5 sm:hidden">
        {PHASES.map((p, i) => (
          <li key={p.label} className="flex items-center gap-3">
            <div className="h-9 w-28 shrink-0 border-2 border-ink bg-paper">
              <div
                className={`h-full origin-left transition-transform duration-700 ease-out motion-reduce:transition-none ${p.fill}`}
                style={{
                  transform: inView ? `scaleX(${p.grow / 4})` : 'scaleX(0)',
                  transitionDelay: `${0.2 + i * STEP}s`,
                }}
              />
            </div>
            <div className="min-w-0">
              <p className="tl-mono text-[10.5px] font-semibold text-ink">{p.label}</p>
              <p className="text-[12px] text-ink-2">{p.span}</p>
            </div>
            {i === 3 && (
              <span className="tl-stamp ml-auto shrink-0 text-[9px] text-stamp-green" style={stampStyle(inView, gateAt, '-6deg')}>
                Certified
              </span>
            )}
          </li>
        ))}
        <li className="tl-mono border-2 border-ink bg-peach px-3 py-2 text-[10.5px] font-bold text-ink shadow-[4px_4px_0_var(--color-ink)]">
          Live queue, production targets
        </li>
      </ol>

      <div className="mt-7 grid gap-2.5 sm:grid-cols-3">
        <Stat label="Offer to live queue" note="PITON-Global, Dec 2025">
          <span>4 to 10 wk</span>
        </Stat>
        <Stat label="India’s domestic voice standard" note="SSC/Q2210, NQR">
          <CountUp value={450} start={inView} /> h
        </Stat>
        <Stat label="Contact center agent attrition" note="NICE, 2024 data">
          <CountUp value={39} start={inView} format={(n) => `${Math.round(n)}%`} />
        </Stat>
      </div>
    </div>
  )
}

function Stat({ label, note, children }: { label: string; note: string; children: ReactNode }) {
  return (
    <div className="border-2 border-ink bg-paper px-3 py-2.5">
      <p className="font-mono text-[22px] font-bold leading-none text-ink">{children}</p>
      <p className="mt-1.5 text-[12.5px] leading-snug text-ink">{label}</p>
      <p className="tl-mono mt-0.5 text-[9.5px] text-ink-2">{note}</p>
    </div>
  )
}
