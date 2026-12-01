'use client'

import { useState } from 'react'
import { AnimatedBars, Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle } from './fx'

// ------------------------------------------------------------------------------
// what sales leaders say is missing
// ------------------------------------------------------------------------------
type Who = 'reps' | 'managers'

const GAPS: Record<Who, { label: string; value: number; highlight?: boolean }[]> = {
  reps: [
    { label: 'Prospecting', value: 49, highlight: true },
    { label: 'Time management and prioritization', value: 49, highlight: true },
    { label: 'Uncovering bigger opportunities in discovery', value: 43 },
    { label: 'Building and presenting value', value: 41 },
    { label: 'Deals stalling out', value: 30 },
  ],
  managers: [
    { label: 'Haven’t stopped being reps', value: 46, highlight: true },
    { label: 'Don’t coach reps effectively', value: 44 },
    { label: 'Struggle to drive accountability', value: 40 },
    { label: 'Time management and delegation', value: 37 },
  ],
}

export function SkillGapFigure() {
  const [who, setWho] = useState<Who>('reps')
  return (
    <Figure
      title="Skill gaps sales leaders name on their teams, percent of leaders"
      caption="Leaders could name several gaps, so bars do not add to 100. Factor 8 sells sales training and ran the survey itself; treat it as a view from the field, not a census."
      source="Factor 8, sales statistics from its State of Sales research (October 2026)."
    >
      <div className="mb-5">
        <Segmented<Who>
          label="Whose gaps"
          value={who}
          onChange={setWho}
          options={[
            { value: 'reps', label: 'Rep gaps' },
            { value: 'managers', label: 'Manager gaps' },
          ]}
        />
      </div>
      <AnimatedBars key={who} items={GAPS[who]} format="pct" max={60} />
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// know, do, review: what each format can prove
// ------------------------------------------------------------------------------
const RUNGS = [
  { tag: 'Know', proof: 'Can explain it', how: 'Reading, e-learning, a quiz', fill: 'bg-sky', h: 'h-[34%]' },
  { tag: 'Do', proof: 'Can say it under pressure', how: 'Role play with a scored rubric', fill: 'bg-butter', h: 'h-[64%]' },
  { tag: 'Review', proof: 'Did it on a live call', how: 'Call review against the same rubric', fill: 'bg-mint', h: 'h-[94%]' },
]

export function ProofLadder() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <Figure
      title="Same topic, three levels of proof: talking about price"
      caption="Our framing, not a study. Each step proves more than the one below it, and each needs the one below it first. Most topics stop at the first step because it is the cheapest to deliver."
    >
      <div ref={ref} className="flex h-64 items-end gap-2 border-b-2 border-ink sm:h-72 sm:gap-4">
        {RUNGS.map((r, i) => (
          <div key={r.tag} className="flex h-full flex-1 flex-col justify-end">
            <div
              className={`relative flex flex-col justify-start border-2 border-b-0 border-ink p-2 transition-all duration-700 ease-out motion-reduce:transition-none sm:p-3 ${r.fill} ${
                inView ? `${r.h} opacity-100` : 'h-0 opacity-0'
              } ${i === 1 && inView ? 'shadow-[5px_0_0_var(--color-ink)]' : ''}`}
              style={{ transitionDelay: `${0.15 + i * 0.35}s` }}
            >
              <p className="tl-mono text-[10.5px] font-bold text-ink">{r.tag}</p>
              <p className="mt-1 text-[13px] font-semibold leading-tight text-ink sm:text-[14px]">{r.proof}</p>
              <p className="mt-1 hidden text-[12px] leading-snug text-ink-2 sm:block">{r.how}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-4">
        {RUNGS.map((r, i) => (
          <div key={r.tag} className="flex flex-col items-start gap-1.5">
            <p className="text-[11.5px] leading-snug text-ink-2 sm:hidden">{r.how}</p>
            <span
              className={`tl-stamp px-1.5 py-0.5 text-[9px] ${i === 0 ? 'text-stamp-red' : 'text-stamp-green'}`}
              style={stampStyle(inView, 1.4 + i * 0.3, i === 0 ? '4deg' : '-4deg')}
            >
              {i === 0 ? 'Not enough alone' : i === 1 ? 'Builds the habit' : 'Proves it stuck'}
            </span>
          </div>
        ))}
      </div>
    </Figure>
  )
}
