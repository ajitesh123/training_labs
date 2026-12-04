'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// the same certificate on two resumes, answered two ways
// ------------------------------------------------------------------------------
type Version = 'badge' | 'skill'
type Piece = { text: string; mark?: string }
type Answer = { pieces: Piece[]; notes: { text: string; good: boolean }[]; stamp: string }

const ANSWERS: Record<Version, Answer> = {
  badge: {
    pieces: [
      { text: 'It’s an inbound sales certification. It covers the buyer’s journey, exploratory calls and presentations. ' },
      { text: 'I passed first time', mark: 'bg-peach' },
      { text: ' and I’m planning to take two more this quarter.' },
    ],
    notes: [
      { text: 'A skill I can picture', good: false },
      { text: 'Something they changed', good: false },
      { text: 'Proof I can check', good: false },
    ],
    stamp: 'Nice badge',
  },
  skill: {
    pieces: [
      { text: 'It taught me to ' },
      { text: 'ask about the goal before the problem', mark: 'bg-butter' },
      { text: '. I used to open with product questions. So ' },
      { text: 'I recorded ten practice calls', mark: 'bg-sky' },
      { text: ' until that stuck. ' },
      { text: 'Want to run one now? You be the buyer.', mark: 'bg-mint' },
    ],
    notes: [
      { text: 'A skill I can picture', good: true },
      { text: 'Something they changed', good: true },
      { text: 'Proof I can check', good: true },
    ],
    stamp: 'Let’s hear it',
  },
}

export function InterviewAnswers() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [version, setVersion] = useState<Version>('badge')
  const live = useReplay(inView, version)
  const a = ANSWERS[version]
  const marks = a.pieces.filter((p) => p.mark)

  return (
    <Figure
      title="“I see you’re certified. What did it change?”"
      caption="Example answers written for this post. Both candidates hold the same free certificate."
    >
      <div ref={ref}>
        <div className="mb-5">
          <Segmented<Version>
            label="Candidate answer"
            value={version}
            onChange={setVersion}
            options={[
              { value: 'badge', label: 'Talks about the badge' },
              { value: 'skill', label: 'Talks about the skill' },
            ]}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-[1.4fr_1fr]">
          <div className="border-2 border-ink bg-paper p-4">
            <p className="tl-mono mb-2 text-[9.5px] text-ink-2">Candidate</p>
            <p className="min-h-[150px] text-[16px] leading-[1.75] text-ink md:min-h-[170px]">
              {a.pieces.map((p) => (
                <span
                  key={`${version}-${p.text}`}
                  className={
                    p.mark
                      ? `box-decoration-clone px-0.5 transition-colors duration-500 motion-reduce:transition-none ${live ? p.mark : 'bg-transparent'}`
                      : undefined
                  }
                  style={p.mark ? { transitionDelay: live ? `${250 + marks.indexOf(p) * 450}ms` : '0ms' } : undefined}
                >
                  {p.text}
                </span>
              ))}
            </p>
          </div>

          <div className="flex flex-col border-2 border-ink bg-sheet p-4">
            <p className="tl-mono mb-3 border-b-2 border-ink pb-2 text-[10.5px] font-semibold text-ink">Hiring manager’s notes</p>
            <ul className="space-y-2.5">
              {a.notes.map((n, i) => (
                <li
                  key={`${version}-${n.text}`}
                  className={`flex items-center gap-2.5 text-[14px] text-ink transition-all duration-300 motion-reduce:transition-none ${
                    live ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'
                  }`}
                  style={{ transitionDelay: live ? `${500 + i * 450}ms` : '0ms' }}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center border-2 border-ink font-mono text-xs font-bold ${
                      n.good ? 'bg-mint text-ink' : 'bg-sheet text-stamp-red'
                    }`}
                  >
                    {n.good ? '✓' : '✗'}
                  </span>
                  {n.text}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex justify-end pt-5">
              <span
                key={version}
                className={`tl-stamp text-[11px] ${version === 'skill' ? 'text-stamp-green' : 'text-stamp-red'}`}
                style={stampStyle(live, 1.9, version === 'skill' ? '-5deg' : '4deg')}
              >
                {a.stamp}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Figure>
  )
}
