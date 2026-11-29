'use client'

import { CountUp, useInView } from '@/components/blog/figures'
import { CRITERIA, LEVEL_NAMES } from './content'
import { stampStyle, useDelayed } from './fx'

// ------------------------------------------------------------------------------
// hero: a practice call prints in, then the rubric scores it row by row
// ------------------------------------------------------------------------------
type Line = { who: 'Rep' | 'Buyer'; text: string; mark?: boolean }

const LINES: Line[] = [
  { who: 'Rep', text: 'I’d like to hear how renewals work for you today, then show one idea. Still have 20 minutes?' },
  { who: 'Buyer', text: 'Sure. Renewals are a mess, honestly.' },
  { who: 'Rep', text: 'A mess how? What happened on the last one?' },
  { who: 'Buyer', text: 'Also, your price is way above what we pay now.' },
  { who: 'Rep', text: 'I can take 15% off if you sign this month.', mark: true },
  { who: 'Rep', text: 'Can we book Thursday at 2 to walk your ops lead through it?' },
]

// Example scores for the call above, one per criterion, on the 1 to 4 scale.
const SCORES = [3, 2, 3, 1, 3]
const FILL = ['bg-peach', 'bg-butter', 'bg-sky', 'bg-mint']

const LINE_GAP = 0.4
const SCORE_AT = LINES.length * LINE_GAP + 0.4
const ROW_GAP = 0.45
const DONE_AT = SCORE_AT + CRITERIA.length * ROW_GAP + 0.3

export function RubricScoringHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  // On phones the rubric sits below the transcript, so it waits until it is seen.
  const card = useInView<HTMLDivElement>(0.4)
  const play = inView && card.inView
  const done = useDelayed(play, DONE_AT * 1000)
  const total = SCORES.reduce((a, b) => a + b, 0)

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-4 pb-6 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-8"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ One practice call, scored against five criteria ]</p>
        <p className="tl-mono text-[10.5px] text-ink-2">Example call and scores</p>
      </div>
      <div className="grid gap-5 md:grid-cols-[1fr_1.05fr]">
        <div className="border-2 border-ink bg-paper p-4">
          <p className="tl-mono mb-3 border-b-2 border-ink pb-2 text-[11px] font-semibold text-ink">Transcript</p>
          <ul className="space-y-2">
            {LINES.map((l, i) => (
              <li
                key={l.text}
                className={`grid grid-cols-[46px_1fr] gap-2 ${inView ? 'blog-fade-up' : 'opacity-0'}`}
                style={{ animationDelay: `${0.2 + i * LINE_GAP}s` }}
              >
                <span className="tl-mono pt-0.5 text-[10px] font-semibold text-ink-2">{l.who}</span>
                <span
                  className={`text-[13.5px] leading-snug text-ink ${l.mark ? 'tl-mark' : ''}`}
                  style={l.mark && play ? { animation: `tl-hl 0.55s ${SCORE_AT + 3 * ROW_GAP}s ease-out forwards` } : undefined}
                >
                  {l.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div ref={card.ref} className="flex flex-col border-2 border-ink bg-paper p-4">
          <div className="mb-3 flex items-baseline justify-between border-b-2 border-ink pb-2">
            <p className="tl-mono text-[11px] font-semibold text-ink">Rubric</p>
            <p className="tl-mono text-[9.5px] text-ink-2">1 to 4</p>
          </div>
          <ul className="mb-4 space-y-2.5">
            {CRITERIA.map((c, r) => (
              <li key={c.key} className="grid grid-cols-[1fr_auto] items-center gap-3">
                <span className="text-[13px] leading-tight text-ink">
                  {c.name}
                  <span className="tl-mono block text-[9.5px] text-ink-2">{play ? LEVEL_NAMES[SCORES[r] - 1] : ' '}</span>
                </span>
                <span className="flex gap-1" aria-label={`${c.name}: ${SCORES[r]} of 4`}>
                  {[0, 1, 2, 3].map((cell) => (
                    <span
                      key={cell}
                      className={`h-5 w-5 border-2 border-ink transition-colors duration-200 motion-reduce:transition-none sm:h-6 sm:w-6 ${
                        play && cell < SCORES[r] ? FILL[SCORES[r] - 1] : 'bg-sheet'
                      }`}
                      style={{ transitionDelay: play ? `${SCORE_AT + r * ROW_GAP + cell * 0.1}s` : '0s' }}
                    />
                  ))}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap items-end justify-between gap-3 border-t-2 border-ink pt-3">
            <p className="text-sm text-ink-2">
              <CountUp value={total} start={done} className="font-mono text-3xl font-bold text-ink" />
              <span className="font-mono text-ink"> / 20</span>
            </p>
            <span className="tl-stamp text-stamp-red" style={stampStyle(done, 0.35, '-5deg')}>
              Next drill: objections
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
