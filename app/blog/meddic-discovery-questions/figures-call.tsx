'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { LETTERS, type LetterKey } from './content'
import { useStepper } from './fx'

// ------------------------------------------------------------------------------
// one 30-minute call, twelve questions: front-loaded or spread out
// ------------------------------------------------------------------------------
type Pattern = 'front' | 'spread'
const CALL_MIN = 30
const ASKED = ['I', 'I', 'M', 'M', 'D', 'D', 'C', 'C', 'E', 'D', 'I', 'M']
const AT: Record<Pattern, number[]> = {
  front: [1, 1.7, 2.4, 3.1, 3.8, 4.5, 5.2, 5.9, 6.6, 7.3, 8, 8.7],
  spread: [1.5, 3.5, 6, 8.5, 10.5, 13, 15.5, 18, 20.5, 23, 25.5, 28],
}

function longestGap(at: number[]) {
  const marks = [0, ...at, CALL_MIN]
  return Math.max(...marks.slice(1).map((m, i) => m - marks[i]))
}

export function SpreadVsFrontload() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [mode, setMode] = useState<Pattern>('front')
  const at = AT[mode]
  const step = useStepper(inView, at.length, 140, mode)
  const early = at.filter((m) => m < 10).length
  const last = at[at.length - 1]

  return (
    <Figure
      title="Twelve questions in a 30-minute call: front-loaded or spread out"
      caption="Illustrative timelines: each pin is one question; on wider screens it is labeled with the letter it covers. The pattern is Gong Labs’ finding from over 519,000 recorded B2B calls: average reps front-load their questions like a checklist, top reps spread them through the call."
      source="Gong Labs, “Data driven tips to mastering sales discovery calls” (read December 2026)."
    >
      <div ref={ref}>
        <div className="mb-5">
          <Segmented<Pattern>
            label="Question pattern"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'front', label: 'Average rep: front-loaded' },
              { value: 'spread', label: 'Top rep: spread out' },
            ]}
          />
        </div>

        <div className="relative mt-8 h-14 border-2 border-ink bg-sheet">
          <div className="absolute inset-y-0 left-0 w-1/3 border-r-2 border-dashed border-ink/40 bg-sky-soft" />
          {mode === 'front' && (
            <div
              className="absolute inset-y-0 right-0 flex items-center justify-center border-l-2 border-ink bg-peach transition-opacity duration-500"
              style={{ left: `${(last / CALL_MIN) * 100}%`, opacity: step >= at.length ? 1 : 0 }}
            >
              <p className="tl-mono px-2 text-center text-[10px] font-bold text-ink sm:text-[11px]">
                Rep pitches, {Math.round(CALL_MIN - last)} minutes, no questions
              </p>
            </div>
          )}
          {at.map((m, i) => (
            <div
              key={`${mode}-${i}`}
              className="absolute bottom-0 top-0 transition-[opacity,transform] duration-300"
              style={{ left: `${(m / CALL_MIN) * 100}%`, opacity: step > i ? 1 : 0, transform: step > i ? 'none' : 'translateY(-10px)' }}
            >
              <div className="h-full w-[3px] -translate-x-1/2 bg-ink" />
              <span className="absolute -top-6 left-0 hidden -translate-x-1/2 border-2 border-ink bg-butter px-1 font-mono text-[9.5px] font-bold text-ink sm:block">
                {ASKED[i]}
              </span>
            </div>
          ))}
        </div>
        <div className="relative mt-1 h-4">
          {[0, 5, 10, 15, 20, 25, 30].map((m) => (
            <span
              key={m}
              className="absolute -translate-x-1/2 font-mono text-[10px] text-ink-2"
              style={{ left: `${(m / CALL_MIN) * 100}%` }}
            >
              {m}
            </span>
          ))}
        </div>

        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          <div className="border-2 border-ink bg-paper p-3">
            <p className="tl-mono text-[10px] font-bold text-ink-2">Questions in the first 10 minutes</p>
            <p className="font-mono text-[22px] font-bold text-ink">
              <CountUp value={early} start={inView} /> of 12
            </p>
          </div>
          <div className="border-2 border-ink bg-paper p-3">
            <p className="tl-mono text-[10px] font-bold text-ink-2">Longest stretch with no question</p>
            <p className="font-mono text-[22px] font-bold text-ink">
              <CountUp value={longestGap(at)} start={inView} format={(n) => `${n.toFixed(1)} min`} />
            </p>
          </div>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// who can answer which letter: 13 people inside the buyer, 9 outside
