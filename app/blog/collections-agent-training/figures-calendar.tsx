'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// the 7-in-7 call calendar (Regulation F §1006.14(b))
// ------------------------------------------------------------------------------
const DAYS = 14
const MAX_CALLS = 3

type Day = { calls: number; talk: boolean }
type Preset = 'steady' | 'burst' | 'talk'
type Mode = 'call' | 'talk'

const blank = (): Day[] => Array.from({ length: DAYS }, () => ({ calls: 0, talk: false }))

const PRESETS: Record<Preset, () => Day[]> = {
  steady: () => blank().map(() => ({ calls: 1, talk: false })),
  burst: () => blank().map((d, i) => ({ calls: i < 3 ? 3 : i === 4 ? 1 : 0, talk: false })),
  talk: () => blank().map((d, i) => ({ calls: [0, 1, 4, 9].includes(i) ? 1 : 0, talk: i === 1 })),
}

// A day is flagged if a call on it pushes any 7-day window past 7 calls, or it
// falls within 7 days of a conversation (the conversation day is day one).
function flags(days: Day[]) {
  return days.map((d, i) => {
    if (d.calls === 0) return null
    let windowCalls = 0
    for (let j = Math.max(0, i - 6); j <= i; j++) windowCalls += days[j].calls
    if (windowCalls > 7) return 'Over 7 in 7'
    for (let j = Math.max(0, i - 6); j < i; j++) if (days[j].talk) return 'After a talk'
    return null
  })
}

function busiestWeek(days: Day[]) {
  let best = 0
  for (let i = 0; i < DAYS; i++) {
    let sum = 0
    for (let j = Math.max(0, i - 6); j <= i; j++) sum += days[j].calls
    best = Math.max(best, sum)
  }
  return best
}

export function SevenInSevenCalendar() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [preset, setPreset] = useState<Preset>('burst')
  const [days, setDays] = useState<Day[]>(PRESETS.burst)
  const [mode, setMode] = useState<Mode>('call')
  const marks = flags(days)
  const bad = marks.filter(Boolean).length
  const live = useReplay(inView, JSON.stringify(days))

  const choose = (p: Preset) => {
    setPreset(p)
    setDays(PRESETS[p]())
  }
  const tap = (i: number) =>
    setDays((prev) =>
      prev.map((d, j) => {
        if (j !== i) return d
        if (mode === 'talk') return { calls: Math.max(d.calls, 1), talk: !d.talk }
        const calls = (d.calls + 1) % (MAX_CALLS + 1)
        return { calls, talk: calls === 0 ? false : d.talk }
      })
    )

  return (
    <Figure
      title="Place the calls: does this two-week schedule stay inside the 7-in-7 presumption?"
      caption="Each square is one day of calls to one person about one debt. Tap a day to add calls (up to three, then back to zero), or switch to marking the day a conversation happened. The model assumes the conversation was the day’s last call and leaves out calls excluded by prior consent."
      source="12 CFR 1006.14(b), Regulation F (eCFR, December 2026)."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Preset>
            label="Start from a schedule"
            value={preset}
            onChange={choose}
            options={[
              { value: 'steady', label: 'One a day' },
              { value: 'burst', label: 'Morning burst' },
              { value: 'talk', label: 'After a talk' },
            ]}
          />
          <Segmented<Mode>
            label="What a tap does"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'call', label: 'Tap adds a call' },
              { value: 'talk', label: 'Tap marks a talk' },
            ]}
          />
        </div>

        <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
          {days.map((d, i) => {
            const flag = marks[i]
            return (
              <button
                key={i}
                type="button"
                onClick={() => tap(i)}
                aria-label={`Day ${i + 1}: ${d.calls} calls${d.talk ? ', conversation' : ''}${flag ? `, ${flag}` : ''}`}
                className={`flex aspect-square cursor-pointer flex-col items-center justify-between border-2 border-ink p-1 transition-colors duration-300 motion-reduce:transition-none ${
                  flag ? 'bg-peach' : d.calls ? 'bg-sky' : 'bg-paper hover:bg-butter'
                }`}
              >
                <span className="tl-mono self-start text-[9px] text-ink-2">D{i + 1}</span>
                <span className="font-mono text-lg font-bold leading-none text-ink sm:text-2xl">{d.calls || ''}</span>
                <span className="tl-mono h-3 text-[8px] font-semibold text-ink sm:text-[9px]">{d.talk ? 'Talk' : flag ? '!' : ''}</span>
              </button>
            )
          })}
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
          <div className="grid grid-cols-2 gap-3">
            <div className="border-2 border-ink bg-paper p-3">
              <p className="tl-mono text-[10px] text-ink-2">Most calls in any 7 days</p>
              <CountUp value={busiestWeek(days)} start={inView} className="font-mono text-2xl font-bold text-ink" />
            </div>
            <div className="border-2 border-ink bg-paper p-3">
              <p className="tl-mono text-[10px] text-ink-2">Days over the line</p>
              <CountUp value={bad} start={inView} className="font-mono text-2xl font-bold text-ink" />
            </div>
          </div>
          <div className="flex justify-center px-2 py-3">
            <span
              className={`tl-stamp text-[12px] ${bad ? 'text-stamp-red' : 'text-stamp-green'}`}
              style={stampStyle(live, 0.3, bad ? '5deg' : '-6deg')}
            >
              {bad ? 'Presumed violation' : 'Presumed compliant'}
            </span>
          </div>
        </div>
      </div>
    </Figure>
  )
}
