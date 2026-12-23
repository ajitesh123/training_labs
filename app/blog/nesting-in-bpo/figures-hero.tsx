'use client'

import { useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: the nesting glide path, week by week, from classroom to the floor
// ------------------------------------------------------------------------------
type Week = { label: string; aht: number; calls: string; support: string; fill: string }

// AHT allowed, as a share of tenured agents' AHT: midpoints of WFM Labs' example ranges
// (week 1: 1.6 to 2.0x, week 2: 1.4 to 1.7x, week 3: 1.3 to 1.5x, graduation within 1.3x).
const WEEKS: Week[] = [
  { label: 'Week 1', aht: 180, calls: 'Simple calls only', support: 'SME beside you', fill: 'bg-peach' },
  { label: 'Week 2', aht: 155, calls: '+ Transfers, holds', support: '1 SME to 7 or 8', fill: 'bg-butter' },
  { label: 'Week 3', aht: 140, calls: '+ Complaints', support: 'Floor walker', fill: 'bg-sky' },
  { label: 'Exit', aht: 130, calls: 'Every call type', support: 'Team leader', fill: 'bg-mint' },
]
const TOP = 180

const STEP_MS = 800

export function GlidePathHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const step = useStepper(inView, WEEKS.length + 1, STEP_MS, 'hero')
  const last = WEEKS.length - 1

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ Nesting: targets glide down to production ]</p>
      <div className="mt-4 flex items-end gap-1.5 border-b-2 border-ink sm:gap-3">
        <p className="tl-mono hidden w-14 shrink-0 self-start pt-1 text-[10px] leading-tight text-ink-2 sm:block">
          AHT vs veterans
        </p>
        {WEEKS.map((w, i) => (
          <div key={w.label} className="flex h-44 flex-1 flex-col justify-end sm:h-52">
            <div
              className={`relative border-2 border-b-0 border-ink transition-[height,opacity] duration-700 ease-out motion-reduce:transition-none ${w.fill} ${
                i === last && step > last ? 'shadow-[5px_0_0_var(--color-ink)]' : ''
              }`}
              style={{ height: step > i ? `${(w.aht / TOP) * 82}%` : '0%', opacity: step > i ? 1 : 0 }}
            >
              <span className="absolute inset-x-0 bottom-full mb-1 text-center font-mono text-[12px] font-bold text-ink sm:text-[15px]">
                {w.aht}%
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-1.5 sm:gap-3">
        <span className="hidden w-14 shrink-0 sm:block" aria-hidden />
        {WEEKS.map((w, i) => (
          <div key={w.label} className={`flex-1 transition-opacity duration-500 ${step > i ? 'opacity-100' : 'opacity-25'}`}>
            <p className="tl-mono text-center text-[11px] font-bold text-ink">{w.label}</p>
            <p className="mt-1.5 border-2 border-ink bg-paper px-1 py-1 text-center text-[11px] leading-tight text-ink sm:text-[12.5px]">
              {w.calls}
            </p>
            <p className="mt-1 text-center text-[11px] leading-tight text-ink-2 sm:text-[12px]">{w.support}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-ink/40 pt-3">
        <p className="max-w-md text-[13px] leading-snug text-ink">
          Each week the handle time allowance shrinks, the call mix widens and the safety net moves further away. Even at exit, a new agent
          is allowed more time than a veteran. The agent leaves when the scores say so.
        </p>
        <span className="tl-stamp text-stamp-green" style={stampStyle(step > last, 0.2, '-4deg')}>
          Exit on evidence
        </span>
      </div>
      <p className="mt-3 text-[11px] leading-snug text-ink-2">
        AHT allowed, as a share of tenured agents’ handle time: midpoints of the example ranges in the WFM Labs wiki. Call types and support
        levels are examples, not a standard; set yours from the process and the client’s targets.
      </p>
    </div>
  )
}
