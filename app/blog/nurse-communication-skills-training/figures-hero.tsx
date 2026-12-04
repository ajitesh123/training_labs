'use client'

import { useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: one 12-hour shift, four conversations that carry the risk
// ------------------------------------------------------------------------------
const TALKS = [
  { time: '7:05', pos: 1, who: 'Next nurse', line: '“Say the plan back to me before I go.”', tool: 'I-PASS', fill: 'bg-sky', stamp: 'Plan repeated' },
  { time: '10:00', pos: 25, who: 'Nursing aide', line: '“Call me if the top number is under 100.”', tool: 'Closed loop', fill: 'bg-mint', stamp: 'Limit agreed' },
  { time: '2:10', pos: 59.7, who: 'Physician', line: '“I’d like you to see him now.”', tool: 'SBAR', fill: 'bg-butter', stamp: 'Request made' },
  { time: '4:40', pos: 80.6, who: 'Unsafe order', line: '“This is a safety issue.”', tool: 'CUS', fill: 'bg-peach', stamp: 'Dose held' },
] as const

const HOURS = ['7 am', '10', '1 pm', '4', '7 pm']
const STEP_MS = 1100

const tilt = (i: number) => (i % 2 ? '4deg' : '-5deg')

export function ShiftHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  const step = useStepper(inView, TALKS.length, STEP_MS, 'hero')
  const at = step === 0 ? 0 : TALKS[step - 1].pos

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-4 pb-6 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-8"
    >
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ One shift, four conversations ]</p>
        <p className="tl-mono text-[10.5px] text-ink-2">Med-surg unit · example</p>
      </div>

      <div className="mb-8">
        <div className="relative h-9 border-2 border-ink bg-paper">
          <div
            className="absolute inset-y-0 left-0 border-r-2 border-ink bg-sky-soft transition-[width] duration-1000 ease-out motion-reduce:transition-none"
            style={{ width: `${at}%` }}
          />
          {TALKS.map((t, i) => (
            <span
              key={t.time}
              className={`absolute top-1/2 h-5 w-5 -translate-y-1/2 border-2 border-ink transition-transform duration-500 motion-reduce:transition-none ${
                step > i ? `${t.fill} scale-100` : 'scale-0'
              }`}
              style={{ left: `calc(${t.pos}% - ${t.pos < 5 ? 0 : 10}px)` }}
            />
          ))}
        </div>
        <div className="tl-mono mt-1.5 flex justify-between text-[10px] text-ink-2">
          {HOURS.map((h) => (
            <span key={h}>{h}</span>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {TALKS.map((t, i) => {
          const on = step > i
          return (
            <div
              key={t.time}
              className={`border-2 border-ink bg-sheet p-3 transition-opacity duration-500 motion-reduce:transition-none ${on ? 'opacity-100' : 'opacity-25'}`}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="tl-mono text-[10.5px] font-semibold text-ink">
                  {t.time} · {t.who}
                </p>
                <span className={`tl-mono border-2 border-ink px-1.5 py-0.5 text-[9.5px] font-semibold text-ink ${t.fill}`}>
                  {t.tool}
                </span>
              </div>
              <p className="text-[15px] sm:min-h-[22px] font-semibold leading-snug text-ink motion-reduce:![clip-path:none]" style={printStyle(on, 0.1)}>
                {t.line}
              </p>
              <div className="mt-3 flex justify-end">
                <span className="tl-stamp text-[10.5px] text-stamp-green" style={stampStyle(on, 0.8, tilt(i))}>
                  {t.stamp}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
