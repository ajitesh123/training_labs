'use client'

import { useState } from 'react'
import { Figure, Segmented, SliderField, useInView } from '@/components/blog/figures'
import { stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// the day-30 readout: enter results, get go / extend / stop
// ------------------------------------------------------------------------------
type Gate = 'pass' | 'fail'
type Key = 'activation' | 'sessions' | 'lift' | 'realism' | 'managerMin'

type Criterion = {
  key: Key
  label: string
  target: string
  min: number
  max: number
  step: number
  pass: (v: number) => boolean
  fmt: (v: number) => string
}

const CRITERIA: Criterion[] = [
  { key: 'activation', label: 'Reps who started in week 1', target: '80% or more', min: 0, max: 100, step: 1, pass: (v) => v >= 80, fmt: (v) => `${v}%` },
  { key: 'sessions', label: 'Median sessions per rep per week', target: '2 or more', min: 0, max: 5, step: 0.1, pass: (v) => v >= 2, fmt: (v) => v.toFixed(1) },
  { key: 'lift', label: 'Rubric change, same scenario', target: '+0.5 or more', min: -0.5, max: 1.5, step: 0.1, pass: (v) => v >= 0.5 - 1e-9, fmt: (v) => `${v >= 0 ? '+' : ''}${v.toFixed(1)}` },
  { key: 'realism', label: 'Top reps rating realism 4 of 5+', target: '3 of 5 or more', min: 0, max: 5, step: 1, pass: (v) => v >= 3, fmt: (v) => `${v} of 5` },
  { key: 'managerMin', label: 'Manager review time per week', target: '30 min or less', min: 0, max: 120, step: 5, pass: (v) => v <= 30, fmt: (v) => `${v} min` },
]

const START: Record<Key, number> = { activation: 87, sessions: 2.4, lift: 0.8, realism: 4, managerMin: 25 }

function decide(misses: number, gate: Gate) {
  if (gate === 'fail') return { word: 'Stop', tone: 'text-stamp-red', why: 'The security and privacy review is a gate. A failed gate ends the pilot whatever the other numbers say.' }
  if (misses === 0) return { word: 'Go', tone: 'text-stamp-green', why: 'Every criterion met. Move to the price and term you agreed before day one.' }
  if (misses === 1) return { word: 'Extend', tone: 'text-stamp-red', why: 'One miss. Extend two weeks with a named fix for that one criterion and the same targets. Do not lower the bar.' }
  return { word: 'Stop', tone: 'text-stamp-red', why: 'Two or more misses. Write down what you learned and end the pilot rather than stretching it.' }
}

export function ReadoutScorecard() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [vals, setVals] = useState<Record<Key, number>>(START)
  const [gate, setGate] = useState<Gate>('pass')
  const misses = CRITERIA.filter((c) => !c.pass(vals[c.key])).length
  const d = decide(misses, gate)
  const live = useReplay(inView, d.word)

  return (
    <Figure
      title="Run the day-30 readout: move the results and watch the decision"
      caption="Example targets and starting results for a 15-rep pilot, written for this post. The decision rule (all met: go; one miss: extend once; two or more, or a failed gate: stop) is a suggestion to agree before the pilot, not a standard."
      source="Scale, revise and stop gates follow Boardmix’s pilot project guide (2026)."
    >
      <div ref={ref} className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-3.5">
          {CRITERIA.map((c) => {
            const ok = c.pass(vals[c.key])
            return (
              <div key={c.key} className="border-2 border-ink bg-sheet p-3">
                <SliderField
                  label={c.label}
                  value={vals[c.key]}
                  min={c.min}
                  max={c.max}
                  step={c.step}
                  onChange={(v) => setVals((p) => ({ ...p, [c.key]: v }))}
                  format={c.fmt}
                />
                <div className="mt-1.5 flex items-center justify-between text-[11.5px]">
                  <span className="text-ink-2">Target: {c.target}</span>
                  <span className={`tl-mono font-bold ${ok ? 'text-stamp-green' : 'text-stamp-red'}`}>{ok ? 'Met' : 'Missed'}</span>
                </div>
              </div>
            )
          })}
          <div className="flex flex-wrap items-center justify-between gap-3 border-2 border-ink bg-sheet p-3">
            <span className="text-sm text-ink-2">Security and privacy review (gate)</span>
            <Segmented<Gate>
              label="Security review"
              value={gate}
              onChange={setGate}
              options={[
                { value: 'pass', label: 'Passed' },
                { value: 'fail', label: 'Failed' },
              ]}
            />
          </div>
        </div>

        <div className="order-first flex flex-col items-center justify-center gap-4 border-2 border-ink bg-paper p-5 text-center shadow-[6px_6px_0_var(--color-ink)] lg:sticky lg:top-24 lg:order-none lg:self-start lg:p-6">
          <p className="tl-mono text-[10.5px] text-ink-2">Decision on day 30</p>
          <span key={d.word} className={`tl-stamp !px-5 !py-3 text-[26px] ${d.tone}`} style={stampStyle(live, 0.15, d.word === 'Go' ? '-7deg' : '6deg')}>
            {d.word}
          </span>
          <p className="font-mono text-sm text-ink">
            {CRITERIA.length - misses} of {CRITERIA.length} met · gate {gate === 'pass' ? 'passed' : 'failed'}
          </p>
          <p className="text-[13.5px] leading-relaxed text-ink">{d.why}</p>
        </div>
      </div>
    </Figure>
  )
}
