'use client'

import { useEffect, useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// role play in a group against practicing alone: time first, then accuracy
// ------------------------------------------------------------------------------
type View = 'time' | 'simple' | 'hard'
type Result = { tab: string; unit: 'time' | 'pct'; max: number; group: number; solo: number; read: string }

const RESULTS: Record<View, Result> = {
  time: {
    tab: 'Time per call',
    unit: 'time',
    max: 240,
    group: 215,
    solo: 170,
    read: 'Real customers, one common type of call, first two weeks on the job. The second group was 45 seconds quicker and about as accurate: 83% of its calls had no mistakes, against 84%.',
  },
  simple: {
    tab: 'Easy call',
    unit: 'pct',
    max: 100,
    group: 76,
    solo: 79,
    read: 'A second test, with students. On an easy call with ten boxes to fill in, how they practiced hardly mattered.',
  },
  hard: {
    tab: 'Hard call',
    unit: 'pct',
    max: 100,
    group: 63,
    solo: 72,
    read: 'Other students, on a call with thirty boxes. Now there are nine points between the groups.',
  },
}
const PLAY: View[] = ['time', 'simple', 'hard']
const PLAY_MS = 3600
const clock = (s: number) => `${Math.floor(Math.round(s) / 60)}:${String(Math.round(s) % 60).padStart(2, '0')}`
const percent = (n: number) => `${Math.round(n)}%`

export function PracticeClock() {
  const { ref, inView } = useInView<HTMLDivElement>(0.35)
  const [view, setView] = useState<View>('time')
  const [touched, setTouched] = useState(false)
  const result = RESULTS[view]

  // Plays through the three results once, then waits for the reader.
  useEffect(() => {
    const next = PLAY[PLAY.indexOf(view) + 1]
    if (!inView || touched || !next) return
    const id = window.setTimeout(() => setView(next), PLAY_MS)
    return () => window.clearTimeout(id)
  }, [inView, touched, view])

  const choose = (v: View) => {
    setTouched(true)
    setView(v)
  }

  return (
    <Figure
      title="Same lessons, same calls. Only the practice was different"
      caption="Time: 71 new agents at a package delivery company. Accuracy: 126 students, scored on the share of correct responses."
      source="Murthy, Challagalla, Vincent and Shervani, Management Science, 2008."
    >
      <div ref={ref}>
        <Segmented<View> label="Result" value={view} onChange={choose} options={PLAY.map((v) => ({ value: v, label: RESULTS[v].tab }))} />
        <div className="mt-4 space-y-4">
          <Lane key={`${view}-g`} label="Took turns role-playing in a group" value={result.group} result={result} on={inView} fill="bg-peach" />
          <Lane key={`${view}-s`} label="Practiced every call alone, on a simulator" value={result.solo} result={result} on={inView} fill="bg-mint" />
        </div>
        <p key={view} className="blog-fade-up mt-4 min-h-[108px] text-[15.5px] leading-snug text-ink sm:min-h-[44px]">
          {result.read}
        </p>
      </div>
    </Figure>
  )
}

type LaneProps = { label: string; value: number; result: Result; on: boolean; fill: string }

/** A bar that fills at the pace of the thing it measures: a longer call takes longer to finish. */
function Lane({ label, value, result, on, fill }: LaneProps) {
  const [go, setGo] = useState(false)
  useEffect(() => {
    if (!on) return
    const id = requestAnimationFrame(() => setGo(true))
    return () => cancelAnimationFrame(id)
  }, [on])
  const ms = result.unit === 'time' ? value * 9 : 900
  return (
    <div>
      <p className="text-[15.5px] font-semibold leading-tight text-ink">{label}</p>
      <div className="mt-1.5 flex items-center gap-3">
        <div className="h-10 flex-1 border-2 border-ink bg-paper">
          <div
            className={`h-full border-r-[3px] border-ink transition-[width] ease-out motion-reduce:transition-none ${fill}`}
            style={{ width: go ? `${(value / result.max) * 100}%` : '0%', transitionDuration: `${ms}ms` }}
          />
        </div>
        <CountUp value={value} start={go} durationMs={ms} format={result.unit === 'time' ? clock : percent} className="w-[66px] shrink-0 text-right font-mono text-[24px] font-bold leading-none text-ink" />
      </div>
    </div>
  )
}
