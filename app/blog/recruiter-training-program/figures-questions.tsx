'use client'

import { useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { stampStyle } from './fx'

// ------------------------------------------------------------------------------
// ask it or drop it: eight screening questions, one at a time
// ------------------------------------------------------------------------------
type Verdict = 'ask' | 'drop'
type Card = { q: string; verdict: Verdict; instead?: string; why: string }

const CARDS: Card[] = [
  {
    q: '“Do you have kids? The hours can run late.”',
    verdict: 'drop',
    instead: '“The job has two late evenings a month. Does that work for you?”',
    why: 'EEOC: questions about children or child care can be seen as evidence of intent to discriminate.',
  },
  {
    q: '“Walk me through a renewal you nearly lost. What did you do first?”',
    verdict: 'ask',
    why: 'It is about the work, and every candidate can get the same question.',
  },
  {
    q: '“What are you making right now?”',
    verdict: 'drop',
    instead: '“The range is $78,000 to $92,000. Where would you need to be to say yes?”',
    why: 'Barred in California and New York, and the EU’s pay transparency directive bans it too. Both states let you ask what someone expects.',
  },
  {
    q: '“Are you a US citizen?”',
    verdict: 'drop',
    instead: '“Everyone we hire has to show proof they can work in the US. Is that a problem?”',
    why: 'EEOC: most employers should not ask about citizenship before an offer.',
  },
  {
    q: '“What would make you turn this job down?”',
    verdict: 'ask',
    why: 'Best asked in week one, when the answer can still change the offer.',
  },
  {
    q: '“Any health issues we should know about?”',
    verdict: 'drop',
    instead: '“The job means two flights a month. Can you do that, with or without an accommodation?”',
    why: 'EEOC: no disability-related questions until there is a conditional offer.',
  },
  {
    q: '“Which holidays do you celebrate?”',
    verdict: 'drop',
    instead: '“We staff the desk on two Saturdays in December. Can you work that schedule?”',
    why: 'EEOC: avoid questions about religion, days of worship and religious holidays.',
  },
  {
    q: '“What year did you finish high school?”',
    verdict: 'drop',
    instead: '“Do you hold the license this job needs?”',
    why: 'It reveals age. Ohio’s civil rights agency lists it as an illegal question in that state.',
  },
]

export function AskOrDrop() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [at, setAt] = useState(0)
  const [picks, setPicks] = useState<Verdict[]>([])
  const finished = at >= CARDS.length
  const right = picks.filter((p, i) => p === CARDS[i].verdict).length

  const answer = (v: Verdict) => setPicks([...picks, v])
  const restart = () => {
    setAt(0)
    setPicks([])
  }

  return (
    <Figure
      title="Ask it or drop it? Eight questions a new recruiter will be tempted to ask"
      caption="Training material, not legal advice. Rules differ by state, city and country, so have counsel read your question list."
      source="EEOC pre-employment inquiry pages; California Labor Code 432.3; New York Labor Law 194-a; European Commission; Ohio Civil Rights Commission, all read December 2026."
    >
      <div ref={ref}>
        <ol aria-label="Progress" className="mb-5 grid grid-cols-8 gap-1.5">
          {CARDS.map((c, i) => {
            const p = picks[i]
            return (
              <li
                key={c.q}
                className={`h-3 border-2 border-ink transition-colors duration-300 ${
                  p ? (p === c.verdict ? 'bg-mint' : 'bg-peach') : i === at ? 'bg-butter' : 'bg-paper'
                }`}
              >
                <span className="sr-only">{p ? (p === c.verdict ? 'Right' : 'Wrong') : 'Not answered'}</span>
              </li>
            )
          })}
        </ol>
        {finished ? (
          <Result right={right} onRestart={restart} />
        ) : (
          <QuestionCard
            key={at}
            card={CARDS[at]}
            index={at}
            on={inView}
            pick={picks[at]}
            onPick={answer}
            onNext={() => setAt(at + 1)}
          />
        )}
      </div>
    </Figure>
  )
}

