'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useReplay } from './fx'
import { wordCount } from './scripts'

// ------------------------------------------------------------------------------
// scoring practice runs on the moves, not on the exact words
// ------------------------------------------------------------------------------
type RunId = 'r1' | 'r3' | 'r5'
type Run = { label: string; said: string; marks: [boolean, boolean, boolean, boolean] }

const MAX_WORDS = 40
const CHECKS = [
  'Agrees before anything else',
  'One reason, about their problem',
  'Ends on a question about them',
  `Under ${MAX_WORDS} words`,
  'Asks for time only after a yes',
] as const

// Example transcripts of one rep practicing “I’m not interested,” written for this post.
const RUNS: Record<RunId, Run> = {
  r1: {
    label: 'Run 1',
    said: 'Oh, no worries, but we help restaurants with scheduling, forecasting and shift swaps, and it plugs into your POS. It’d be worth a quick demo. What does Thursday look like?',
    marks: [false, false, false, false],
  },
  r3: {
    label: 'Run 3',
    said: 'Fair enough, you weren’t expecting me. We help restaurant groups with scheduling and labor costs. Is scheduling something you’re looking at this year?',
    marks: [true, false, true, true],
  },
  r5: {
    label: 'Run 5',
    said: 'Fair enough, you weren’t expecting me. I called because ops managers at restaurant groups tell us one Friday call-out means redoing the schedule by hand. Is that you, or am I off base?',
    marks: [true, true, true, true],
  },
}

function score(run: Run): boolean[] {
  const [agree, reason, question, timing] = run.marks
  return [agree, reason, question, wordCount(run.said) < MAX_WORDS, timing]
}

export function PracticeScorecard() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [runId, setRunId] = useState<RunId>('r1')
  const live = useReplay(inView, runId)
  const run = RUNS[runId]
  const results = score(run)
  const passed = results.filter(Boolean).length

  return (
    <Figure
      title="Three practice runs of the same objection, scored on five checks"
      caption="Example transcripts written for this post. Run 5 does not match the script word for word, and it still passes every check: the checks score the moves, not the wording. The 40-word limit is our example threshold; set your own from your best recorded calls."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<RunId>
            label="Practice run"
            value={runId}
            onChange={setRunId}
            options={[
              { value: 'r1', label: 'Run 1' },
              { value: 'r3', label: 'Run 3' },
              { value: 'r5', label: 'Run 5' },
            ]}
          />
          <p className="text-sm text-ink-2">
            <CountUp value={passed} start={live} className="font-mono text-3xl font-bold text-ink" /> / {CHECKS.length} checks
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
          <div className="border-2 border-ink bg-paper p-4">
            <p className="tl-mono mb-2 text-[10px] text-ink-2">
              Buyer: “I’m not interested.” · {run.label} · {wordCount(run.said)} words
            </p>
            <p key={runId} className="blog-fade-up text-[15px] leading-relaxed text-ink">
              “{run.said}”
            </p>
          </div>

          <ul className="space-y-2">
            {CHECKS.map((c, i) => {
              const ok = results[i]
              return (
                <li key={c} className="flex items-center justify-between gap-3 border-2 border-ink bg-sheet px-3 py-2">
                  <span className="text-[13.5px] text-ink">{c}</span>
                  <span
                    key={`${runId}-${c}`}
                    className={`tl-stamp shrink-0 px-1.5 py-1 text-[10px] ${ok ? 'text-stamp-green' : 'text-stamp-red'}`}
                    style={stampStyle(live, 0.25 + i * 0.22, i % 2 ? '4deg' : '-4deg')}
                  >
                    {ok ? 'Pass' : 'Miss'}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2" aria-label="Checks passed by run">
          {(Object.keys(RUNS) as RunId[]).map((id) => {
            const n = score(RUNS[id]).filter(Boolean).length
            return (
              <div key={id} className="text-center">
                <div className="relative mx-auto flex h-24 w-full max-w-[90px] items-end border-2 border-ink bg-paper">
                  <div
                    className={`w-full border-t-2 border-ink transition-[height] duration-700 ease-out motion-reduce:transition-none ${
                      id === runId ? 'bg-butter' : 'bg-sky'
                    }`}
                    style={{ height: inView ? `${(n / CHECKS.length) * 100}%` : '0%' }}
                  />
                </div>
                <p className="tl-mono mt-1.5 text-[10px] font-semibold text-ink">
                  {RUNS[id].label} · {n}/{CHECKS.length}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </Figure>
  )
}
