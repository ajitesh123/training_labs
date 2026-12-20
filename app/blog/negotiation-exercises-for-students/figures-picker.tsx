'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, SliderField, useInView } from '@/components/blog/figures'
import { EXERCISES, LEVELS, type Level } from './exercises'
import { useReplay } from './fx'

// ------------------------------------------------------------------------------
// picker: which of the six exercises fit your students and your period
// ------------------------------------------------------------------------------
type LevelKey = '0' | '1' | '2' | '3'

export function ExercisePicker() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [level, setLevel] = useState<LevelKey>('1')
  const [minutes, setMinutes] = useState(45)
  const live = useReplay(inView, `${level}-${minutes}`)
  const lv = Number(level) as Level

  const why = (minLevel: Level, need: number) => {
    if (minLevel > lv) return `For ${LEVELS[minLevel].toLowerCase()} and up`
    if (need > minutes) return `Needs ${need} min`
    return null
  }
  const fits = EXERCISES.filter((e) => why(e.minLevel, e.minutes) === null).length

  return (
    <Figure
      title="Which exercises fit your students and your class period?"
      caption="Minutes include briefing, preparation, the negotiation, posting results and the debrief. Age bands are a starting point: a strong middle school class can run the job offer with simpler numbers."
    >
      <div ref={ref} className="grid gap-5 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          <Segmented<LevelKey>
            label="Students"
            value={level}
            onChange={setLevel}
            options={LEVELS.map((l, i) => ({ value: String(i) as LevelKey, label: l }))}
          />
          <SliderField label="Class time" value={minutes} min={15} max={90} step={5} onChange={setMinutes} format={(n) => `${n} min`} />
          <p className="text-sm text-ink-2">
            <CountUp value={fits} start={inView} className="font-mono text-2xl font-bold text-ink" /> of {EXERCISES.length} exercises fit.
          </p>
        </div>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {EXERCISES.map((e, i) => {
            const reason = why(e.minLevel, e.minutes)
            return (
              <li
                key={e.n}
                className={`flex flex-col gap-1 border-2 border-ink p-2.5 transition-all duration-300 ${
                  reason ? 'bg-paper opacity-45' : 'bg-mint shadow-[3px_3px_0_var(--color-ink)]'
                } ${live ? 'translate-y-0' : 'translate-y-1'}`}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <p className="tl-mono text-[10px] font-semibold text-ink-2">
                  #{e.n} · {e.players} players · {e.minutes} min
                </p>
                <p className="text-[14px] font-semibold leading-snug text-ink">{e.name}</p>
                <p className="text-[12.5px] leading-snug text-ink-2">{reason ?? e.teaches}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </Figure>
  )
}
