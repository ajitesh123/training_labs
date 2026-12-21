'use client'

import { useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { printStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// practice calendar: four seasons of Medicare calls, and the round to rehearse in each
// ------------------------------------------------------------------------------
type Season = 'oep' | 't65' | 'certify' | 'aep'

const MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'] as const

// `from` and `to` are months into the year, so December 7 is 11.23.
const SEASONS: Record<Season, { name: string; when: string; from: number; to: number; fill: string; caller: string; practice: string; pass: string }> = {
  oep: {
    name: 'Open enrollment',
    when: 'Jan 1 to Mar 31',
    from: 0,
    to: 3,
    fill: 'bg-peach',
    caller: '“I picked a plan in November, and my cardiologist isn’t in it.”',
    practice:
      'Let the caller raise the change. Confirm they are in a Medicare Advantage plan now, because this window does not let someone move in from Original Medicare.',
    pass: 'No pitch to switch before the caller asks. Agents may not knowingly target this window or send unsolicited marketing for it.',
  },
  t65: {
    name: 'Turning 65',
    when: 'All year',
    from: 0,
    to: 12,
    fill: 'bg-sky',
    caller: '“I turn 65 in May. What do I actually have to do?”',
    practice: 'Explain Original Medicare with a supplement and a drug plan, then Medicare Advantage, in plain words and without naming a plan.',
    pass: 'The caller can say the difference back to you. Aim for two minutes.',
  },
  certify: {
    name: 'Certify',
    when: 'From late June',
    from: 5.7,
    to: 9,
    fill: 'bg-butter',
    caller: '“Hold on. How many companies did you say you work with?”',
    practice: 'Pass the exam, then rehearse the new plan year’s wording with your own numbers in it until it sounds like you.',
    pass: 'Five rounds in a row with the scope and the disclaimer done before any benefit.',
  },
  aep: {
    name: 'Annual enrollment',
    when: 'Oct 15 to Dec 7',
    from: 9.45,
    to: 11.23,
    fill: 'bg-mint',
    caller: '“You’re the ninth call today. Just give me the short version.”',
    practice: 'Run the full call with a caller in a hurry. Marketing for the next plan year opens October 1, two weeks before enrollment does.',
    pass: 'Nothing on the must-pass list is skipped, even when the caller pushes.',
  },
}

const ORDER = Object.keys(SEASONS) as Season[]

export function PracticeCalendar() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [season, setSeason] = useState<Season>('oep')
  const live = useReplay(inView, season)
  const s = SEASONS[season]
  const pct = (m: number) => `${(m / 12) * 100}%`

  return (
    <Figure
      title="What to practice, and when: pick a season"
      caption="Enrollment dates are the federal ones. AHIP and NABIP opened their 2027 courses on June 22, 2026; the opening date can move each year. Callers and pass marks are examples."
      source="CMS, 2027 Agent and Broker Training and Testing Guidelines (May 2026); PSM Brokerage and Ritter Insurance Marketing for course opening dates."
    >
      <div ref={ref}>
        <div className="grid grid-cols-[6.6rem_1fr] gap-x-2 sm:grid-cols-[9.5rem_1fr]">
          <span />
          <div className="grid grid-cols-12">
            {MONTHS.map((m, i) => (
              <span key={i} className="tl-mono text-center text-[10px] font-semibold text-ink-2">
                {m}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-1 space-y-1.5">
          {ORDER.map((k, i) => {
            const x = SEASONS[k]
            const active = k === season
            return (
              <button
                key={k}
                type="button"
                aria-pressed={active}
                onClick={() => setSeason(k)}
                className="grid w-full cursor-pointer grid-cols-[6.6rem_1fr] items-center gap-x-2 text-left sm:grid-cols-[9.5rem_1fr]"
              >
                <span className={`text-[12px] leading-tight text-ink sm:text-[13.5px] ${active ? 'font-bold underline underline-offset-4' : ''}`}>
                  {x.name}
                </span>
                <span className={`relative block h-8 border-2 border-ink ${active ? 'bg-sheet' : 'bg-paper'}`}>
                  <span
                    className={`absolute inset-y-0 origin-left border-x-2 border-ink transition-transform duration-700 ease-out motion-reduce:transition-none ${x.fill} ${
                      active ? '' : 'opacity-60'
                    }`}
                    style={{
                      left: pct(x.from),
                      width: pct(x.to - x.from),
                      transform: inView ? 'scaleX(1)' : 'scaleX(0)',
                      transitionDelay: `${i * 180}ms`,
                    }}
                  />
                </span>
              </button>
            )
          })}
        </div>
        <div className={`mt-5 border-2 border-ink p-4 shadow-[5px_5px_0_var(--color-ink)] ${s.fill}`}>
          <p className="tl-mono text-[11px] font-bold text-ink">
            {s.name} · {s.when}
          </p>
          <p className="mt-2 min-h-[2.8rem] text-[16px] font-medium leading-snug text-ink sm:min-h-0" style={printStyle(live, 0.1)}>
            {s.caller}
          </p>
          <div className="mt-3 grid gap-3 border-t-2 border-ink pt-3 sm:grid-cols-2">
            <div>
              <p className="tl-mono text-[10px] font-bold text-ink">Practice</p>
              <p className="mt-1 text-[13.5px] leading-snug text-ink">{s.practice}</p>
            </div>
            <div>
              <p className="tl-mono text-[10px] font-bold text-ink">Pass mark</p>
              <p className="mt-1 text-[13.5px] leading-snug text-ink">{s.pass}</p>
            </div>
          </div>
        </div>
      </div>
    </Figure>
  )
}
