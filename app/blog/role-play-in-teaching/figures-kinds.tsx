'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, type Segment, StackedBar, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// three kinds of role play, mapped to Miller's pyramid
// ------------------------------------------------------------------------------
type Kind = 'switch' | 'acting' | 'real'

const PYRAMID = ['Does', 'Shows how', 'Knows how', 'Knows'] as const

const KINDS: Record<Kind, { label: string; level: (typeof PYRAMID)[number]; what: string; example: string; ask: string }> = {
  switch: {
    label: 'Role switch',
    level: 'Knows',
    what: 'Students become a person or an object to learn a process from the inside.',
    example: 'A biology class acts out DNA translation: one student is the mRNA, others are tRNA molecules carrying amino acids to the ribosome.',
    ask: '“Where did the chain break when a tRNA brought the wrong amino acid?”',
  },
  acting: {
    label: 'Acting',
    level: 'Shows how',
    what: 'Students build a skill inside a scenario, playing a part close to their own.',
    example: 'An English language class returns a faulty phone at a shop: customer, clerk and manager, with the clerk told to refuse the first request.',
    ask: '“Which phrase got you the refund, and what would you say if the clerk said no again?”',
  },
  real: {
    label: 'Almost real life',
    level: 'Does',
    what: 'Students apply skills in a safe simulation of the work they are training for.',
    example: 'Business students run a first meeting with a “client” who has a messy brief, then write up the client’s real problem.',
    ask: '“What did the client need that they never said out loud?”',
  },
}

const WIDTHS = ['w-[34%]', 'w-[56%]', 'w-[78%]', 'w-full'] as const

export function RolePlayKinds() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [kind, setKind] = useState<Kind>('acting')
  const live = useReplay(inView, kind)
  const k = KINDS[kind]

  return (
    <Figure
      title="Three kinds of role play, and the level of learning each one reaches"
      caption="Typology from Rao and Stupans (2012), as summarized by the University of Glasgow, mapped to Miller’s pyramid of competence. The classroom examples are written for this post; the DNA translation example follows Avadhani (2024), cited in the same guide."
      source="University of Glasgow, Active Learning Resources Hub: Role-play (read December 2026)."
    >
      <div ref={ref}>
        <Segmented<Kind>
          label="Kind of role play"
          value={kind}
          onChange={setKind}
          options={(Object.keys(KINDS) as Kind[]).map((v) => ({ value: v, label: KINDS[v].label }))}
        />
        <div className="mt-5 grid gap-5 sm:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col items-center gap-1.5" aria-label={`Miller level: ${k.level}`}>
            {PYRAMID.map((lvl, i) => {
              const hit = lvl === k.level
              return (
                <div
                  key={lvl}
                  className={`${WIDTHS[i]} border-2 border-ink py-2 text-center transition-all duration-500 motion-reduce:transition-none ${
                    hit ? 'bg-butter shadow-[4px_4px_0_var(--color-ink)]' : 'bg-paper opacity-50'
                  } ${inView ? 'blog-fade-up' : 'opacity-0'}`}
                  style={{ animationDelay: `${(3 - i) * 120}ms` }}
                >
                  <span className="tl-mono text-[10.5px] font-semibold text-ink">{lvl}</span>
                </div>
              )
            })}
            <p className="tl-mono mt-1 text-[10px] text-ink-2">Miller’s pyramid</p>
          </div>
          <div className="space-y-3">
            <div className="border-2 border-ink bg-paper p-3">
              <p className="tl-mono mb-1 text-[10px] text-ink-2">What students do</p>
              <p className="text-[14.5px] leading-snug text-ink">{k.what}</p>
            </div>
            <div className="border-2 border-ink bg-sky-soft p-3">
              <p className="tl-mono mb-1 text-[10px] text-ink-2">Example</p>
              <p className="text-[14.5px] leading-snug text-ink">{k.example}</p>
            </div>
            <div className="border-2 border-dashed border-ink bg-sheet p-3">
              <p className="tl-mono mb-1 text-[10px] text-ink-2">Debrief question</p>
              <p className="text-[15px] font-semibold leading-snug text-ink motion-reduce:![clip-path:none]" style={printStyle(live, 0.2)}>
                {k.ask}
              </p>
              <div className="mt-3 flex justify-end">
                <span className="tl-stamp text-[10px] text-stamp-green" style={stampStyle(live, 0.9, '-5deg')}>
                  Level: {k.level}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// where the minutes go in one role play lesson
// ------------------------------------------------------------------------------
type Length = '30' | '45' | '60'

const PARTS = [
  { label: 'Warm up', color: 'bg-butter', talk: true },
  { label: 'Roles and stage', color: 'bg-paper', talk: false },
  { label: 'Brief observers', color: 'bg-peach', talk: false },
  { label: 'Enact', color: 'bg-sky', talk: false },
  { label: 'Discuss', color: 'bg-mint', talk: true },
  { label: 'Replay', color: 'bg-sky', talk: false },
  { label: 'Discuss and generalize', color: 'bg-mint', talk: true },
  { label: 'Exit ticket', color: 'bg-butter', talk: true },
] as const

const MINUTES: Record<Length, number[]> = {
  '30': [3, 3, 2, 4, 5, 4, 6, 3],
  '45': [5, 5, 3, 5, 8, 5, 9, 5],
  '60': [6, 6, 3, 7, 10, 7, 13, 8],
}

export function LessonMinutes() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [length, setLength] = useState<Length>('45')
  const mins = MINUTES[length]
  const segments: Segment[] = PARTS.map((p, i) => ({ label: p.label, value: mins[i], colorClass: p.color }))
  const acting = mins[3] + mins[5]
  const talking = PARTS.reduce((s, p, i) => (p.talk ? s + mins[i] : s), 0)

  return (
    <Figure
      title="Where the minutes go in one role play lesson"
      caption="Example allocations written for this post, not from a study. They follow two pieces of guidance: keep the acting short (UBC; Joyce, Weil and Calhoun) and give the debrief real time (Cambridge Journal of Education review, 2025)."
      source="UBC Interdisciplinary Community of Practice; Joyce, Weil and Calhoun via homeofbob.com; Cambridge Journal of Education 55(3), 2025."
    >
      <div ref={ref}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Length>
            label="Lesson length"
            value={length}
            onChange={setLength}
            options={[
              { value: '30', label: '30 min' },
              { value: '45', label: '45 min' },
              { value: '60', label: '60 min' },
            ]}
          />
          <p className="text-xs text-ink-2">Pick a lesson length</p>
        </div>
        <StackedBar segments={segments} start={inView} format={(n) => `${Math.round(n)} min`} />
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="border-2 border-ink bg-sky p-3">
            <p className="tl-mono text-[10px] text-ink-2">Acting</p>
            <CountUp value={acting} start={inView} format={(n) => `${Math.round(n)} min`} className="font-mono text-2xl font-bold text-ink" />
          </div>
          <div className="border-2 border-ink bg-mint p-3 shadow-[5px_5px_0_var(--color-ink)]">
            <p className="tl-mono text-[10px] text-ink-2">Thinking and talking about it</p>
            <CountUp value={talking} start={inView} format={(n) => `${Math.round(n)} min`} className="font-mono text-2xl font-bold text-ink" />
          </div>
        </div>
      </div>
    </Figure>
  )
}
