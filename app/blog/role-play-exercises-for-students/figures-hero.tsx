'use client'

import { useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: two role cards, a five-line exchange, and an observer ticking the pass mark
// ------------------------------------------------------------------------------
const CARDS = [
  {
    seat: 'Card A · Student',
    fill: 'bg-butter',
    text: 'You were sick for three days. The essay is due tomorrow. Ask for two more days.',
    secret: 'You have an outline ready.',
  },
  {
    seat: 'Card B · Teacher',
    fill: 'bg-sky',
    text: 'You give extensions only when a student brings a plan.',
    secret: 'This student has been late twice before.',
  },
] as const

// Each line appears at `at`; `ticks` are the pass-mark rows it satisfies.
const LINES = [
  { who: 'A', at: 3, text: 'I was out sick Monday to Wednesday, so the essay isn’t finished.', ticks: [0] },
  { who: 'B', at: 4, text: 'You’ve been late before. What’s different this time?', ticks: [] },
  { who: 'A', at: 5, text: 'Could I hand it in Thursday? I can send the outline and first page tonight.', ticks: [1, 2] },
  { who: 'B', at: 6, text: 'Outline tonight, full essay Wednesday.', ticks: [] },
  { who: 'A', at: 7, text: 'Wednesday works. I’ll send the outline by eight.', ticks: [3] },
] as const

const PASS = ['States the facts briefly', 'Asks for a specific date', 'Offers a plan', 'Accepts a counter-offer'] as const
const STAMP_AT = 8

const tickedAt = (row: number) => LINES.find((l) => (l.ticks as readonly number[]).includes(row))?.at ?? 99

export function RoleCardHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const step = useStepper(inView, STAMP_AT, 800, 'hero')
  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ One exercise, three seats ]</p>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-4">
        {CARDS.map((c, i) => (
          <div
            key={c.seat}
            className={`border-2 border-ink p-2.5 transition-all duration-500 ease-out motion-reduce:transition-none sm:p-3.5 ${c.fill} ${
              step > i ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
            }`}
          >
            <p className="tl-mono text-[9.5px] font-semibold text-ink sm:text-[10.5px]">{c.seat}</p>
            <p className="mt-1.5 text-[12px] leading-snug text-ink sm:text-[13.5px]">{c.text}</p>
            <p className="mt-2 border-t-2 border-dashed border-ink/40 pt-1.5 text-[11.5px] leading-snug text-ink sm:text-[12.5px]">
              <span className="tl-mono mr-1 text-[9.5px] font-semibold">Only you know:</span>
              <span className={step > i + 1 ? 'bg-sheet px-0.5' : ''}>{c.secret}</span>
            </p>
          </div>
        ))}
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-[1.6fr_1fr]">
        <div className="border-2 border-ink bg-paper p-3">
          <p className="tl-mono mb-2 text-[10px] font-semibold text-ink-2">Speaker and partner, round one</p>
          <ol className="space-y-1.5">
            {LINES.map((l) => (
              <li key={l.text} className="flex gap-2 text-[12.5px] leading-snug text-ink sm:text-[13.5px]" style={printStyle(step >= l.at, 0)}>
                <span
                  className={`tl-mono flex h-5 w-5 shrink-0 items-center justify-center border-2 border-ink text-[9.5px] font-bold ${
                    l.who === 'A' ? 'bg-butter' : 'bg-sky'
                  }`}
                >
                  {l.who}
                </span>
                <span>{l.text}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="relative border-2 border-ink bg-sheet p-3">
          <p className="tl-mono mb-2 text-[10px] font-semibold text-ink-2">Observer’s pass mark</p>
          <ul className="space-y-1.5">
            {PASS.map((p, i) => {
              const done = step >= tickedAt(i)
              return (
                <li key={p} className="flex items-center gap-2 text-[12.5px] text-ink">
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center border-2 border-ink font-mono text-[10px] font-bold transition-colors duration-300 ${
                      done ? 'bg-mint' : 'bg-sheet'
                    }`}
                  >
                    {done ? '✓' : ''}
                  </span>
                  {p}
                </li>
              )
            })}
          </ul>
          <span className="tl-stamp mt-3 text-stamp-green" style={stampStyle(step >= STAMP_AT, 0, '-4deg')}>
            Pass · 4 of 4
          </span>
        </div>
      </div>
      <p className="mt-3 text-[11px] leading-snug text-ink-2">
        Illustration of exercise 5 below. Each card holds something the other student does not know, which is what gives the
        conversation somewhere to go. The third student only listens and ticks.
      </p>
    </div>
  )
}
