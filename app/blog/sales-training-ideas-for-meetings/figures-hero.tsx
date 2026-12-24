'use client'

import { useInView } from '@/components/blog/figures'
import { RUN_SHEET } from './data'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: the 30-minute run sheet, then the drill block with nine reps rotating
// ------------------------------------------------------------------------------
const TOTAL = 30
const GROUPS = 3
const ROLES = ['Seller', 'Buyer', 'Observer'] as const
const STEP_MS = 650
const ROUNDS_FROM = RUN_SHEET.length + 1
const LAST = ROUNDS_FROM + 3

// Seat s in a three plays role (s - round) mod 3: everyone sells exactly once in three rounds.
const roleFor = (seat: number, round: number) => ROLES[(seat - round + 3) % 3]

export function MeetingRunHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const step = useStepper(inView, LAST, STEP_MS, 'hero')
  const round = Math.min(Math.max(step - ROUNDS_FROM, 0), 2)
  const roundsOn = step >= ROUNDS_FROM
  const done = step >= LAST
  const sold = (seat: number) => roundsOn && seat <= step - ROUNDS_FROM
  const soldCount = roundsOn ? GROUPS * Math.min(step - ROUNDS_FROM + 1, 3) : 0

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ A weekly sales meeting that trains: 30 minutes ]</p>

      <div className="relative mt-7">
        {RUN_SHEET.map((s) => (
          <span
            key={s.from}
            className={`tl-mono absolute -top-5 -translate-x-1/2 text-[10px] font-semibold text-ink-2 ${
              s.to - s.from < 5 && s.from > 0 ? 'hidden sm:block' : ''
            }`}
            style={{ left: `${(s.from / TOTAL) * 100}%` }}
          >
            {s.from}
          </span>
        ))}
        <span className="tl-mono absolute -top-5 right-0 text-[10px] font-semibold text-ink-2">30 min</span>
        <div className="flex h-10 border-2 border-ink bg-paper sm:h-12">
          {RUN_SHEET.map((s, i) => (
            <div
              key={s.label}
              className={`h-full origin-left border-ink transition-transform duration-500 ease-out motion-reduce:transition-none ${s.fill} ${
                i < RUN_SHEET.length - 1 ? 'border-r-2' : ''
              }`}
              style={{ width: `${((s.to - s.from) / TOTAL) * 100}%`, transform: step > i ? 'scaleX(1)' : 'scaleX(0)' }}
            >
              {s.to - s.from >= 5 && (
                <p className="tl-mono truncate px-1.5 pt-2.5 text-[10px] font-bold text-ink sm:pt-3.5 sm:text-[11px]">{s.label}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      <ol className="mt-4 grid gap-1.5 sm:grid-cols-2 sm:gap-x-6">
        {RUN_SHEET.map((s, i) => (
          <li
            key={s.label}
            className={`flex items-start gap-2 text-[13px] leading-snug text-ink transition-opacity duration-500 ${step > i ? 'opacity-100' : 'opacity-20'}`}
          >
            <span className={`mt-0.5 h-3.5 w-3.5 shrink-0 border-2 border-ink ${s.fill}`} />
            <span>
              <span className="tl-mono mr-1.5 text-[10.5px] font-bold">
                {s.from} to {s.to}
              </span>
              {s.what}
            </span>
          </li>
        ))}
      </ol>

      <div className="mt-5 border-t-2 border-dashed border-ink/40 pt-4">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <p className="tl-mono text-[11px] font-bold text-ink">Minutes 8 to 23, zoomed in: nine reps in threes</p>
          <p className="tl-mono text-[11px] font-semibold text-ink-2">
            {done ? 'All three rounds done' : roundsOn ? `Round ${round + 1} of 3` : 'Waiting for the drill'}
          </p>
        </div>
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          {Array.from({ length: GROUPS }, (_, g) => (
            <div key={g} className="border-2 border-ink bg-paper p-1.5 sm:p-2.5">
              <p className="tl-mono mb-1.5 text-center text-[9.5px] text-ink-2 sm:text-[10.5px]">Three {g + 1}</p>
              <div className="grid gap-1">
                {[0, 1, 2].map((seat) => {
                  const role = done ? 'Sold' : roundsOn ? roleFor(seat, round) : null
                  const selling = role === 'Seller'
                  return (
                    <div
                      key={seat}
                      className={`flex items-center justify-between gap-1 border-2 border-ink px-1 py-1 transition-colors duration-300 sm:px-2 ${
                        selling ? 'bg-sky' : sold(seat) ? 'bg-mint' : 'bg-sheet'
                      }`}
                    >
                      <span className="font-mono text-[10px] font-bold text-ink sm:text-[11.5px]">R{g * 3 + seat + 1}</span>
                      <span className="tl-mono truncate text-[8.5px] text-ink sm:text-[10px]">{role ?? '...'}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="max-w-md text-[13px] leading-snug text-ink">
            Sky is selling now, mint has sold. After three rounds every rep has said the line to a buyer once, and every rep has scored
            someone else against the pass mark.
          </p>
          <span className="tl-stamp text-stamp-green" style={stampStyle(done, 0.15, '-4deg')}>
            {soldCount} of 9 reps sold
          </span>
        </div>
      </div>
      <p className="mt-3 text-[11px] leading-snug text-ink-2">
        Example run sheet written for this post. Change the minutes to fit your meeting; keep at least half the time for practice.
      </p>
    </div>
  )
}