// ------------------------------------------------------------------------------
type Person = { role: string; outside?: boolean; letters: LetterKey[] }

const PEOPLE: Person[] = [
  { role: 'Owner', letters: ['E', 'DP', 'CO'] },
  { role: 'CFO', letters: ['M', 'E', 'DP'] },
  { role: 'Controller', letters: ['M', 'P'] },
  { role: 'Ops manager', letters: ['M', 'DC', 'DP', 'I', 'C', 'CO'] },
  { role: 'Service manager', letters: ['M', 'I', 'C'] },
  { role: 'Dispatch lead', letters: ['DC', 'I', 'C', 'CO'] },
  { role: 'Dispatcher', letters: ['DC', 'I'] },
  { role: 'Senior tech', letters: ['DC', 'I'] },
  { role: 'Field tech', letters: ['I'] },
  { role: 'IT admin', letters: ['DC', 'P'] },
  { role: 'HR manager', letters: ['I'] },
  { role: 'Office manager', letters: ['DP', 'P'] },
  { role: 'Purchasing lead', letters: ['DP', 'P'] },
  { role: 'Outside accountant', outside: true, letters: ['M'] },
  { role: 'Lawyer', outside: true, letters: ['DP', 'P'] },
  { role: 'IT contractor', outside: true, letters: ['DC'] },
  { role: 'Insurance broker', outside: true, letters: ['P'] },
  { role: 'Peer contractor', outside: true, letters: ['DC', 'CO'] },
  { role: 'Trade group', outside: true, letters: ['DC'] },
  { role: 'Review sites', outside: true, letters: ['DC'] },
  { role: 'Software reseller', outside: true, letters: ['CO'] },
  { role: 'Consultant', outside: true, letters: ['CO'] },
]

const CONTACT = 'Ops manager'

export function WhoCanAnswer() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const [key, setKey] = useState<LetterKey>('E')
  const can = (p: Person) => p.letters.includes(key)
  const count = PEOPLE.filter(can).length
  const contactCan = PEOPLE.some((p) => p.role === CONTACT && can(p))
  const groups = [
    { title: 'Inside the buyer: 13', people: PEOPLE.filter((p) => !p.outside) },
    { title: 'Outside influencers: 9', people: PEOPLE.filter((p) => p.outside) },
  ]

  return (
    <Figure
      title="Pick a letter: who in a 22-person buying group can actually answer it?"
      caption="The head count is Forrester’s average for a B2B purchase (13 internal stakeholders, 9 external influencers). The roles, and which letters each can answer, are an example for the made-up HVAC deal."
      source="Forrester, The State Of Business Buying, 2026, press release of January 21, 2026 (read December 2026)."
    >
      <div ref={ref}>
        <div className="mb-4">
          <Segmented<LetterKey>
            label="MEDDPICC letter"
            value={key}
            onChange={setKey}
            options={LETTERS.map((l) => ({ value: l.key, label: l.name }))}
          />
        </div>
        <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-ink-2">
          <p>
            <CountUp value={count} start={inView} className="font-mono text-lg font-bold text-ink" /> of 22 can answer
          </p>
          <p>
            Your contact, the ops manager:{' '}
            <span className={`font-mono font-bold uppercase ${contactCan ? 'text-stamp-green' : 'text-stamp-red'}`}>
              {contactCan ? 'can answer' : 'cannot answer'}
            </span>
          </p>
        </div>
        <div className="space-y-4">
          {groups.map((g) => (
            <div key={g.title}>
              <p className="tl-mono mb-2 text-[10.5px] font-bold text-ink-2">{g.title}</p>
              <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-5">
                {g.people.map((p, i) => (
                  <div key={p.role} className={inView ? 'blog-fade-up' : 'opacity-0'} style={{ animationDelay: `${i * 45}ms` }}>
                    <div
                      className={`h-full border-2 border-ink px-2 py-2 text-[11.5px] leading-tight text-ink transition-[opacity,background-color,scale] duration-300 ${
                        p.outside ? 'border-dashed' : ''
                      } ${can(p) ? 'bg-butter opacity-100' : 'scale-95 bg-paper opacity-50'} ${
                        p.role === CONTACT ? 'shadow-[3px_3px_0_var(--color-ink)]' : ''
                      }`}
                    >
                      {p.role}
                      {p.role === CONTACT && <span className="tl-mono mt-0.5 block text-[8.5px] font-bold text-ink-2">Your contact</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Figure>
  )
}
