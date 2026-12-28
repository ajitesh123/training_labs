'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { hlStyle, stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// build the one sentence a client can repeat: who, when, and the decision
// ------------------------------------------------------------------------------
type Who = 'teachers' | 'owners' | 'widowed' | 'tech'
type When = 'retire' | 'sell' | 'loss' | 'job'
type What = 'first' | 'plan' | 'tax'

const WHO: Record<Who, { label: string; text: string }> = {
  teachers: { label: 'Teachers, nurses', text: 'teachers and nurses with a pension' },
  owners: { label: 'Business owners', text: 'owners of small businesses' },
  widowed: { label: 'Widowed', text: 'people who have recently lost a spouse' },
  tech: { label: 'Tech employees', text: 'tech employees paid partly in company stock' },
}

const WHEN: Record<When, { label: string; text: string }> = {
  retire: { label: 'Before retiring', text: 'in the five years before they retire' },
  sell: { label: 'Before a sale', text: 'when they start thinking about selling' },
  loss: { label: 'First year', text: 'in the first year after a big change' },
  job: { label: 'Job change', text: 'when they change jobs' },
}

const WHAT: Record<What, { label: string; text: string }> = {
  first: { label: 'What to do first', text: 'work out what to decide first, and what can wait' },
  plan: { label: 'A plan', text: 'turn a pile of accounts into one plan they can follow' },
  tax: { label: 'The tax bill', text: 'see the tax bill before they decide, not after' },
}

const keys = <T extends string>(o: Record<T, { label: string }>) => Object.keys(o) as T[]

export function SentenceBuilder() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [who, setWho] = useState<Who>('teachers')
  const [when, setWhen] = useState<When>('retire')
  const [what, setWhat] = useState<What>('first')
  const live = useReplay(inView, `${who}-${when}-${what}`)

  const controls = [
    { name: 'Who', node: <Segmented<Who> label="Who" value={who} onChange={setWho} options={keys(WHO).map((v) => ({ value: v, label: WHO[v].label }))} /> },
    { name: 'When', node: <Segmented<When> label="When" value={when} onChange={setWhen} options={keys(WHEN).map((v) => ({ value: v, label: WHEN[v].label }))} /> },
    { name: 'Decision', node: <Segmented<What> label="Decision" value={what} onChange={setWhat} options={keys(WHAT).map((v) => ({ value: v, label: WHAT[v].label }))} /> },
  ]

  return (
    <Figure
      title="Turn “I help people with their finances” into a sentence someone can repeat"
      caption="Example phrases written for this guide; pick the ones that describe your real clients. The test of a good sentence is whether a client can name one person it fits."
      source="Kitces Research, How Financial Planners Actually Market Their Services, 2026 (ideal client profile and niche findings)."
    >
      <div ref={ref}>
        <div className="space-y-3">
          {controls.map((c) => (
            <div key={c.name} className="grid gap-1.5 sm:grid-cols-[82px_1fr] sm:items-center">
              <p className="tl-mono text-[10.5px] font-bold text-ink-2">{c.name}</p>
              {c.node}
            </div>
          ))}
        </div>

        <div className="mt-6 border-2 border-dashed border-ink bg-paper p-3">
          <p className="tl-mono mb-1 text-[10px] font-bold text-ink-2">Before</p>
          <p className="text-[15px] text-ink-2 line-through decoration-stamp-red decoration-2">“I help people with their finances.”</p>
        </div>

        <div className="mt-3 border-2 border-ink bg-sheet p-4 shadow-[5px_5px_0_var(--color-ink)]">
          <p className="tl-mono mb-2 text-[10px] font-bold text-ink-2">After</p>
          <p className="text-[17px] font-semibold leading-relaxed text-ink">
            “I work best with{' '}
            <span className="tl-mark" style={hlStyle(live, 0.05)}>
              {WHO[who].text}
            </span>{' '}
            <span className="tl-mark" style={hlStyle(live, 0.35)}>
              {WHEN[when].text}
            </span>
            . I help them{' '}
            <span className="tl-mark" style={hlStyle(live, 0.65)}>
              {WHAT[what].text}
            </span>
            .”
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span key={`${who}-${when}-${what}`} className="tl-stamp text-stamp-green" style={stampStyle(live, 1, '-4deg')}>
              Someone comes to mind
            </span>
            <p className="text-[12px] text-ink-2">Who, when and the decision: three things a client can match to a friend.</p>
          </div>
        </div>
      </div>
    </Figure>
  )
}
