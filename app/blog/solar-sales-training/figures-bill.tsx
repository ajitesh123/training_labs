'use client'

import { useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { printStyle, useReplay, useStepper } from './fx'

// ------------------------------------------------------------------------------
// the bill reader: five lines on an electric bill and what to say about each
// ------------------------------------------------------------------------------
const MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']
const KWH = [820, 780, 700, 640, 760, 980, 1140, 1120, 930, 700, 690, 810]
const PEAK = Math.max(...KWH)

type Line = { label: string; amount?: string; tells: string; ask: string; miss: string }

// Example bill for a made-up home: July, 1,140 kWh.
const LINES: Line[] = [
  {
    label: '12-month usage',
    tells: 'The yearly total, 10,070 kWh here, is what you size a system from. July alone would point to 13,680.',
    ask: '“What was going on in July? And is anything about to change, like an electric car or someone moving out?”',
    miss: 'Sizing from the one bill on the table oversells this home by 36%.',
  },
  {
    label: 'Energy charge · 1,140 kWh at 15.2¢',
    amount: '$173.28',
    tells: 'The price per kWh is the number solar competes with. Everything you say about savings starts here.',
    ask: '“You’re paying about 15 cents for each unit. Do you have last July’s bill, so we can see what it was then?”',
    miss: 'Quoting a national average when the real rate is printed in front of you.',
  },
  {
    label: 'Delivery · 1,140 kWh at 3.1¢',
    amount: '$35.34',
    tells: 'Some utilities credit exported solar against delivery and some do not. Know your utility’s rule before the visit.',
    ask: '“When your panels make more than you use, here’s what your utility pays for the extra. Can I show you their page?”',
    miss: 'Treating every unit exported as if it were worth the full retail price.',
  },
  {
    label: 'Customer charge · fixed',
    amount: '$14.50',
    tells: 'This line stays after solar. It is the reason nobody can promise a zero bill.',
    ask: '“This $14.50 doesn’t go away. I’d rather you hear that from me than find it in month one.”',
    miss: 'Skipping it. The homeowner finds it on their first bill and stops trusting the rest.',
  },
  {
    label: 'Rate plan · time of use, peak 4 to 9 pm',
    tells: 'On a time-of-use plan, power costs most in the evening, after the panels slow down. That decides if a battery is worth discussing.',
    ask: '“Who’s home between four and nine, and what’s running?”',
    miss: 'Pitching a battery to everyone, or to no one, without reading this line.',
  },
]

export function BillReader() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [picked, setPicked] = useState<number | null>(null)
  const auto = useStepper(inView, LINES.length - 1, 2600, 'bill')
  const active = picked ?? auto
  const live = useReplay(inView, String(active))
  const line = LINES[active]

  return (
    <Figure
      title="One electric bill, five lines a solar rep must read: tap a line"
      caption="A made-up bill for a made-up home. Rates, charges and the usage pattern are examples; real utilities name and price these lines differently. The questions are ours, written to be adapted."
    >
      <div ref={ref} className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
        <div className="border-2 border-ink bg-paper">
          <div className="flex items-baseline justify-between border-b-2 border-ink bg-sheet px-3 py-2">
            <p className="tl-mono text-[10.5px] font-bold text-ink">Electric bill · July</p>
            <p className="tl-mono text-[10px] text-ink-2">1,140 kWh</p>
          </div>
          {LINES.map((l, i) => (
            <button
              key={l.label}
              type="button"
              onClick={() => setPicked(i)}
              aria-pressed={active === i}
              className={`block w-full cursor-pointer border-b border-ink/25 px-3 py-2.5 text-left transition-colors duration-300 ${
                active === i ? 'bg-butter' : 'hover:bg-sheet'
              }`}
            >
              <span className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2.5">
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center border-2 border-ink font-mono text-[11px] font-bold ${
                      active === i ? 'bg-ink text-sheet' : 'bg-sheet text-ink'
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="text-[13px] font-medium leading-tight text-ink">{l.label}</span>
                </span>
                {l.amount && <span className="font-mono text-[13px] font-semibold text-ink">{l.amount}</span>}
              </span>
              {i === 0 && <UsageBars on={inView} />}
            </button>
          ))}
          <div className="flex items-baseline justify-between border-t-2 border-ink bg-sheet px-3 py-2.5">
            <span className="tl-mono text-[10.5px] font-bold text-ink">Amount due</span>
            <span className="font-mono text-lg font-bold text-ink">$223.12</span>
          </div>
        </div>

        <div className="flex flex-col gap-3" aria-live="polite">
          <div className="border-2 border-ink bg-sheet p-3">
            <p className="tl-mono mb-1 text-[10px] font-semibold text-ink-2">Line {active + 1} tells you</p>
            <p className="text-sm leading-snug text-ink">{line.tells}</p>
          </div>
          <div className="border-2 border-ink bg-mint p-3 shadow-[5px_5px_0_var(--color-ink)]">
            <p className="tl-mono mb-1 text-[10px] font-semibold text-ink-2">Say this</p>
            <p
              className="text-[15px] font-semibold leading-snug text-ink motion-reduce:![clip-path:none]"
              style={printStyle(live, 0.05)}
            >
              {line.ask}
            </p>
          </div>
          <div className="mt-1 border-2 border-dashed border-ink bg-paper p-3">
            <p className="tl-mono mb-1 text-[10px] font-semibold text-stamp-red">The untrained miss</p>
            <p className="text-sm leading-snug text-ink-2">{line.miss}</p>
          </div>
        </div>
      </div>
    </Figure>
  )
}

function UsageBars({ on }: { on: boolean }) {
  return (
    <span className="mt-2.5 flex h-16 items-end gap-1 pl-[34px]" aria-hidden>
      {KWH.map((k, i) => (
        <span key={i} className="flex h-full flex-1 flex-col justify-end">
          <span
            className={`block w-full border-[1.5px] border-ink transition-[height] duration-700 ease-out motion-reduce:transition-none ${
              k === PEAK ? 'bg-peach' : 'bg-sky'
            }`}
            style={{ height: on ? `${(k / PEAK) * 74}%` : '0%', transitionDelay: `${i * 60}ms` }}
          />
          <span className="tl-mono mt-0.5 text-center text-[8.5px] leading-none text-ink-2">{MONTHS[i]}</span>
        </span>
      ))}
    </span>
  )
}
