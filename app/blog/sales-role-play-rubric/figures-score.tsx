'use client'

import { useState } from 'react'
import { CountUp, Figure, useInView } from '@/components/blog/figures'
import { CRITERIA } from './content'

// ------------------------------------------------------------------------------
// score it yourself: read an excerpt, score five criteria, compare with ours
// ------------------------------------------------------------------------------
const EXCERPT: { who: 'Rep' | 'Buyer'; text: string }[] = [
  { who: 'Rep', text: 'Thanks for taking this. I saw you’re hiring three SDRs. Is ramping them why you took the call?' },
  { who: 'Buyer', text: 'Partly. Mostly our reps stall on pricing calls.' },
  { who: 'Rep', text: 'Stall how? What happened on the last one you heard?' },
  { who: 'Buyer', text: 'The rep froze when the buyer said we were twice the price.' },
  { who: 'Rep', text: 'So it’s pricing calls, not cold calls. What does a stalled deal cost you?' },
  { who: 'Buyer', text: 'Hard to say. We already have a training vendor, though.' },
  { who: 'Rep', text: 'Sure. What would make you look at a second one?' },
  { who: 'Buyer', text: 'If it showed results inside a month.' },
  { who: 'Rep', text: 'Fair. Could we book 30 minutes next Tuesday with your sales manager to scope a one-month pilot?' },
  { who: 'Buyer', text: 'Tuesday works.' },
]

// Discovery-call weights (sum 100) and our scores, with the reason for each.
const WEIGHTS: Record<string, number> = { opening: 10, discovery: 35, listening: 20, objection: 15, next: 20 }
const OURS: Record<string, { level: number; why: string }> = {
  opening: { level: 2, why: 'A reason tied to the buyer, but no agenda and no time check.' },
  discovery: { level: 3, why: 'Two follow-ups on one problem; the buyer never puts a number on it.' },
  listening: { level: 3, why: 'An accurate summary (“pricing calls, not cold calls”), but the next question was planned anyway.' },
  objection: { level: 3, why: 'Asks what would change their mind, but never answers it or confirms it is settled.' },
  next: { level: 4, why: 'Date, owner, purpose, and the buyer agrees.' },
}
const DRILL: Record<string, string> = {
  opening: 'Open with an agenda built on what you know about the buyer',
  discovery: 'Follow up until the buyer names the cost of the problem',
  listening: 'Summarize, then change the next question because of it',
  objection: 'Ask, answer, then confirm the concern is settled',
  next: 'Close on a date, an owner and a purpose',
}

const score = (levels: Record<string, number>) =>
  CRITERIA.reduce((sum, c) => sum + ((levels[c.key] ?? 0) / 4) * WEIGHTS[c.key], 0)

export function ScoreItFigure() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [mine, setMine] = useState<Record<string, number>>({})
  const [reveal, setReveal] = useState(false)
  const [gate, setGate] = useState(false)
  const scored = CRITERIA.filter((c) => mine[c.key]).length
  const complete = scored === CRITERIA.length
  const weakest = complete ? [...CRITERIA].sort((a, b) => mine[a.key] - mine[b.key])[0] : undefined

  return (
    <Figure
      title="Score this discovery call yourself, then compare with ours"
      caption="Example excerpt and example weights for a discovery call (opening 10, discovery 35, listening 20, objection 15, next step 20). Each criterion scores its weight times level over 4. The gate fails the attempt whatever the total."
    >
      <div ref={ref} className="grid gap-5 lg:grid-cols-[1fr_1.15fr]">
        <ul className="space-y-1.5 self-start border-2 border-ink bg-paper p-4">
          {EXCERPT.map((l, i) => (
            <li
              key={l.text}
              className={`grid grid-cols-[44px_1fr] gap-2 text-[13px] leading-snug ${inView ? 'blog-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <span className="tl-mono pt-0.5 text-[9.5px] font-semibold text-ink-2">{l.who}</span>
              <span className="text-ink">{l.text}</span>
            </li>
          ))}
        </ul>
        <div>
          <ul className="space-y-3">
            {CRITERIA.map((c) => {
              const pick = mine[c.key] ?? 0
              const ours = OURS[c.key]
              return (
                <li key={c.key} className="border-2 border-ink bg-sheet p-3">
                  <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[13.5px] font-semibold text-ink">
                      {c.name} <span className="tl-mono text-[9.5px] font-normal text-ink-2">· {WEIGHTS[c.key]} pts</span>
                    </p>
                    <div role="group" aria-label={`Score ${c.name}`} className="flex gap-1">
                      {[1, 2, 3, 4].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setMine((m) => ({ ...m, [c.key]: n }))}
                          aria-pressed={pick === n}
                          className={`relative h-8 w-8 cursor-pointer border-2 border-ink font-mono text-[13px] font-bold transition-colors ${
                            pick === n ? 'bg-ink text-sheet' : 'bg-sheet text-ink hover:bg-butter'
                          } ${reveal && ours.level === n ? 'outline-[3px] outline-offset-1 outline-stamp-green' : ''}`}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                  </div>
                  <p className="mt-1.5 text-[12px] leading-snug text-ink-2">
                    {pick ? c.levels[pick - 1] : 'Pick a level from 1 to 4'}
                  </p>
                  {reveal && (
                    <p className="blog-fade-up mt-1.5 border-t border-ink/20 pt-1.5 text-[12px] leading-snug text-ink">
                      <span className="tl-mono mr-1 font-semibold text-stamp-green">Ours: {ours.level}.</span>
                      {ours.why}
                      {pick > 0 && Math.abs(pick - ours.level) > 1 && (
                        <span className="tl-mono ml-1 font-semibold text-stamp-red">More than one level apart</span>
                      )}
                    </p>
                  )}
                </li>
              )
            })}
          </ul>
          <label className="mt-3 flex cursor-pointer items-start gap-2 text-[13px] text-ink">
            <input type="checkbox" checked={gate} onChange={(e) => setGate(e.target.checked)} className="mt-0.5 accent-[var(--color-ink)]" />
            Gate: the rep made a claim the product cannot back up
          </label>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-2 border-ink bg-paper p-3">
            <div>
              <p className="tl-mono text-[10px] text-ink-2">Your score ({scored} of 5 scored)</p>
              <p className="font-mono text-ink">
                <CountUp value={score(mine)} start={inView} className="text-3xl font-bold" /> / 100
              </p>
            </div>
            {gate ? (
              <span className="tl-stamp text-stamp-red" style={{ animation: 'tl-stamp 0.32s cubic-bezier(0.3, 1.6, 0.6, 1) forwards' }}>
                Fail: gate
              </span>
            ) : (
              <button type="button" onClick={() => setReveal((r) => !r)} className="tl-btn tl-btn-sm bg-butter">
                {reveal ? 'Hide our scores' : 'Show our scores'}
              </button>
            )}
          </div>
          {weakest && !gate && (
            <p className="blog-fade-up mt-3 text-[13px] text-ink">
              <span className="tl-mono mr-1 font-semibold">Next drill:</span>
              {DRILL[weakest.key]}
              {reveal && <span className="text-ink-2"> (our scores total {Math.round(score(Object.fromEntries(CRITERIA.map((c) => [c.key, OURS[c.key].level]))))})</span>}
            </p>
          )}
        </div>
      </div>
    </Figure>
  )
}
