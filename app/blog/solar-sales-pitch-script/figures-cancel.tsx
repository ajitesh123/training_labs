'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// the cancellation deadline: count business days, skip Sundays and holidays
// ------------------------------------------------------------------------------
// February 7 to 27, 2027. February 7 is a Sunday; Presidents’ Day (Washington’s
// Birthday) falls on Monday, February 15, and is a holiday under both rules.
const FIRST = 7
const LAST_DAY = 27
const HOLIDAY = 15
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

type SignDay = '8' | '11' | '13'
type Rule = 'ftc' | 'senior'

const dow = (d: number) => (d - FIRST) % 7
const isBusinessDay = (d: number) => dow(d) !== 0 && d !== HOLIDAY

function countDays(sign: number, n: number): number[] {
  const out: number[] = []
  for (let d = sign + 1; d <= LAST_DAY && out.length < n; d++) if (isBusinessDay(d)) out.push(d)
  return out
}

const DAYS = Array.from({ length: LAST_DAY - FIRST + 1 }, (_, i) => FIRST + i)

export function CancelCalendar() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const [sign, setSign] = useState<SignDay>('11')
  const [rule, setRule] = useState<Rule>('ftc')
  const n = rule === 'ftc' ? 3 : 5
  const counted = countDays(Number(sign), n)
  const step = useStepper(inView, counted.length + 1, 420, `${sign}-${rule}`)
  const deadline = counted[counted.length - 1]
  const done = step > counted.length

  return (
    <Figure
      title="Pick the signing day: when does the right to cancel run out?"
      caption="Example dates in February 2027. The count starts the day after signing and skips Sundays and holidays; Presidents’ Day is a holiday under both rules. California starts the clock when the buyer receives a signed, dated copy of the contract, assumed here to be the signing day. Check your own state’s rule."
      source="FTC Cooling-Off Rule, 16 CFR 429.0 and 429.1; California Civil Code 1689.5 and 1689.6; CPUC California Solar Consumer Protection Guide (all read December 2026)."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Segmented<SignDay>
            label="Signing day"
            value={sign}
            onChange={setSign}
            options={[
              { value: '8', label: 'Signed Mon 8' },
              { value: '11', label: 'Signed Thu 11' },
              { value: '13', label: 'Signed Sat 13' },
            ]}
          />
          <Segmented<Rule>
            label="Rule"
            value={rule}
            onChange={setRule}
            options={[
              { value: 'ftc', label: 'FTC: 3 days' },
              { value: 'senior', label: 'California, 65+: 5 days' },
            ]}
          />
        </div>

        <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
          {WEEKDAYS.map((w) => (
            <p key={w} className="tl-mono text-center text-[9.5px] font-bold text-ink-2 sm:text-[10.5px]">
              {w.slice(0, 3)}
            </p>
          ))}
          {DAYS.map((d) => {
            const idx = counted.indexOf(d)
            const shown = idx >= 0 && step >= idx + 1
            const isSign = d === Number(sign)
            const off = !isBusinessDay(d)
            const isDeadline = d === deadline && done
            return (
              <div
                key={d}
                className={`relative flex h-14 flex-col border-2 border-ink p-1 transition-[background-color,box-shadow] duration-300 sm:h-16 ${
                  isSign ? 'bg-butter' : off ? 'bg-paper' : shown ? 'bg-mint' : 'bg-sheet'
                } ${isDeadline ? 'shadow-[4px_4px_0_var(--color-ink)]' : ''}`}
              >
                <p className={`font-mono text-[10px] font-semibold leading-none ${off ? 'text-ink-2/60' : 'text-ink-2'}`}>{d}</p>
                {isSign && (
                  <p className="tl-mono mt-auto text-center text-[8px] font-bold text-ink sm:text-[10px]">
                    Sign<span className="hidden sm:inline">ed</span>
                  </p>
                )}
                {d === HOLIDAY && (
                  <p className="tl-mono mt-auto text-center text-[8px] font-bold text-ink-2 sm:text-[9.5px]">
                    Hol<span className="hidden sm:inline">iday</span>
                  </p>
                )}
                {shown && (
                  <p className="blog-fade-up absolute inset-0 flex items-center justify-center pt-2 font-mono text-[18px] font-bold text-ink sm:text-[22px]">
                    {idx + 1}
                  </p>
                )}
              </div>
            )
          })}
        </div>

        <div className="mt-4 grid items-center gap-3 sm:grid-cols-[auto_1fr]">
          <span className="tl-stamp justify-self-start text-stamp-red" style={stampStyle(done, 0.1, '-5deg')}>
            Midnight, {WEEKDAYS[dow(deadline)].slice(0, 3)} Feb {deadline}
          </span>
          <p className="tl-line text-[14.5px] font-semibold leading-snug text-ink" style={printStyle(done, 0.4)}>
            “You can cancel this for any reason until midnight on {WEEKDAYS[dow(deadline)]}, February {deadline}. Here are two
            copies of the cancellation notice. Keep both.”
          </p>
        </div>
      </div>
    </Figure>
  )
}
