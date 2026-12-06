'use client'

import { CountUp, useInView } from '@/components/blog/figures'
import { plan } from './content'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: four weeks, one practice call getting better
// ------------------------------------------------------------------------------
const WEEKS = [
  { theme: 'Ask before you pitch', stamp: 'Asked first', line: '“Before I tell you about us, what made you look at this today?”', fill: 'bg-butter', lift: 'sm:mt-[180px]' },
  { theme: 'Explain the value', stamp: 'Benefit, not feature', line: '“You said month-end takes three days. This does the invoice matching, so it’s closer to one.”', fill: 'bg-sky-soft', lift: 'sm:mt-[120px]' },
  { theme: 'Handle pushback', stamp: 'Clarified', line: '“Fair question. Is it the price itself, or whether it’s worth it next to what you do now?”', fill: 'bg-sky', lift: 'sm:mt-[60px]' },
  { theme: 'Run the whole call', stamp: 'Next step booked', line: '“So the next step is a 20-minute demo with your partner. Does Thursday at 10 work?”', fill: 'bg-mint', lift: 'sm:mt-0' },
] as const

const STEP_MS = 1700
const perWeek = plan.days * plan.calls

export function FourWeekLadderHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  const step = useStepper(inView, WEEKS.length, STEP_MS, 'hero')

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-4 pb-6 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-8"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ Four weeks, one practice call, getting better ]</p>
        <p className="tl-mono text-[10.5px] font-semibold text-ink">
          Practice calls logged{' '}
          <CountUp value={step * perWeek} start={inView} className="font-mono text-[15px] font-bold" />
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-4">
        {WEEKS.map((w, i) => {
          const on = step > i
          const top = step === i + 1
          return (
            <div
              key={w.theme}
              className={`${w.lift} flex flex-col border-2 border-ink p-3 transition-all duration-700 ease-out motion-reduce:transition-none ${
                on ? `${w.fill} translate-y-0 opacity-100` : 'translate-y-4 bg-paper opacity-30'
              } ${top ? 'shadow-[5px_5px_0_var(--color-ink)]' : ''}`}
            >
              <p className="tl-mono text-[10px] font-bold text-ink-2">Week {i + 1}</p>
              <p className="tl-mono mb-2 text-[11px] font-semibold leading-tight text-ink">{w.theme}</p>
              <p
                className="mb-3 text-[13.5px] font-semibold leading-snug text-ink motion-reduce:![clip-path:none]"
                style={printStyle(on, 0.3)}
              >
                {w.line}
              </p>
              <span className="tl-stamp mt-auto self-start text-[9.5px] text-stamp-green" style={stampStyle(on, 1.1, i % 2 ? '4deg' : '-5deg')}>
                {w.stamp}
              </span>
            </div>
          )
        })}
      </div>
      <div className="tl-mono mt-4 grid grid-cols-3 gap-2 text-center text-[10px] font-semibold sm:text-[11px]">
        <p className="border-2 border-ink bg-sheet py-1">{plan.days} days a week</p>
        <p className="border-2 border-ink bg-sheet py-1">{plan.calls} calls a day</p>
        <p className="border-2 border-ink bg-sheet py-1">{plan.minutes} min each</p>
      </div>
    </div>
  )
}
