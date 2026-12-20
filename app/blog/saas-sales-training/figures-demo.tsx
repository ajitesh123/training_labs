'use client'

import { useEffect, useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// demo map: a feature tour vs a demo that follows the discovery notes
// ------------------------------------------------------------------------------
type Mode = 'tour' | 'led'

const PAINS = [
  { id: 'a', text: 'Approvals take three days', fill: 'bg-butter' },
  { id: 'b', text: 'Finance rebuilds the report every Monday', fill: 'bg-peach' },
  { id: 'c', text: 'Nobody knows which renewals are at risk', fill: 'bg-sky' },
] as const

type Screen = { name: string; pain?: 'a' | 'b' | 'c'; min: number }

// Menu order, the way a feature tour runs.
const TOUR: Screen[] = [
  { name: 'Dashboard', min: 4 },
  { name: 'User settings', min: 3 },
  { name: 'Integrations', min: 4 },
  { name: 'Templates', min: 3 },
  { name: 'Approval flow', pain: 'a', min: 3 },
  { name: 'Mobile app', min: 3 },
  { name: 'Reports', pain: 'b', min: 3 },
  { name: 'Permissions', min: 3 },
  { name: 'Renewal alerts', pain: 'c', min: 2 },
]

const LED: Screen[] = [
  { name: 'Approval flow', pain: 'a', min: 5 },
  { name: 'Scheduled report', pain: 'b', min: 4 },
  { name: 'Renewal alerts', pain: 'c', min: 4 },
]

const fillFor = (pain?: string) => PAINS.find((p) => p.id === pain)?.fill ?? 'bg-sheet'

export function DemoMap() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [mode, setMode] = useState<Mode>('tour')
  const [touched, setTouched] = useState(false)
  const live = useReplay(inView, mode)
  // Plays the contrast once on its own, so a reader who only scrolls still sees the second view.
  useEffect(() => {
    if (!inView || touched) return
    const id = window.setTimeout(() => setMode('led'), 5200)
    return () => window.clearTimeout(id)
  }, [inView, touched])
  const choose = (m: Mode) => {
    setTouched(true)
    setMode(m)
  }
  const screens = mode === 'tour' ? TOUR : LED
  const minutes = screens.reduce((s, x) => s + x.min, 0)
  const matched = screens.filter((s) => s.pain).length
  const firstMatch = screens.findIndex((s) => s.pain) + 1
  const before = screens.slice(0, firstMatch - 1).reduce((sum, x) => sum + x.min, 0)

  return (
    <Figure
      title="Same product, same buyer: which screens answer what discovery found?"
      caption="Example demo for an invented workflow tool. Colored screens answer one of the three pains from discovery; white screens answer nothing the buyer said. Minutes are example timings."
    >
      <div ref={ref}>
        <Segmented<Mode>
          label="Demo style"
          value={mode}
          onChange={choose}
          options={[
            { value: 'tour', label: 'Feature tour' },
            { value: 'led', label: 'Follows discovery' },
          ]}
        />
        <div className="mt-4 grid gap-4 md:grid-cols-[1fr_1.4fr]">
          <div className="border-2 border-ink bg-paper p-3">
            <p className="tl-mono mb-2 text-[10.5px] font-semibold text-ink-2">Discovery notes</p>
            <ul className="space-y-2">
              {PAINS.map((p) => (
                <li key={p.id} className={`border-2 border-ink px-2.5 py-1.5 text-[13px] leading-snug text-ink ${p.fill}`}>
                  {p.text}
                </li>
              ))}
            </ul>
          </div>
          <div className="border-2 border-ink bg-paper p-3">
            <p className="tl-mono mb-2 text-[10.5px] font-semibold text-ink-2">Screens shown, in order</p>
            <ol className="grid grid-cols-3 gap-1.5">
              {screens.map((s, i) => (
                <li
                  key={`${mode}-${s.name}`}
                  className={`flex min-h-12 flex-col justify-between border-2 border-ink p-1.5 transition-all duration-300 ${fillFor(s.pain)} ${
                    live ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                  }`}
                  style={{ transitionDelay: `${i * 140}ms` }}
                >
                  <span className="text-[11.5px] font-semibold leading-tight text-ink">{s.name}</span>
                  <span className="tl-mono text-[9.5px] text-ink-2">
                    {i + 1} · {s.min} min
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          <div className="border-2 border-ink bg-sheet p-2">
            <p className="tl-mono text-[9.5px] font-semibold text-ink-2">Minutes</p>
            <CountUp value={minutes} start={live} className="font-mono text-2xl font-bold text-ink" />
          </div>
          <div className="border-2 border-ink bg-sheet p-2">
            <p className="tl-mono text-[9.5px] font-semibold text-ink-2">Screens that matter</p>
            <p className="font-mono text-2xl font-bold text-ink">
              {matched} / {screens.length}
            </p>
          </div>
          <div className="border-2 border-ink bg-sheet p-2">
            <p className="tl-mono text-[9.5px] font-semibold text-ink-2">First relevant screen</p>
            <p className="font-mono text-2xl font-bold text-ink">#{firstMatch}</p>
          </div>
        </div>
        <span
          className={`tl-stamp mt-4 ${mode === 'tour' ? 'text-stamp-red' : 'text-stamp-green'}`}
          style={stampStyle(live, 1.4, mode === 'tour' ? '3deg' : '-3deg')}
        >
          {mode === 'tour' ? `${before} min before the first pain` : 'Every screen earns its place'}
        </span>
      </div>
    </Figure>
  )
}