type QuestionCardProps = {
  card: Card
  index: number
  on: boolean
  pick: Verdict | undefined
  onPick: (v: Verdict) => void
  onNext: () => void
}

function QuestionCard({ card, index, on, pick, onPick, onNext }: QuestionCardProps) {
  const ok = pick === card.verdict
  const last = index === CARDS.length - 1
  return (
    <div className="sm:min-h-[300px]">
      <div
        className={`relative border-2 border-ink bg-butter px-4 pb-5 pt-4 shadow-[5px_5px_0_var(--color-ink)] sm:px-6 ${
          on ? 'motion-safe:animate-[tl-pop_0.45s_ease-out_both]' : 'opacity-0'
        }`}
      >
        <p className="tl-mono text-[10px] font-semibold text-ink-2">
          Question {index + 1} of {CARDS.length}
        </p>
        <p className="mt-2 text-[19px] font-semibold leading-snug text-ink sm:text-[22px]">{card.q}</p>
        <div className="mt-4 flex min-h-[44px] flex-wrap items-center gap-3">
          {pick ? (
            <span
              className={`tl-stamp whitespace-normal bg-sheet ${ok ? 'text-stamp-green' : 'text-stamp-red'}`}
              style={{ ...stampStyle(true, 0, '-3deg'), mixBlendMode: 'normal' }}
            >
              {ok ? 'Right: ' : 'Look again: '}
              {card.verdict === 'ask' ? 'ask it' : 'drop it'}
            </span>
          ) : (
            <>
              <button type="button" onClick={() => onPick('ask')} className="tl-btn tl-btn-sm cursor-pointer bg-mint">
                Ask it
              </button>
              <button type="button" onClick={() => onPick('drop')} className="tl-btn tl-btn-sm cursor-pointer bg-peach">
                Drop it
              </button>
            </>
          )}
        </div>
      </div>
      {!pick && (
        <div className="mt-5 hidden gap-3 sm:grid">
          <p className="border-2 border-dashed border-ink/40 p-3.5 pb-9 text-[14px] text-ink-2">
            Answer first. The reason lands here, with a safer way to ask if there is one.
          </p>
        </div>
      )}
      {pick && (
        <div className="mt-5 grid gap-3 motion-safe:animate-[tl-pop_0.4s_0.25s_ease-out_both]">
          {card.instead && (
            <div className="border-2 border-ink bg-mint p-3.5">
              <p className="tl-mono mb-1 text-[10px] font-semibold text-ink-2">Ask this instead</p>
              <p className="text-[15.5px] font-semibold leading-snug text-ink">{card.instead}</p>
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="max-w-[460px] text-[13.5px] leading-snug text-ink-2">{card.why}</p>
            <button type="button" onClick={onNext} className="tl-btn tl-btn-sm cursor-pointer">
              {last ? 'See the score' : 'Next question'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function Result({ right, onRestart }: { right: number; onRestart: () => void }) {
  const pass = right === CARDS.length
  return (
    <div className="flex flex-col items-center gap-4 border-2 border-ink bg-paper px-5 py-8 text-center sm:min-h-[318px] sm:justify-center">
      <p className="font-mono text-[44px] font-bold leading-none text-ink">
        {right} / {CARDS.length}
      </p>
      <span className={`tl-stamp ${pass ? 'text-stamp-green' : 'text-stamp-red'}`} style={stampStyle(true, 0.2, '-4deg')}>
        {pass ? 'Cleared for calls' : 'Not on the phone yet'}
      </span>
      <p className="max-w-sm text-[14px] leading-snug text-ink-2">
        The pass mark here is eight out of eight. One wrong question on a recorded call can become someone’s evidence.
      </p>
      <button type="button" onClick={onRestart} className="tl-btn tl-btn-sm cursor-pointer bg-butter">
        Try again
      </button>
    </div>
  )
}
