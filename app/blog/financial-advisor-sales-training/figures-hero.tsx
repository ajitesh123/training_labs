'use client'

import { useInView } from '@/components/blog/figures'
import { CONVOS } from './content'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: one client file, six conversations from prospect to advocate
// ------------------------------------------------------------------------------
const STEP_MS = 1400
const FILLS = ['bg-peach', 'bg-butter', 'bg-sky-soft', 'bg-mint', 'bg-peach', 'bg-sky'] as const
const STAGES = [
  { label: 'Prospect', upTo: 2 },
  { label: 'Client', upTo: 5 },
  { label: 'Advocate', upTo: 6 },
] as const

export function ClientFileHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  const step = useStepper(inView, CONVOS.length, STEP_MS, 'hero')
  const stage = STAGES.findIndex((s) => step <= s.upTo)

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-4 pb-6 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-8"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ One client file, six conversations ]</p>
        <p className="tl-mono text-[10.5px] font-semibold text-ink">
          {step} / {CONVOS.length} practiced
        </p>
      </div>

      <div className="relative">
        <div className="absolute bottom-3 left-[13px] top-3 w-0.5 bg-ink/15" aria-hidden />
        <div
          className="absolute left-[13px] top-3 w-0.5 bg-ink transition-[height] duration-1000 ease-out motion-reduce:transition-none"
          style={{ height: `calc(${(step / CONVOS.length) * 100}% - 12px)` }}
          aria-hidden
        />
        <ol className="space-y-2.5">
          {CONVOS.map((c, i) => {
            const on = step > i
            const top = step === i + 1
            return (
              <li key={c.id} className="relative grid grid-cols-[28px_1fr] items-start gap-3">
                <span
                  className={`relative z-10 mt-2.5 flex h-7 w-7 items-center justify-center border-2 border-ink font-mono text-[11px] font-bold transition-colors duration-500 ${
                    on ? `${FILLS[i]} text-ink` : 'bg-paper text-ink-2'
                  }`}
                >
                  {i + 1}
                </span>
                <div
                  className={`border-2 border-ink p-2.5 transition-all duration-700 ease-out motion-reduce:transition-none sm:flex sm:items-center sm:justify-between sm:gap-4 sm:p-3 ${
                    on ? 'translate-x-0 bg-sheet opacity-100' : 'translate-x-2 bg-paper opacity-35'
                  } ${top ? 'shadow-[5px_5px_0_var(--color-ink)]' : ''}`}
                >
                  <div className="min-w-0">
                    <p className="tl-mono text-[10px] font-bold text-ink-2">
                      {c.when} · {c.name}
                    </p>
                    <p
                      className="mt-1 text-[12px] leading-snug text-ink motion-reduce:![clip-path:none] sm:text-[13px]"
                      style={printStyle(on, 0.15)}
                    >
                      {c.client}
                    </p>
                  </div>
                  <span
                    className="tl-stamp mt-2 shrink-0 text-[9px] text-stamp-green sm:mt-0 sm:text-[10px]"
                    style={stampStyle(on, 0.85, i % 2 ? '4deg' : '-4deg')}
                  >
                    {c.strongStamp}
                  </span>
                </div>
              </li>
            )
          })}
        </ol>
      </div>

      <div className="tl-mono mt-5 grid grid-cols-3 gap-2 text-center text-[10px] font-semibold sm:text-[11px]">
        {STAGES.map((s, i) => (
          <p
            key={s.label}
            className={`border-2 border-ink py-1 transition-colors duration-500 ${
              inView && i <= Math.max(stage, 0) ? 'bg-butter text-ink' : 'bg-paper text-ink-2'
            }`}
          >
            {s.label}
          </p>
        ))}
      </div>
    </div>
  )
}
