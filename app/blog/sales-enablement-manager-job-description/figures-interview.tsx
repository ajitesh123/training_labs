'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// every line in the posting gets a question
// ------------------------------------------------------------------------------
type Probe = { key: string; tab: string; line: string; question: string; strong: string[]; flag: string }

const PROBES: Probe[] = [
  {
    key: 'onboarding',
    tab: 'Onboarding',
    line: 'Cut new AEs’ time to first closed deal from 7 months to 5.',
    question: '“Walk me through an onboarding program you changed. What was time to first deal before and after, and how do you know your change caused it?”',
    strong: ['Numbers before and after, with how many hires in each group', 'What they cut, not only what they added', 'A fair note on what else changed, such as territory or hiring'],
    flag: 'Describes the curriculum and never the result.',
  },
  {
    key: 'measure',
    tab: 'Measurement',
    line: 'Report one outcome and one leading measure to the VP each month.',
    question: '“Here is a year of ramp data for 14 hires. What would you fix first, and what would you watch to know it worked?”',
    strong: ['Finds where slow hires fall behind, such as the first demo', 'Picks one fix, not five', 'Names a measure that moves within weeks'],
    flag: 'Asks for more data before forming any view.',
  },
  {
    key: 'cert',
    tab: 'Certification',
    line: 'Certify every seller on discovery and the top three objections each quarter.',
    question: '“Design a certification for our most common objection. What passes, what fails, and who scores it?”',
    strong: ['Pass marks you could hear on a call, not “shows confidence”', 'A buyer with a hidden objection, spoken aloud', 'A retake path, scored by the rep’s manager'],
    flag: 'A written quiz about the objection instead of a spoken attempt.',
  },
  {
    key: 'managers',
    tab: 'Managers',
    line: 'Managers own weekly coaching. You equip them to do it.',
    question: '“A sales manager tells you your training is a waste of time. What do you do in the first two weeks?”',
    strong: ['Asks which reps and which deals', 'Listens to that team’s calls first', 'Builds one thing the manager uses in their own one-to-ones'],
    flag: 'Goes to the VP before talking to the manager.',
  },
  {
    key: 'content',
    tab: 'Content',
    line: 'Keep the playbook current. Retire content without sign-off.',
    question: '“Reps say they can’t find anything. How do you decide what to delete?”',
    strong: ['Uses usage data and asks five reps', 'Deletes before building anything new', 'Gives each asset an owner and a review date'],
    flag: 'Proposes buying a new tool first.',
  },
]

