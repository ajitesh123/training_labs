'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// what a pilot can show: the four Kirkpatrick levels plus feasibility, by pilot length
// ------------------------------------------------------------------------------
type Span = '30' | '90' | 'rollout'
type Status = 'measure' | 'signal' | 'no'

type Rung = { name: string; level: string; what: string; status: Record<Span, Status> }

// Top of the ladder first, so it reads like the model: results at the top.
const RUNGS: Rung[] = [
  {
    name: 'Results',
    level: 'Level 4',
    what: 'Win rate, ramp time, complaints, revenue',
    status: { '30': 'no', '90': 'no', rollout: 'measure' },
  },
  {
    name: 'Behavior',
    level: 'Level 3',
    what: 'What people do on real calls, from recordings or observation',
    status: { '30': 'no', '90': 'signal', rollout: 'measure' },
  },
  {
    name: 'Learning',
    level: 'Level 2',
    what: 'Rubric score on a fixed role play, confidence, commitment',
    status: { '30': 'signal', '90': 'measure', rollout: 'measure' },
  },
  {
    name: 'Reaction',
    level: 'Level 1',
    what: 'Relevance, from short pulse checks in weeks 1 and 2',
    status: { '30': 'measure', '90': 'measure', rollout: 'measure' },
  },
  {
    name: 'Feasibility',
    level: 'The pilot’s job',
    what: 'Started, kept going, delivered as planned, supportable',
    status: { '30': 'measure', '90': 'measure', rollout: 'measure' },
  },
]

// Status shows in the fill, the border and the stamp.
const LOOK: Record<Status, { fill: string; label: string; stamp: string }> = {
  measure: { fill: 'bg-mint', label: 'Measure it', stamp: 'text-stamp-green' },
  signal: { fill: 'bg-butter', label: 'Early signal', stamp: 'text-ink' },
  no: { fill: 'bg-paper border-dashed', label: 'Not yet', stamp: 'text-stamp-red' },
}

const ROT = ['-4deg', '3deg', '-3deg', '4deg', '-5deg']

export function WhatAPilotCanShow() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [span, setSpan] = useState<Span>('30')
  const live = useReplay(inView, span)

  return (
    <Figure
      title="What a training pilot can measure, by how long it runs"
      caption="Our reading of NCCIH’s guidance on pilot studies and the Kirkpatrick model for one team of 10 to 15 people. “Measure it” means you can collect a credible number; it does not mean the number proves the tool caused the change."
      source="NCCIH, Pilot Studies: Common Uses and Misuses; Kirkpatrick Partners, The Kirkpatrick Model. Both read December 2026."
    >
      <div ref={ref}>
        <div className="mb-5">
          <Segmented<Span>
            label="Pilot length"
            value={span}
            onChange={setSpan}
            options={[
              { value: '30', label: '30-day pilot' },
              { value: '90', label: '90 days' },
              { value: 'rollout', label: 'Rollout, 6+ months' },
            ]}
          />
        </div>
        <div className="space-y-2">
          {RUNGS.map((r, i) => {
            const st = r.status[span]
            const look = LOOK[st]
            // the ladder builds from the bottom rung up
            const delay = (RUNGS.length - 1 - i) * 120
            return (
              <div key={r.name} className="flex items-stretch gap-2">
                <div
                  className={`relative min-h-[64px] border-2 border-ink px-3 py-2 transition-all duration-700 ease-out motion-reduce:transition-none ${look.fill} ${
                    live ? 'w-full opacity-100' : 'w-[30%] opacity-0'
                  }`}
                  style={{ transitionDelay: `${delay}ms` }}
                >
                  <p className="tl-mono text-[10px] font-semibold text-ink-2">{r.level}</p>
                  <p className="text-[14px] font-semibold leading-tight text-ink">{r.name}</p>
                  <p className="mt-0.5 pr-24 text-[12px] leading-snug text-ink-2 sm:pr-28">{r.what}</p>
                  <span
                    className={`tl-stamp absolute right-2 top-1/2 -mt-3 text-[0.6rem] ${look.stamp}`}
                    style={stampStyle(live, 0.5 + (RUNGS.length - 1 - i) * 0.12, ROT[i])}
                  >
                    {look.label}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </Figure>
  )
}
