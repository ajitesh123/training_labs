'use client'

import { CountUp, useInView } from '@/components/blog/figures'
import { MOMENTS } from './content'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: one store visit, six moments
// ------------------------------------------------------------------------------
const VISIT_MINUTES = 20
const STEP_MS = 1500
const FILLS = ['bg-butter', 'bg-sky-soft', 'bg-mint', 'bg-peach', 'bg-sky', 'bg-butter'] as const
const TICKS = [0, 5, 10, 15, 20] as const

export function StoreVisitHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  const step = useStepper(inView, MOMENTS.length, STEP_MS, 'hero')
  const minute = step === 0 ? 0 : step === MOMENTS.length ? VISIT_MINUTES : MOMENTS[step - 1].minute

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-4 pb-6 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-8"
    >
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ One store visit, about 20 minutes ]</p>
        <p className="tl-mono text-[10.5px] font-semibold text-ink">
          Minute <CountUp value={minute} start={inView} className="font-mono text-[15px] font-bold" />
        </p>
      </div>

      <div className="mb-1 h-4 border-2 border-ink bg-paper">
        <div
          className="h-full border-r-2 border-ink bg-butter transition-[width] duration-1000 ease-out motion-reduce:transition-none"
          style={{ width: `${(minute / VISIT_MINUTES) * 100}%` }}
        />
      </div>
      <div className="tl-mono mb-5 flex justify-between text-[9.5px] text-ink-2">
        {TICKS.map((t) => (
          <span key={t}>{t} min</span>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {MOMENTS.map((m, i) => {
          const on = step > i
          const top = step === i + 1
          return (
            <div
              key={m.id}
              className={`flex min-h-[148px] flex-col border-2 border-ink p-2.5 transition-all duration-700 ease-out motion-reduce:transition-none sm:p-3 ${
                on ? `${FILLS[i]} translate-y-0 opacity-100` : 'translate-y-3 bg-paper opacity-30'
              } ${top ? 'shadow-[5px_5px_0_var(--color-ink)]' : ''}`}
            >
              <p className="tl-mono text-[10px] font-bold text-ink-2">
                {i + 1} · {m.name}
              </p>
              <p
                className="mb-1 mt-1.5 text-[11px] text-ink-2 motion-reduce:![clip-path:none] sm:text-xs"
                style={printStyle(on, 0.2)}
              >
                Shopper: {m.shopper}
              </p>
              <span
                className="tl-stamp mt-auto max-w-full self-start whitespace-normal text-[8.5px] leading-tight text-stamp-green sm:whitespace-nowrap sm:text-[9.5px]"
                style={stampStyle(on, 0.9, i % 2 ? '4deg' : '-5deg')}
              >
                {m.strongStamp}
              </span>
            </div>
          )
        })}
      </div>
      <p className="tl-mono mt-4 border-2 border-ink bg-sheet py-1 text-center text-[10px] font-semibold sm:text-[11px]">
        Six moments to train · one pass mark each
      </p>
    </div>
  )
}
