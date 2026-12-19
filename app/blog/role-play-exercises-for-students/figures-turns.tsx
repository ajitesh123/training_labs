'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, SliderField, useInView } from '@/components/blog/figures'
import { ROUND } from './content'
import { stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// turns per student: fishbowl vs pairs vs trios in one class period
// ------------------------------------------------------------------------------
type Format = 'fishbowl' | 'pairs' | 'trios'

const SPEAKERS_PER_ROUND: Record<Format, (size: number) => number> = {
  fishbowl: () => 1,
  pairs: (size) => size / 2,
  trios: (size) => size / 3,
}

const NOTE: Record<Format, string> = {
  fishbowl: 'Two students perform at the front while everyone else watches.',
  pairs: 'Everyone works in pairs at once and swaps cards after each round.',
  trios: 'Everyone works in threes at once; the third student observes and gives one point.',
}

function turns(size: number, period: number, format: Format) {
  const rounds = Math.max(Math.floor((period - ROUND.overhead) / (ROUND.play + ROUND.debrief)), 0)
  const slots = rounds * SPEAKERS_PER_ROUND[format](size)
  return { rounds, perStudent: slots / size, spoke: Math.min(size, Math.round(slots)) }
}

const one = (n: number) => n.toFixed(1)
const int = (n: number) => `${Math.round(n)}`

export function TurnsCalculator() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [size, setSize] = useState(30)
  const [period, setPeriod] = useState(50)
  const [format, setFormat] = useState<Format>('fishbowl')
  const live = useReplay(inView, format)
  const r = turns(size, period, format)
  const most = r.spoke < size / 2

  return (
    <Figure
      title="How many times does each student actually speak in one period?"
      caption={`Example inputs. Each round is ${ROUND.play} minutes of play and ${ROUND.debrief} of debrief, and ${ROUND.overhead} minutes go to briefing and wrap-up. A speaking turn means playing card A, the student practicing the skill.`}
    >
      <div ref={ref} className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-4">
          <Segmented<Format>
            label="Format"
            value={format}
            onChange={setFormat}
            options={[
              { value: 'fishbowl', label: 'Fishbowl' },
              { value: 'pairs', label: 'Pairs' },
              { value: 'trios', label: 'Trios' },
            ]}
          />
          <p className="text-sm text-ink-2">{NOTE[format]}</p>
          <SliderField label="Students in the class" value={size} min={10} max={40} step={1} onChange={setSize} format={int} />
          <SliderField label="Class period" value={period} min={30} max={90} step={5} onChange={setPeriod} format={(n) => `${n} min`} />
          <p className="tl-mono text-[11px] text-ink-2">Rounds that fit: {r.rounds}</p>
        </div>
        <div className="border-2 border-ink bg-paper p-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="tl-mono text-[10.5px] font-semibold text-ink-2">Speaking turns per student</p>
              <CountUp value={r.perStudent} start={inView} format={one} className="block font-mono text-4xl font-bold text-ink" />
            </div>
            <p className="text-right text-sm text-ink-2">
              <CountUp value={r.spoke} start={inView} format={int} className="font-mono text-lg font-bold text-ink" /> of {size}
              <br />
              students spoke at all
            </p>
          </div>
          <div className="mt-4 grid grid-cols-10 gap-1">
            {Array.from({ length: size }, (_, i) => (
              <span
                key={i}
                className={`aspect-square border-2 border-ink transition-colors duration-300 ${live && i < r.spoke ? 'bg-mint' : 'bg-sheet'}`}
                style={{ transitionDelay: `${i * 18}ms` }}
              />
            ))}
          </div>
          <span
            className={`tl-stamp mt-4 ${most ? 'text-stamp-red' : 'text-stamp-green'}`}
            style={stampStyle(live, 0.8, most ? '3deg' : '-3deg')}
          >
            {most ? 'Most of the class watched' : 'Everyone spoke'}
          </span>
        </div>
      </div>
    </Figure>
  )
}
