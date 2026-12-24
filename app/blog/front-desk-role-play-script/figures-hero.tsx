'use client'

import { useInView } from '@/components/blog/figures'
import { type Group, SCENARIOS } from './data'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: one script card played twice, scored against its pass marks
// ------------------------------------------------------------------------------
export const GROUP_FILL: Record<Group, string> = {
  arrival: 'bg-sky',
  money: 'bg-butter',
  privacy: 'bg-peach',
  stay: 'bg-mint',
}

const PASS = ['Names the fee and what it covers', 'Shows where it was in the total', 'Escalates if it was left out']
const STEP_MS = 750
const LAST = 9

export function ScriptCardHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const step = useStepper(inView, LAST, STEP_MS, 'hero')
  const at = (n: number) => step >= n

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ Front desk role play: one script, two tries, three pass marks ]</p>

      <div className="mt-4 grid gap-3 sm:grid-cols-[1.25fr_1fr]">
        <div className="space-y-2.5">
          <div className="border-2 border-ink bg-peach px-3 py-2.5">
            <p className="tl-mono text-[10px] font-bold text-ink-2">Guest, at checkout</p>
            <p className="text-[14.5px] font-semibold leading-snug text-ink" style={printStyle(at(1), 0)}>
              “What is this $35 a night fee? Nobody told me about that.”
            </p>
          </div>
          <div className="border-2 border-ink bg-paper px-3 py-2.5">
            <p className="tl-mono text-[10px] font-bold text-ink-2">Desk, first try</p>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="relative inline-block text-[14px] leading-snug text-ink" style={printStyle(at(2), 0)}>
                “It’s a resort fee. Everyone pays it.”
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-1/2 h-[3px] origin-left bg-stamp-red transition-transform duration-500"
                  style={{ transform: at(3) ? 'scaleX(1)' : 'scaleX(0)' }}
                />
              </p>
              <span className="tl-stamp text-stamp-red" style={stampStyle(at(3), 0.2, '6deg')}>
                Miss
              </span>
            </div>
          </div>
          <div className="border-2 border-ink bg-sheet px-3 py-2.5">
            <p className="tl-mono text-[10px] font-bold text-ink-2">Desk, second try</p>
            <p className="text-[14px] leading-snug text-ink" style={printStyle(at(4), 0)}>
              “It’s our $35 nightly destination fee. It covers parking, Wi-Fi and the gym, and it was in your total. Let me show you
              where.”
            </p>
          </div>
        </div>

        <div className="flex flex-col border-2 border-ink bg-paper p-3">
          <p className="tl-mono mb-2 text-[10.5px] font-bold text-ink">Observer’s pass marks</p>
          <ul className="space-y-2">
            {PASS.map((p, i) => (
              <li key={p} className="flex items-start gap-2 text-[13px] leading-snug text-ink">
                <span
                  className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border-2 border-ink font-mono text-[11px] font-bold leading-none transition-colors duration-300 ${
                    at(5 + i) ? 'bg-mint' : 'bg-sheet'
                  }`}
                >
                  {at(5 + i) ? '✓' : ''}
                </span>
                {p}
              </li>
            ))}
          </ul>
          <span className="tl-stamp mt-auto self-end text-stamp-green" style={stampStyle(at(8), 0.1, '-5deg')}>
            Pass
          </span>
        </div>
      </div>

      <div className="mt-5 border-t-2 border-dashed border-ink/40 pt-3">
        <p className="tl-mono mb-2 text-[10.5px] font-bold text-ink">The other eleven scripts in this guide</p>
        <div className="grid grid-cols-6 gap-1 sm:grid-cols-12 sm:gap-1.5">
          {SCENARIOS.map((s, i) => (
            <div
              key={s.id}
              title={s.title}
              className={`flex h-7 items-center justify-center border-2 border-ink font-mono text-[11px] font-bold text-ink transition-colors duration-300 ${
                at(LAST) || s.id === 'fee' ? GROUP_FILL[s.group] : 'bg-sheet'
              } ${s.id === 'fee' ? 'shadow-[3px_3px_0_var(--color-ink)]' : ''}`}
              style={{ transitionDelay: at(LAST) ? `${i * 70}ms` : '0ms' }}
            >
              {i + 1}
            </div>
          ))}
        </div>
        <div className="tl-mono mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-ink-2">
          <span><span className="mr-1 inline-block h-2.5 w-2.5 border border-ink bg-sky" />Arrival</span>
          <span><span className="mr-1 inline-block h-2.5 w-2.5 border border-ink bg-butter" />Money</span>
          <span><span className="mr-1 inline-block h-2.5 w-2.5 border border-ink bg-peach" />Privacy</span>
          <span><span className="mr-1 inline-block h-2.5 w-2.5 border border-ink bg-mint" />Stay</span>
        </div>
      </div>
      <p className="mt-3 text-[11px] leading-snug text-ink-2">
        Example script written for this post. The fee, its amount and what it covers are illustrations; use your property’s own.
      </p>
    </div>
  )
}
