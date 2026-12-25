'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { useStepper } from './fx'

// ------------------------------------------------------------------------------
// evidence: what one short session changed in simulated calls
// ------------------------------------------------------------------------------
type Bar = { label: string; value: number; highlight?: boolean }
type Panel = { title: string; max: number; fmt: (n: number) => string; bars: Bar[] }

const PANELS: Panel[] = [
  {
    title: 'Information given in a simulated phone referral (items)',
    max: 20,
    fmt: (n) => n.toFixed(1),
    bars: [
      { label: 'No training', value: 10.2 },
      { label: 'After a 40-minute ISBAR session', value: 17.4, highlight: true },
    ],
  },
  {
    title: 'Practice handovers with everything correct',
    max: 50,
    fmt: (n) => `${Math.round(n)}%`,
    bars: [
      { label: 'Practiced on paper', value: 22 },
      { label: 'Practiced in desktop VR', value: 36, highlight: true },
    ],
  },
]

export function EvidencePanels() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <Figure
      title="Two trials: short, structured practice changed what people said"
      caption="Left: 17 teams of final-year medical students, randomized; one student per team made the call. Right: 175 students randomized to practice ISBAR preoperative handovers in desktop virtual reality or on paper; the VR group also repeated the simulation more. Both were simulated, not bedside, measures."
      source="Marshall, Harrison and Flanagan, BMJ Quality & Safety (2009); BMC Medical Education (December 2023). Both read December 25, 2026."
    >
      <div ref={ref} className="grid gap-5 sm:grid-cols-2">
        {PANELS.map((p) => (
          <div key={p.title} className="border-2 border-ink bg-paper p-3">
            <p className="tl-mono mb-3 text-[10px] font-bold text-ink-2">{p.title}</p>
            <div className="space-y-3">
              {p.bars.map((b, i) => (
                <div key={b.label}>
                  <div className="mb-1 flex items-baseline justify-between gap-2 text-[13px]">
                    <span className={b.highlight ? 'font-semibold text-ink' : 'text-ink-2'}>{b.label}</span>
                    <CountUp value={b.value} start={inView} format={p.fmt} className="font-mono font-bold text-ink" />
                  </div>
                  <div className="h-4 border-2 border-ink bg-sheet">
                    <div
                      className={`h-full border-r-2 border-ink transition-[width] duration-1000 ease-out motion-reduce:transition-none ${b.highlight ? 'bg-butter' : 'bg-sky'}`}
                      style={{ width: inView ? `${(b.value / p.max) * 100}%` : '0%', transitionDelay: `${i * 250}ms` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// session rotation: everyone plays the nurse once
// ------------------------------------------------------------------------------
type Size = '3' | '4'

const ROLES = [
  { name: 'Nurse', fill: 'bg-butter' },
  { name: 'Physician', fill: 'bg-sky' },
  { name: 'Observer', fill: 'bg-mint' },
  { name: 'Timer', fill: 'bg-peach' },
]
const PEOPLE = ['A', 'B', 'C', 'D']
const PARTS = [
  { label: 'Read', min: 1, fill: 'bg-sky-soft' },
  { label: 'Call', min: 3, fill: 'bg-butter' },
  { label: 'Debrief', min: 2, fill: 'bg-mint' },
]

export function SessionRotation() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [size, setSize] = useState<Size>('3')
  const n = Number(size)
  const step = useStepper(inView, n, 900, size)

  return (
    <Figure
      title="A 20-minute SBAR role play: one round each, everyone plays the nurse once"
      caption="Session format written for this post: a 2-minute briefing, then 6 minutes a round (1 to read the card, up to 3 for the call, 2 to debrief). In a group of four, the fourth person times the first sentence and the whole call."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Size>
            label="Group size"
            value={size}
            onChange={setSize}
            options={[
              { value: '3', label: 'Group of 3' },
              { value: '4', label: 'Group of 4' },
            ]}
          />
          <p className="text-sm text-ink-2">
            Total: <CountUp value={2 + n * 6} start={inView} className="font-mono text-lg font-bold text-ink" /> minutes
          </p>
        </div>
        <div className="space-y-2.5">
          {Array.from({ length: n }, (_, r) => (
            <div
              key={`${size}-${r}`}
              className={`border-2 border-ink p-2.5 transition-all duration-500 ${
                step > r ? 'translate-x-0 bg-paper opacity-100' : 'translate-x-3 bg-sheet opacity-0'
              } ${step === r + 1 && step < n ? 'shadow-[4px_4px_0_var(--color-ink)]' : ''}`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="tl-mono w-16 text-[10px] font-bold text-ink-2">Round {r + 1}</span>
                {PEOPLE.slice(0, n).map((p, i) => {
                  const role = ROLES[(i - r + n) % n]
                  return (
                    <span key={p} className={`tl-mono border-2 border-ink px-1.5 py-0.5 text-[10px] font-bold text-ink ${role.fill}`}>
                      {p}: {role.name}
                    </span>
                  )
                })}
              </div>
              <div className="mt-2 flex h-3 border-2 border-ink bg-sheet">
                {PARTS.map((part) => (
                  <div key={part.label} className="relative border-r-2 border-ink last:border-r-0" style={{ width: `${(part.min / 6) * 100}%` }}>
                    <div
                      className={`absolute inset-y-0 left-0 transition-[width] duration-700 ease-out ${part.fill}`}
                      style={{ width: step > r ? '100%' : '0%' }}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="tl-mono mt-3 flex flex-wrap gap-3 text-[9.5px] text-ink-2">
          {PARTS.map((p) => (
            <span key={p.label}>
              <span className={`mr-1 inline-block h-2.5 w-2.5 border border-ink ${p.fill}`} />
              {p.label} {p.min} min
            </span>
          ))}
        </div>
      </div>
    </Figure>
  )
}
