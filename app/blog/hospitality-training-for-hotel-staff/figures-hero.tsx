'use client'

import type { ReactNode } from 'react'
import { CountUp, useInView } from '@/components/blog/figures'
import { rates } from './content'
import { printStyle, stampStyle } from './fx'

// ------------------------------------------------------------------------------
// hero: one evening at the front desk, logged moment by moment
// ------------------------------------------------------------------------------
// Example guest lines written for this post; each moment is a role play below.
type Moment = { time: string; line: string; skill: string; hard?: boolean; fill: string }

const SHIFT: Moment[] = [
  { time: '3:05 PM', line: '“We landed early. Is our room ready?”', skill: 'Room not ready', fill: 'bg-sky' },
  { time: '4:40 PM', line: '“Is the king room the best you have?”', skill: 'Upgrade offer', fill: 'bg-butter' },
  { time: '6:15 PM', line: '“I never touched the minibar.”', skill: 'Billing dispute', fill: 'bg-peach' },
  { time: '8:30 PM', line: '“Can you beat the price online?”', skill: 'Rate shopper', fill: 'bg-mint' },
  { time: '10:10 PM', line: '“The room next door is so loud.”', skill: 'Noise complaint', fill: 'bg-sky' },
  { time: '10:55 PM', line: '“I have a confirmed booking.”', skill: 'Walk the guest', hard: true, fill: 'bg-peach' },
]

const STEP = 0.55

export function FrontDeskShiftHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-4 pb-6 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-8"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ Front desk log, one Friday evening ]</p>
        <p className="tl-mono text-[10.5px] text-ink-2">Six conversations, one shift</p>
      </div>

      <ol className="border-2 border-ink bg-paper">
        {SHIFT.map((m, i) => {
          const at = 0.25 + i * STEP
          return (
            <li
              key={m.time}
              className={`grid grid-cols-[74px_1fr] items-center gap-x-3 gap-y-1.5 border-b-2 border-ink px-3 py-2.5 last:border-b-0 sm:grid-cols-[76px_1fr_auto] ${
                m.hard ? 'bg-sheet' : ''
              }`}
            >
              <span
                className={`tl-mono whitespace-nowrap border-2 border-ink px-1 py-1 text-center text-[10px] font-semibold text-ink ${m.fill} ${
                  inView ? 'blog-fade-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${at}s` }}
              >
                {m.time}
              </span>
              <p className="text-[14.5px] leading-snug text-ink" style={printStyle(inView, at + 0.15)}>
                {m.line}
              </p>
              <span
                className={`tl-stamp col-start-2 justify-self-start px-1.5 py-1 text-[9.5px] sm:col-start-3 sm:justify-self-end ${
                  m.hard ? 'text-stamp-red' : 'text-stamp-green'
                }`}
                style={stampStyle(inView, at + 0.75, i % 2 ? '4deg' : '-4deg')}
              >
                {m.skill}
              </span>
            </li>
          )
        })}
      </ol>

      <div className="mt-6 grid gap-2.5 sm:grid-cols-3">
        <Stat label="Monthly quits rate, hotels and restaurants, 2025" note="BLS JOLTS">
          <CountUp value={rates.quitRate2025} start={inView} format={(n) => `${n.toFixed(1)}%`} />
        </Stat>
        <Stat label="Median hourly pay, hotel desk clerks" note="BLS OEWS, May 2025">
          <CountUp value={rates.deskClerkMedian} start={inView} format={(n) => `$${n.toFixed(2)}`} />
        </Stat>
        <Stat label="AHLEI front desk course and exam, online" note="AHLEI shop, Dec 2026">
          <CountUp value={61.5} start={inView} format={(n) => `$${n.toFixed(2)}`} />
        </Stat>
      </div>
    </div>
  )
}

function Stat({ label, note, children }: { label: string; note: string; children: ReactNode }) {
  return (
    <div className="border-2 border-ink bg-sheet px-3 py-2.5">
      <p className="font-mono text-[22px] font-bold leading-none text-ink">{children}</p>
      <p className="mt-1.5 text-[12.5px] leading-snug text-ink">{label}</p>
      <p className="tl-mono mt-0.5 text-[9.5px] text-ink-2">{note}</p>
    </div>
  )
}