export function LineToQuestion() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [key, setKey] = useState('onboarding')
  const p = PROBES.find((x) => x.key === key) ?? PROBES[0]
  const step = useStepper(inView, 6, 650, key)

  return (
    <Figure
      title="Every line in the posting gets an interview question"
      caption="Example lines from the template in this post. Score each answer against the three markers, and note the red flag if you hear it."
    >
      <div ref={ref}>
        <Segmented label="Posting line" value={key} onChange={setKey} options={PROBES.map((x) => ({ value: x.key, label: x.tab }))} />
        <div className="mt-5 grid gap-3 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="border-2 border-ink bg-paper p-3">
            <p className="tl-mono mb-1.5 text-[10px] font-semibold text-ink-2">In the posting</p>
            <p key={`${key}-line`} className="tl-line text-[14px] font-semibold leading-snug text-ink" style={printStyle(step > 0, 0.05)}>
              {p.line}
            </p>
          </div>
          <div className="border-2 border-ink bg-sky-soft p-3 shadow-[4px_4px_0_var(--color-ink)]">
            <p className="tl-mono mb-1.5 text-[10px] font-semibold text-ink-2">Ask</p>
            <p key={`${key}-q`} className="tl-line text-[14px] leading-snug text-ink" style={printStyle(step > 1, 0.05)}>
              {p.question}
            </p>
          </div>
        </div>
        <p className="tl-mono mb-2 mt-5 text-[10.5px] font-semibold text-ink-2">A strong answer has</p>
        <ul className="space-y-2">
          {p.strong.map((s, i) => (
            <li key={`${key}-${i}`} className="grid grid-cols-[52px_minmax(0,1fr)] items-start gap-2">
              <span className="tl-stamp justify-self-start px-1.5 py-0.5 text-[9.5px] text-stamp-green" style={stampStyle(step > 2 + i, 0.05, i % 2 ? '4deg' : '-4deg')}>
                Yes
              </span>
              <span className={`text-[13.5px] text-ink transition-opacity duration-300 ${step > 2 + i ? 'opacity-100' : 'opacity-0'}`}>{s}</span>
            </li>
          ))}
        </ul>
        <div key={`${key}-flag`} className="mt-4 grid grid-cols-[88px_minmax(0,1fr)] items-start gap-2 border-t-2 border-dashed border-ink pt-3">
          <span className="tl-stamp justify-self-start px-1.5 py-0.5 text-[9.5px] text-stamp-red" style={stampStyle(step > 5, 0.05, '-5deg')}>
            Red flag
          </span>
          <span className={`text-[13.5px] text-ink-2 transition-opacity duration-300 ${step > 5 ? 'opacity-100' : 'opacity-0'}`}>{p.flag}</span>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// the scorecard: two example candidates scored in, with a decision rule
// ------------------------------------------------------------------------------
type Cand = 'a' | 'b'
const CRITERIA = [
  'Ties past work to a sales result',
  'Designs practice, not only content',
  'Reads data and picks one fix',
  'Earns managers’ buy-in',
  'Work sample: certification runs and scores fairly',
]
const SCORES: Record<Cand, number[]> = { a: [2, 2, 3, 3, 1], b: [4, 3, 3, 3, 4] }

export function Scorecard() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [cand, setCand] = useState<Cand>('a')
  const scores = SCORES[cand]
  const step = useStepper(inView, CRITERIA.length + 1, 500, cand)
  const shown = scores.slice(0, Math.min(step, CRITERIA.length))
  const total = shown.reduce((s, n) => s + n, 0)
  const hire = scores.reduce((s, n) => s + n, 0) / scores.length >= 3 && !scores.includes(1)

  return (
    <Figure
      title="Scoring the loop: two candidates, one decision rule"
      caption="Example candidates and scores, not real people. Each line is scored 1 to 4 from the interview and the work sample. Decision rule: an average of 3 or more, and no line scored 1."
    >
      <div ref={ref}>
        <Segmented<Cand>
          label="Candidate"
          value={cand}
          onChange={setCand}
          options={[
            { value: 'a', label: 'A: content library builder' },
            { value: 'b', label: 'B: former AE, ran certifications' },
          ]}
        />
        <div className="mt-5 space-y-2.5">
          {CRITERIA.map((c, i) => {
            const n = step > i ? scores[i] : 0
            return (
              <div key={`${cand}-${c}`} className="grid grid-cols-[minmax(0,1fr)_112px] items-center gap-3 sm:grid-cols-[minmax(0,1fr)_150px]">
                <span className="text-[13.5px] leading-snug text-ink">{c}</span>
                <div className="grid grid-cols-4 gap-1">
                  {[1, 2, 3, 4].map((d) => (
                    <span
                      key={d}
                      className={`h-5 border-2 border-ink transition-colors duration-300 ${
                        d <= n ? (n === 1 ? 'bg-peach' : n >= 3 ? 'bg-mint' : 'bg-butter') : 'bg-paper'
                      }`}
                      style={{ transitionDelay: `${d * 70}ms` }}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t-2 border-ink pt-3">
          <p className="text-sm text-ink-2">
            Total <CountUp value={total} start={inView} className="font-mono text-2xl font-bold text-ink" /> / 20
          </p>
          <span
            key={cand}
            className={`tl-stamp whitespace-normal ${hire ? 'text-stamp-green' : 'text-stamp-red'}`}
            style={stampStyle(step > CRITERIA.length, 0.3, '-4deg')}
          >
            {hire ? 'Hire' : 'No hire: work sample below the bar'}
          </span>
        </div>
      </div>
    </Figure>
  )
}
