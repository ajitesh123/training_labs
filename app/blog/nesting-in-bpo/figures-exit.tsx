'use client'

import { useState } from 'react'
import { Figure, Segmented, SliderField, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// exit rule checker: the same six agents under a date rule and a score rule
// ------------------------------------------------------------------------------
type Agent = { name: string; qa: number[]; critical?: { day: number; what: string } }
type Rule = 'date' | 'score'
type Outcome = { text: string; good: boolean }

// Example QA scores for the last five nesting days.
const AGENTS: Agent[] = [
  { name: 'Agent A', qa: [88, 91, 90, 93, 92] },
  { name: 'Agent B', qa: [82, 86, 88, 87, 90] },
  { name: 'Agent C', qa: [90, 92, 89, 91, 93], critical: { day: 2, what: 'Skipped the ID check' } },
  { name: 'Agent D', qa: [70, 76, 79, 81, 84] },
  { name: 'Agent E', qa: [86, 84, 88, 85, 89] },
  { name: 'Agent F', qa: [65, 72, 68, 70, 66] },
]

const DAYS_NEEDED = 4
const avg = (xs: number[]) => xs.reduce((s, x) => s + x, 0) / xs.length
const daysAt = (a: Agent, bar: number) => a.qa.filter((q) => q >= bar).length
const ready = (a: Agent, bar: number) => !a.critical && daysAt(a, bar) >= DAYS_NEEDED

function scoreOutcome(a: Agent, bar: number): Outcome {
  if (a.critical) return { text: 'Back to practice', good: false }
  if (ready(a, bar)) return { text: 'Exit to floor', good: true }
  if (avg(a.qa) < bar - 12) return { text: 'Back to classroom', good: false }
  return { text: 'Extend 1 week', good: false }
}

function dateOutcome(a: Agent, bar: number): Outcome {
  return ready(a, bar) ? { text: 'To floor, ready', good: true } : { text: 'To floor, not ready', good: false }
}

export function ExitRuleChecker() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [rule, setRule] = useState<Rule>('score')
  const [bar, setBar] = useState(85)
  const day = useStepper(inView, 6, 380, rule)
  const outcome = rule === 'score' ? scoreOutcome : dateOutcome
  const readyCount = AGENTS.filter((a) => ready(a, bar)).length
  const notReady = AGENTS.length - readyCount

  return (
    <Figure
      title="Six agents, one nesting batch: who goes to the floor under a date rule and a score rule"
      caption={`Example scores for illustration. The score rule here: QA at or above the bar on at least ${DAYS_NEEDED} of the last 5 days, and no critical error. Move the bar to see how many agents exit.`}
    >
      <div ref={ref}>
        <div className="mb-4 grid gap-4 sm:grid-cols-[auto_1fr] sm:items-end">
          <Segmented<Rule>
            label="Exit rule"
            value={rule}
            onChange={setRule}
            options={[
              { value: 'date', label: 'Date rule: week 3 ends' },
              { value: 'score', label: 'Score rule' },
            ]}
          />
          <SliderField label="QA bar" value={bar} min={80} max={95} step={1} onChange={setBar} format={(n) => `${n}%`} />
        </div>
        <div className="space-y-2 border-2 border-ink bg-paper p-2.5 sm:p-3">
          <div className="tl-mono flex items-center gap-1 text-[9.5px] font-semibold text-ink-2">
            <span className="w-[4.6rem] shrink-0">Last 5 days</span>
            {[1, 2, 3, 4, 5].map((d) => (
              <span key={d} className="w-9 text-center sm:w-10">
                D{d}
              </span>
            ))}
          </div>
          {AGENTS.map((a, i) => {
            const o = outcome(a, bar)
            return (
              <div key={a.name} className="flex flex-wrap items-center gap-x-1 gap-y-1.5 border-t border-ink/15 pt-2">
                <span className="tl-mono w-[4.6rem] shrink-0 text-[10.5px] font-bold text-ink">{a.name}</span>
                {a.qa.map((q, d) => {
                  const crit = a.critical?.day === d
                  const shown = day > d
                  return (
                    <span
                      key={d}
                      className={`w-9 border-2 py-0.5 text-center font-mono text-[11.5px] font-semibold transition-colors duration-300 sm:w-10 ${
                        !shown ? 'border-ink/20 bg-sheet text-transparent' : crit ? 'border-stamp-red bg-peach text-ink' : q >= bar ? 'border-ink bg-mint text-ink' : 'border-ink bg-peach text-ink'
                      }`}
                    >
                      {crit && shown ? '!' : q}
                    </span>
                  )
                })}
                <span
                  key={`${rule}-${o.text}`}
                  className={`tl-stamp ml-1 text-[10px] sm:ml-auto ${o.good ? 'text-stamp-green' : 'text-stamp-red'}`}
                  style={stampStyle(day > 5, 0.1 + i * 0.12, i % 2 ? '3deg' : '-3deg')}
                >
                  {o.text}
                </span>
                {a.critical && day > a.critical.day && (
                  <p className="w-full text-[12px] text-stamp-red" style={printStyle(true, 0)}>
                    Day {a.critical.day + 1}: {a.critical.what}. A critical error resets the count, whatever the score.
                  </p>
                )}
              </div>
            )
          })}
        </div>
        <p className="mt-4 border-2 border-ink bg-butter px-3 py-2 text-[14px] text-ink">
          {rule === 'date' ? (
            <>
              The date rule sends all <strong className="font-mono">6</strong> to the floor, including{' '}
              <strong className="font-mono">{notReady}</strong> who have not met the bar.
            </>
          ) : (
            <>
              The score rule sends <strong className="font-mono">{readyCount}</strong> of 6 now. The other{' '}
              <strong className="font-mono">{notReady}</strong> get a reason and a plan instead of a seat on the floor.
            </>
          )}
        </p>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// when an agent does not make it: three profiles, three paths
// ------------------------------------------------------------------------------
type Profile = 'one' | 'broad' | 'critical'
type Path = { steps: string[]; stamp: Outcome }

const PATHS: Record<Profile, Path> = {
  one: {
    steps: [
      'The QA forms show one call type failing: refund requests, every time.',
      'Tonight: five mock refund calls, scored on the same form.',
      'Three more nesting days with the SME listening to refunds first.',
      'Exit when the rule is met. One extension, then a conversation.',
    ],
    stamp: { text: 'Targeted extension', good: true },
  },
  broad: {
    steps: [
      'Scores are low on most items, across most call types.',
      'Check the batch: if half the batch misses the same items, fix the module.',
      'Two days back in the classroom on the failing modules, then mock calls.',
      'Re-enter nesting at week 2 allowances, not week 1.',
    ],
    stamp: { text: 'Back to classroom', good: false },
  },
  critical: {
    steps: [
      'A critical error: no identity check before sharing account details.',
      'Off live calls the same day. No exceptions for good QA averages.',
      'Retrain the step and pass five mock calls on it in a row.',
      'Back on calls with that item checked on every call for three days.',
    ],
    stamp: { text: 'Off calls until fixed', good: false },
  },
}

export function MissedExitPaths() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [profile, setProfile] = useState<Profile>('one')
  const path = PATHS[profile]
  const shown = useStepper(inView, path.steps.length + 1, 900, profile)

  return (
    <Figure
      title="An agent misses the exit rule: three different reasons, three different next steps"
      caption="Example paths written for this post. Which errors count as critical is set by the client and your QA form; identity checks and required disclosures usually do."
    >
      <div ref={ref}>
        <div className="mb-4">
          <Segmented<Profile>
            label="Why the agent missed"
            value={profile}
            onChange={setProfile}
            options={[
              { value: 'one', label: 'One call type' },
              { value: 'broad', label: 'Gaps everywhere' },
              { value: 'critical', label: 'A critical error' },
            ]}
          />
        </div>
        <ol className="relative space-y-3 border-l-2 border-ink pl-5">
          {path.steps.map((s, i) => (
            <li key={`${profile}-${i}`} className={`relative transition-opacity duration-300 ${shown > i ? 'opacity-100' : 'opacity-0'}`}>
              <span className="tl-mono absolute -left-[1.95rem] top-0 flex h-6 w-6 items-center justify-center border-2 border-ink bg-butter text-[10px] font-bold text-ink">
                {i + 1}
              </span>
              <p className="text-[14.5px] leading-snug text-ink" style={printStyle(shown > i, 0)}>
                {s}
              </p>
            </li>
          ))}
        </ol>
        <span
          key={profile}
          className={`tl-stamp mt-4 ${path.stamp.good ? 'text-stamp-green' : 'text-stamp-red'}`}
          style={stampStyle(shown > path.steps.length, 0.2, '-4deg')}
        >
          {path.stamp.text}
        </span>
      </div>
    </Figure>
  )
}
