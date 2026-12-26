'use client'

import { useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { SRC } from './content'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// the mitigation ladder: the same worry from a hint up to a command
// ------------------------------------------------------------------------------
type Rung = { id: string; name: string; line: string; note: string; stamp?: string; study?: boolean }

// top = most direct; classes from Fischer and Orasanu (1999), lines written for this post
const RUNGS: Rung[] = [
  { id: 'command', name: 'Command', study: true, line: '“Change the order to 25.”', note: 'Captains’ usual choice: 47% of their requests in low-risk incidents, 63% in high-risk ones.' },
  {
    id: 'obligation',
    name: 'Obligation statement',
    study: true,
    line: '“I think we need to confirm this dose before it’s given.”',
    note: 'Captains and first officers rated it more effective than a command, even at high risk. First officers’ use rose from 4% to 16% as risk rose.',
    stamp: 'Rated most effective',
  },
  { id: 'suggestion', name: 'Suggestion', line: '“Let’s double-check the dose together.”', note: 'Proposes an action for both of you, so nobody loses face.' },
  { id: 'query', name: 'Query', line: '“Did you want 250 for him?”', note: 'Leaves the decision with the listener, who can answer “yes” without looking.' },
  { id: 'preference', name: 'Preference', line: '“I think it would be wise to look at the dose again.”', note: 'Names an action but no one to do it.' },
  {
    id: 'hint',
    name: 'Hint',
    study: true,
    line: '“His pressure’s been running low today.”',
    note: 'Names a problem and no action. First officers’ most common way to get a captain to act, even in high-risk incidents.',
    stamp: 'Most used by juniors',
  },
]

const CLIMB = [...RUNGS].reverse().map((r) => r.id).slice(0, 5)

export function MitigationLadder() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const step = useStepper(inView, CLIMB.length, 750, 'climb')
  const [picked, setPicked] = useState<string | null>(null)
  const active = picked ?? CLIMB[Math.max(step - 1, 0)]
  const rung = RUNGS.find((r) => r.id === active) ?? RUNGS[5]

  return (
    <Figure
      title="The same worry about a dose, from a hint up to a command"
      caption="Six request types from a study of 157 US airline pilots; the nurse lines are examples written for this post. Tap a rung to read what the study found."
      source={
        <>
          Fischer and Orasanu, <a className="underline" href={SRC.fischer} target="_blank" rel="noopener noreferrer">Cultural Diversity and Crew Communication</a>, 50th International Astronautical Congress, October 1999.
        </>
      }
    >
      <div ref={ref} className="grid gap-4 md:grid-cols-[1.25fr_1fr]">
        <div className="flex gap-2">
          <div className="flex w-5 shrink-0 flex-col items-center justify-between py-1">
            <span className="tl-mono text-[9px] font-bold text-ink-2 [writing-mode:vertical-rl]">More direct</span>
            <span className="w-0.5 flex-1 bg-ink" />
            <span className="tl-mono text-[9px] font-bold text-ink-2 [writing-mode:vertical-rl]">Less direct</span>
          </div>
          <div className="flex-1 space-y-1.5">
            {RUNGS.map((r) => {
              const lit = r.id === active
              const climbed = !picked && CLIMB.indexOf(r.id) > -1 && CLIMB.indexOf(r.id) < step
              return (
                <button
                  type="button"
                  key={r.id}
                  onClick={() => setPicked(r.id)}
                  aria-pressed={lit}
                  className={`block w-full cursor-pointer border-2 border-ink px-2.5 py-1.5 text-left transition-all duration-300 ${
                    lit ? 'bg-butter shadow-[4px_4px_0_var(--color-ink)]' : climbed ? 'bg-sky-soft' : 'bg-sheet hover:bg-paper'
                  }`}
                >
                  <span className="tl-mono block text-[10px] font-bold text-ink-2">{r.name}</span>
                  <span className="block text-[13px] leading-snug text-ink">{r.line}</span>
                </button>
              )
            })}
          </div>
        </div>
        <div className="flex flex-col justify-between border-2 border-ink bg-paper p-3">
          <div>
            <p className="tl-mono text-[10.5px] font-bold text-ink-2">{rung.study ? `${rung.name}: what the study found` : rung.name}</p>
            <p className="mt-2 min-h-[72px] text-[13.5px] leading-snug text-ink">{rung.note}</p>
          </div>
          <div className="mt-3 flex min-h-[44px] items-center">
            {rung.stamp && (
              <span key={rung.id} className="tl-stamp text-stamp-green" style={stampStyle(true, 0.1, '-4deg')}>
                {rung.stamp}
              </span>
            )}
          </div>
          <p className="border-t-2 border-dashed border-ink pt-2 text-[12px] leading-snug text-ink-2">
            CUS skips the bottom rungs: every line names the problem and a fact, and the S line names the action.
          </p>
        </div>
      </div>
    </Figure>
  )
}
