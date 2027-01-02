'use client'

import { useState } from 'react'
import { Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: the same posting written two ways, each line stamped as it prints
// ------------------------------------------------------------------------------
type Mode = 'typical' | 'results'
type Line = { tag: string; text: string; stamp: string }

const LINES: Record<Mode, Line[]> = {
  typical: [
    { tag: 'Goal', text: 'Drive sales productivity across the team.', stamp: 'No measure' },
    { tag: 'Scope', text: 'Own onboarding and enablement content.', stamp: 'No size' },
    { tag: 'Limits', text: 'Partner cross-functionally with stakeholders.', stamp: 'No owner' },
    { tag: 'Authority', text: 'Manage the enablement tech stack.', stamp: 'No say' },
    { tag: 'Needs', text: '5+ years of sales enablement experience.', stamp: 'Weak signal' },
  ],
  results: [
    { tag: 'Goal', text: 'Cut new AEs’ time to first closed deal from 7 months to 5 within a year.', stamp: 'Measured' },
    { tag: 'Scope', text: 'Own onboarding and certification for 32 sellers and about 12 new hires a year.', stamp: 'Sized' },
    { tag: 'Limits', text: 'Managers own weekly coaching. RevOps owns the CRM. You own the playbook.', stamp: 'Bounded' },
    { tag: 'Authority', text: 'Retire content and change onboarding without sign-off. Tools over $10,000 go to the VP.', stamp: 'Decides' },
    { tag: 'Needs', text: 'Pass a 60-minute work sample: a certification for one real objection.', stamp: 'Testable' },
  ],
}

export function JobPostingHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const [mode, setMode] = useState<Mode>('typical')
  const [run, setRun] = useState(0)
  const lines = LINES[mode]
  const step = useStepper(inView, lines.length, 1100, `${mode}-${run}`)
  const done = step >= lines.length
  const good = mode === 'results'

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ Example: one posting, written two ways ]</p>
        <button type="button" onClick={() => setRun((r) => r + 1)} className="tl-btn tl-btn-sm">
          Replay
        </button>
      </div>
      <div className="mt-3">
        <Segmented<Mode>
          label="Posting version"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'typical', label: 'Typical posting' },
            { value: 'results', label: 'Results posting' },
          ]}
        />
      </div>

      <div className="mt-4 border-2 border-ink bg-sheet">
        <div className="flex items-center justify-between gap-3 border-b-2 border-ink bg-paper px-3 py-2">
          <p className="font-mono text-[12px] font-bold uppercase text-ink sm:text-[13px]">Sales Enablement Manager</p>
          <p className="tl-mono text-[10px] text-ink-2">Reports to VP of Sales</p>
        </div>
        <ul className="divide-y-2 divide-dashed divide-ink/20">
          {lines.map((l, i) => (
            <li
              key={`${mode}-${run}-${i}`}
              className="grid grid-cols-[64px_minmax(0,1fr)] items-start gap-2 px-3 py-2.5 sm:grid-cols-[78px_minmax(0,1fr)_118px] sm:items-center"
            >
              <span className="tl-mono mt-0.5 border-2 border-ink bg-butter px-1 text-center text-[9.5px] font-bold text-ink">{l.tag}</span>
              <p className="tl-line text-[13.5px] leading-snug text-ink" style={printStyle(step > i, 0.05)}>
                {l.text}
              </p>
              <span className="col-start-2 sm:col-start-auto sm:justify-self-end">
                <span
                  className={`tl-stamp px-1.5 py-1 text-[9.5px] ${good ? 'text-stamp-green' : 'text-stamp-red'}`}
                  style={stampStyle(step > i, 0.7, i % 2 ? '4deg' : '-5deg')}
                >
                  {l.stamp}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 flex min-h-[40px] flex-wrap items-center gap-3">
        <span
          key={`${mode}-${run}-end`}
          className={`tl-stamp whitespace-normal ${good ? "text-stamp-green" : "text-stamp-red"}`}
          style={stampStyle(done, 0.5, '-4deg')}
        >
          {good ? 'Tells a candidate what winning looks like' : 'Fits every applicant, so it filters none'}
        </span>
      </div>
    </div>
  )
}
