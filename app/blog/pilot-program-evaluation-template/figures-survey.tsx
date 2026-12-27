'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { hlStyle, printStyle, stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// survey questions: opinion versions vs evidence versions
// ------------------------------------------------------------------------------
type Mode = 'opinion' | 'evidence'

type Question = {
  who: string
  opinion: string
  // the evidence version is split so the time frame or anchor can be highlighted
  evidence: [string, string, string]
  tells: string
}

const QUESTIONS: Question[] = [
  {
    who: 'Rep',
    opinion: 'How satisfied were you with the practice tool?',
    evidence: ['', 'In the last 7 days,', ' did you practice before a real call? Which call?'],
    tells: 'Whether practice is tied to real work',
  },
  {
    who: 'Rep',
    opinion: 'Was the AI buyer realistic?',
    evidence: ['Name one moment the AI reacted like a real buyer, and ', 'one moment it did not.', ''],
    tells: 'Where realism breaks, in words you can fix',
  },
  {
    who: 'Rep',
    opinion: 'Would you recommend it to a colleague?',
    evidence: ['', 'If we removed it tomorrow,', ' what would you do instead before a hard call?'],
    tells: 'What it replaces, if anything',
  },
  {
    who: 'Manager',
    opinion: 'Do you think your reps improved?',
    evidence: ['Play two recordings of the same rep, ', 'week 1 and week 4.', ' What changed?'],
    tells: 'A change you can hear, not a feeling',
  },
  {
    who: 'Admin',
    opinion: 'Was setup easy?',
    evidence: ['How many hours did setup and weekly admin take, ', 'week by week?', ''],
    tells: 'The cost the license price leaves out',
  },
]

const ROT = ['-5deg', '4deg', '-3deg', '5deg', '-4deg']

export function QuestionRewrite() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [mode, setMode] = useState<Mode>('opinion')
  const live = useReplay(inView, mode)
  const evidence = mode === 'evidence'

  return (
    <Figure
      title="Rewrite the survey: from opinions to answers you can check"
      caption="Example questions written for this post. The evidence versions name a time frame or a specific moment, so two people answering honestly cannot both say “fine.”"
      source="Kirkpatrick Partners on measuring relevance, confidence and commitment rather than satisfaction alone (read December 2026)."
    >
      <div ref={ref}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Mode>
            label="Question version"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'opinion', label: 'Opinion version' },
              { value: 'evidence', label: 'Evidence version' },
            ]}
          />
          <p className="text-xs text-ink-2">Flip it to rewrite all five</p>
        </div>
        <ul className="space-y-2.5">
          {QUESTIONS.map((q, i) => (
            <li
              key={q.opinion}
              className={`relative border-2 border-ink p-3 pr-24 transition-colors duration-300 sm:pr-32 ${evidence ? 'bg-sheet' : 'bg-paper'}`}
            >
              <p className="tl-mono text-[10px] font-semibold text-ink-2">{q.who}</p>
              <p className="mt-0.5 text-[14px] leading-snug text-ink" style={printStyle(live, 0.05 + i * 0.18)}>
                {evidence ? (
                  <>
                    {q.evidence[0]}
                    <span className="tl-mark" style={hlStyle(live, 1.1 + i * 0.18)}>
                      {q.evidence[1]}
                    </span>
                    {q.evidence[2]}
                  </>
                ) : (
                  q.opinion
                )}
              </p>
              {evidence && <p className="mt-1 text-[12px] text-ink-2">Tells you: {q.tells}</p>}
              <span
                className={`tl-stamp absolute right-2 top-3 text-[0.6rem] ${evidence ? 'text-stamp-green' : 'text-stamp-red'}`}
                style={stampStyle(live, 0.9 + i * 0.18, ROT[i])}
              >
                {evidence ? 'Evidence' : 'Opinion'}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Figure>
  )
}
