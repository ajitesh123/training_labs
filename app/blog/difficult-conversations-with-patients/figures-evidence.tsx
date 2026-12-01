'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { useReplay } from './fx'

// ------------------------------------------------------------------------------
// disclosure clock: CANDOR timing and the checklist for the first talk
// ------------------------------------------------------------------------------
const MILESTONES = [
  { at: '0', label: 'Harm identified', note: 'Even before the cause is known', fill: 'bg-peach' },
  { at: '≤ 60 min', label: 'First conversation', note: 'Say it may have happened; care comes first', fill: 'bg-butter' },
  { at: 'Ongoing', label: 'Updates', note: 'One named contact person', fill: 'bg-sky' },
  { at: '30 to 45 days', label: 'Full disclosure', note: 'After the investigation', fill: 'bg-mint' },
]

const CHECKLIST = [
  'What happened, without guessing',
  'An apology, early',
  'What it means for their health',
  'Your role, without blaming others',
  'What should have happened',
  'Next steps and a follow-up talk',
]

export function DisclosureClock() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <Figure
      title="After unexpected harm: when to talk, and what the first talk must cover"
      caption="Timings and checklist items from AHRQ’s Communication and Optimal Resolution (CANDOR) toolkit, written for hospitals. The full disclosure follows the event investigation, which the toolkit expects within 30 to 45 days."
      source="AHRQ CANDOR Implementation Guide and Disclosure Checklist (page last reviewed August 2022)."
    >
      <div ref={ref}>
        <div className="relative">
          <div className="absolute left-[15px] top-2 bottom-2 w-[2px] bg-ink/20 sm:left-0 sm:right-0 sm:top-[15px] sm:bottom-auto sm:h-[2px] sm:w-auto" />
          <div
            className="absolute left-[15px] top-2 w-[2px] origin-top bg-ink transition-transform duration-[1600ms] ease-out motion-reduce:transition-none sm:hidden"
            style={{ bottom: '0.5rem', transform: inView ? 'scaleY(1)' : 'scaleY(0)' }}
          />
          <div
            className="absolute left-0 right-0 top-[15px] hidden h-[2px] origin-left bg-ink transition-transform duration-[1600ms] ease-out motion-reduce:transition-none sm:block"
            style={{ transform: inView ? 'scaleX(1)' : 'scaleX(0)' }}
          />
          <ol className="relative grid gap-4 sm:grid-cols-4 sm:gap-3">
            {MILESTONES.map((m, i) => (
              <li
                key={m.label}
                className={`flex gap-3 sm:flex-col sm:gap-2 ${inView ? 'blog-fade-up' : 'opacity-0'}`}
                style={{ animationDelay: `${0.2 + i * 0.4}s` }}
              >
                <span className={`relative z-10 h-8 w-8 shrink-0 border-2 border-ink ${m.fill}`} />
                <div>
                  <p className="font-mono text-[15px] font-bold leading-tight text-ink">{m.at}</p>
                  <p className="tl-mono mt-0.5 text-[10.5px] font-semibold text-ink">{m.label}</p>
                  <p className="mt-0.5 text-[12.5px] leading-snug text-ink-2">{m.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-6 border-2 border-ink bg-paper p-4">
          <p className="tl-mono mb-3 text-[10.5px] font-semibold text-ink">The first talk covers</p>
          <ul className="grid gap-2 sm:grid-cols-2">
            {CHECKLIST.map((c, i) => (
              <li key={c} className="flex items-center gap-2.5 text-[13.5px] text-ink">
                <span className="relative h-5 w-5 shrink-0 overflow-hidden border-2 border-ink bg-sheet" aria-hidden>
                  <span
                    className="absolute inset-0 origin-bottom-left bg-mint transition-transform duration-300 ease-out motion-reduce:transition-none"
                    style={{ transform: inView ? 'scale(1)' : 'scale(0)', transitionDelay: `${1.8 + i * 0.25}s` }}
                  />
                  <span
                    className="absolute left-[4px] top-0 h-[11px] w-[6px] rotate-45 border-b-2 border-r-2 border-ink transition-opacity duration-200 motion-reduce:transition-none"
                    style={{ opacity: inView ? 1 : 0, transitionDelay: `${1.95 + i * 0.25}s` }}
                  />
                </span>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// what structured serious illness conversations changed
// ------------------------------------------------------------------------------
type View = 'talks' | 'distress'
type Pair = { label: string; usual: number; program: number }

const VIEWS: Record<View, { pairs: Pair[]; note: string }> = {
  talks: {
    note: 'Higher is better',
    pairs: [
      { label: 'Talked about values and goals', usual: 44, program: 89 },
      { label: 'Talked about prognosis', usual: 48, program: 91 },
      { label: 'Goals easy to find in the record', usual: 11, program: 61 },
    ],
  },
  distress: {
    note: 'Lower is better',
    pairs: [
      { label: 'Moderate to severe anxiety', usual: 10.2, program: 5.0 },
      { label: 'Depression symptoms', usual: 20.8, program: 10.6 },
    ],
  },
}

export function SeriousIllnessEvidence() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [view, setView] = useState<View>('talks')
  const live = useReplay(inView, view)
  const { pairs, note } = VIEWS[view]
  const max = view === 'talks' ? 100 : 25
  const fmt = (n: number) => (view === 'talks' ? `${Math.round(n)}%` : `${n.toFixed(1)}%`)

  return (
    <Figure
      title="Usual care vs the Serious Illness Care Program, in Ariadne Labs’ trials"
      caption="Percent of patients in each group, as summarized by Ariadne Labs from its trials in primary care, oncology and hospital medicine. The program pairs the conversation guide with clinician training and system changes, so the guide alone may not produce the same results."
      source="Ariadne Labs, Serious Illness Care Program page (read December 2026)."
    >
      <div ref={ref}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Segmented<View>
            label="Outcome group"
            value={view}
            onChange={setView}
            options={[
              { value: 'talks', label: 'Conversations' },
              { value: 'distress', label: 'Patient distress' },
            ]}
          />
          <p className="tl-mono text-[10.5px] text-ink-2">{note}</p>
        </div>
        <div className="space-y-5">
          {pairs.map((p, i) => (
            <div key={p.label}>
              <p className="mb-2 text-sm font-semibold text-ink">{p.label}</p>
              {(['usual', 'program'] as const).map((k) => (
                <div key={k} className="mb-1.5 flex items-center gap-3">
                  <span className="tl-mono w-20 shrink-0 text-[10px] text-ink-2">{k === 'usual' ? 'Usual care' : 'Program'}</span>
                  <div className="h-4 flex-1 border-2 border-ink bg-paper">
                    <div
                      className={`h-full border-r-2 border-ink transition-[width] duration-700 ease-out motion-reduce:transition-none ${
                        k === 'usual' ? 'bg-sky-soft' : 'bg-mint'
                      }`}
                      style={{ width: live ? `${(p[k] / max) * 100}%` : '0%', transitionDelay: `${i * 0.15 + (k === 'program' ? 0.2 : 0)}s` }}
                    />
                  </div>
                  <CountUp value={p[k]} start={live} format={fmt} className="w-14 shrink-0 text-right font-mono text-sm font-semibold text-ink" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Figure>
  )
}
