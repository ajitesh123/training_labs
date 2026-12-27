'use client'

import { useState } from 'react'
import { CountUp, Figure, SliderField, StackedBar, useInView } from '@/components/blog/figures'
import { stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// comparison team: how much of the before-and-after gain the pilot can claim
// ------------------------------------------------------------------------------
type Scores = { pilotStart: number; pilotEnd: number; compStart: number; compEnd: number }

// Example average rubric scores out of 100; the hero uses the same pair of changes.
const DEFAULTS: Scores = { pilotStart: 58, pilotEnd: 72, compStart: 57, compEnd: 65 }
const SCALE_MAX = 40
const signed = (n: number) => `${n > 0 ? '+' : n < 0 ? '−' : ''}${Math.abs(Math.round(n))}`
const pts = (n: number) => `${Math.round(n)} pts`

type TeamBarProps = { label: string; start: number; end: number; fill: string; on: boolean }

/** A 0 to 100 track with the start-to-end change drawn as a filled span. */
function TeamBar({ label, start, end, fill, on }: TeamBarProps) {
  const lo = Math.min(start, end)
  const hi = Math.max(start, end)
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between gap-2 text-sm">
        <span className="font-semibold text-ink">{label}</span>
        <span className="font-mono text-[12.5px] text-ink-2">
          {start} → {end}
        </span>
      </div>
      <div className="relative h-6 border-2 border-ink bg-paper">
        <div
          className={`absolute top-0 h-full border-x-2 border-ink transition-all duration-700 ease-out motion-reduce:transition-none ${fill}`}
          style={{ left: `${lo}%`, width: on ? `${hi - lo}%` : '0%' }}
        />
      </div>
    </div>
  )
}

export function ComparisonTeamLift() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [s, setS] = useState<Scores>(DEFAULTS)
  const set = (key: keyof Scores) => (v: number) => setS((prev) => ({ ...prev, [key]: v }))
  const pilotChange = s.pilotEnd - s.pilotStart
  const compChange = s.compEnd - s.compStart
  const credit = pilotChange - compChange
  // the stamp only applies when the comparison team also improved
  const overstates = compChange > 0
  const live = useReplay(inView, overstates ? 'over' : 'fair')

  const segments = [
    { label: 'Change the comparison team also saw', value: Math.max(0, Math.min(compChange, pilotChange)), colorClass: 'bg-butter' },
    { label: 'Extra change in the pilot team', value: Math.max(0, credit), colorClass: 'bg-mint' },
  ]

  return (
    <Figure
      title="Before and after vs a comparison team: how much of the gain the pilot can claim"
      caption="Example average scores out of 100 on the same scenario and rubric, scored blind on day 0 and day 30. Move the sliders to your own numbers. With teams this small, treat the extra change as a promising sign, not proof."
      source="Method: a simple difference in differences, the comparison the Australian Treasury’s guide asks for when it says to compare pilot results with usual practice."
    >
      <div ref={ref} className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
        <div className="space-y-4">
          <p className="tl-mono text-[10.5px] font-bold text-ink">Pilot team (had the tool)</p>
          <SliderField label="Day 0 average" value={s.pilotStart} min={30} max={90} step={1} onChange={set('pilotStart')} format={pts} />
          <SliderField label="Day 30 average" value={s.pilotEnd} min={30} max={95} step={1} onChange={set('pilotEnd')} format={pts} />
          <p className="tl-mono pt-2 text-[10.5px] font-bold text-ink">Comparison team (usual practice)</p>
          <SliderField label="Day 0 average" value={s.compStart} min={30} max={90} step={1} onChange={set('compStart')} format={pts} />
          <SliderField label="Day 30 average" value={s.compEnd} min={30} max={95} step={1} onChange={set('compEnd')} format={pts} />
        </div>

        <div className="space-y-4 border-2 border-ink bg-paper p-4">
          <TeamBar label="Pilot team" start={s.pilotStart} end={s.pilotEnd} fill="bg-mint" on={inView} />
          <TeamBar label="Comparison team" start={s.compStart} end={s.compEnd} fill="bg-butter" on={inView} />

          <div className="grid grid-cols-2 gap-3 border-t-2 border-ink pt-4">
            <div className="relative border-2 border-ink bg-sheet p-3">
              <p className="tl-mono text-[10px] font-semibold text-ink-2">Before and after says</p>
              <CountUp value={pilotChange} start={inView} format={signed} className="font-mono text-3xl font-bold text-ink" />
              <span className="tl-stamp absolute -right-1 -top-3 text-[0.58rem] text-stamp-red" style={stampStyle(live && overstates, 0.9, '6deg')}>
                Overstates
              </span>
            </div>
            <div className="relative border-2 border-ink bg-mint p-3 shadow-[4px_4px_0_var(--color-ink)]">
              <p className="tl-mono text-[10px] font-semibold text-ink-2">Credit to the pilot</p>
              <CountUp value={credit} start={inView} format={signed} className="font-mono text-3xl font-bold text-ink" />
            </div>
          </div>

          <StackedBar segments={segments} start={inView} format={signed} scaleMax={SCALE_MAX} legendCols={1} />
          {credit <= 0 && (
            <p className="border-2 border-dashed border-ink bg-sheet p-2 text-[12.5px] text-ink">
              The comparison team improved as much or more. On these numbers the pilot shows no extra change in skill.
            </p>
          )}
        </div>
      </div>
    </Figure>
  )
}
