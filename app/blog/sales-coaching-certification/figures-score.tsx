'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// one coaching conversation, two managers, scored line by line as it plays
// ------------------------------------------------------------------------------
type Version = 'tell' | 'coach'
type Turn = { who: 'Manager' | 'Rep'; text: string }

const CHECKS = [
  'The rep speaks first',
  'One thing, not a list',
  'Points to a moment in the call',
  'The rep says the new move',
  'Practice and a date to check',
]

// For each check: the turn index where it is decided, and whether it passes.
const SCRIPTS: Record<Version, { turns: Turn[]; marks: { at: number; pass: boolean }[] }> = {
  tell: {
    turns: [
      { who: 'Manager', text: 'Okay, a few things. Your opener ran long, you never confirmed budget, and you talked fast.' },
      { who: 'Rep', text: 'Okay.' },
      { who: 'Manager', text: 'And at 14:20, when they mentioned Acme, you just kept going.' },
      { who: 'Rep', text: 'Yeah, I saw that.' },
      { who: 'Manager', text: 'Just be more curious next time. Good effort overall.' },
    ],
    marks: [
      { at: 0, pass: false },
      { at: 0, pass: false },
      { at: 2, pass: true },
      { at: 4, pass: false },
      { at: 4, pass: false },
    ],
  },
  coach: {
    turns: [
      { who: 'Manager', text: 'Before I say anything: how do you think it went?' },
      { who: 'Rep', text: 'Fine, they liked the demo. Not sure why they went quiet at the end.' },
      { who: 'Manager', text: 'Let’s play 14:20, where they mention Acme. That’s the one moment I’d work on this week.' },
      { who: 'Rep', text: 'I just kept going. Next time I’d ask what they like about Acme, and what would make them switch.' },
      { who: 'Manager', text: 'Good. Run that moment three times before Thursday. Friday we’ll listen to your next live one together.' },
    ],
    marks: [
      { at: 0, pass: true },
      { at: 2, pass: true },
      { at: 2, pass: true },
      { at: 3, pass: true },
      { at: 4, pass: true },
    ],
  },
}

export function CoachingScorecard() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [version, setVersion] = useState<Version>('coach')
  const script = SCRIPTS[version]
  const shown = useStepper(inView, script.turns.length, 1300, version)
  const score = script.marks.filter((m, i) => m.pass && shown > script.marks[i].at).length
  const done = shown >= script.turns.length

  return (
    <Figure
      title="Score the coaching, not the rep"
      caption="An invented debrief after a discovery call where the buyer mentioned a competitor. The five checks are our suggestion for an in-house rubric; ICF assessors use their own Core Competencies."
    >
      <div ref={ref}>
        <Segmented<Version>
          label="Manager"
          value={version}
          onChange={setVersion}
          options={[
            { value: 'tell', label: 'Manager tells' },
            { value: 'coach', label: 'Manager coaches' },
          ]}
        />
        <div className="mt-4 grid gap-4 md:grid-cols-[1.25fr_1fr]">
          {/* Phones show the latest turns in a fixed window, chat style, so the sheet stays in view below. */}
          <div className="flex h-[300px] flex-col justify-end gap-2 overflow-hidden md:h-auto md:justify-start">
            {script.turns.map((t, i) => (
              <div
                key={`${version}-${i}`}
                className={`shrink-0 border-2 border-ink px-3 py-2 transition-opacity duration-300 ${t.who === 'Manager' ? 'mr-6 bg-sky-soft' : 'ml-6 bg-sheet'} ${
                  i < shown ? 'blog-fade-up' : 'hidden md:block md:opacity-0'
                }`}
              >
                <p className="tl-mono text-[9.5px] font-semibold text-ink-2">{t.who}</p>
                <p className="text-[14.5px] leading-snug text-ink">{t.text}</p>
              </div>
            ))}
          </div>
          <div className="border-2 border-ink bg-paper p-3">
            <p className="tl-mono mb-2 text-[10.5px] font-semibold text-ink-2">Assessor’s sheet</p>
            <ul className="space-y-2">
              {CHECKS.map((c, i) => {
                const m = script.marks[i]
                const decided = shown > m.at
                return (
                  <li key={c} className="flex min-h-[34px] items-center justify-between gap-2 border-b border-ink/15 pb-2 last:border-b-0">
                    <span className="text-[13.5px] leading-tight text-ink">{c}</span>
                    <span
                      key={`${version}-${i}`}
                      className={`tl-stamp shrink-0 bg-sheet px-1.5 py-1 text-[10px] ${m.pass ? 'text-stamp-green' : 'text-stamp-red'}`}
                      style={{ ...stampStyle(decided, 0.15, m.pass ? '4deg' : '-4deg'), mixBlendMode: 'normal' }}
                    >
                      {m.pass ? 'Yes' : 'No'}
                    </span>
                  </li>
                )
              })}
            </ul>
            <p className="mt-3 border-t-2 border-ink pt-2 font-mono text-[15px] font-bold text-ink">
              {score} of {CHECKS.length}
              <span className={`ml-2 text-[12px] font-semibold transition-opacity duration-300 ${done ? 'opacity-100' : 'opacity-0'}`}>
                {score === CHECKS.length ? 'Certify' : 'Not yet'}
              </span>
            </p>
          </div>
        </div>
      </div>
    </Figure>
  )
}
