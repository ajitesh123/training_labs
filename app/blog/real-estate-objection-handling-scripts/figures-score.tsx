'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { SCRIPTS } from './data'
import { stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// one agent's score sheet: twelve scripts, two tries, must-pass marks
// ------------------------------------------------------------------------------
type Try = 'one' | 'two'

const SHORT = [
  'Not interested',
  'Agent did nothing',
  'Relisting with them',
  'No commission',
  'A friend is buying',
  '“Do you have a buyer?”',
  'Can you do 1%?',
  'Pay the buyer’s agent?',
  'Why sign first?',
  'Locked in',
  'Pay you myself?',
  'No price cut',
]

// 1 = mark hit, 0 = missed, per script, for each try.
const HITS: Record<Try, number[][]> = {
  one: [[1, 0, 1], [0, 1, 0], [1, 0, 0], [1, 1, 0], [0, 1, 1], [0, 1, 1], [0, 1, 1], [1, 0, 0], [1, 0, 1], [1, 1, 0], [0, 1, 0], [0, 1, 0]],
  two: [[1, 1, 1], [1, 1, 0], [1, 1, 0], [1, 1, 1], [1, 1, 1], [1, 1, 1], [1, 1, 0], [1, 1, 0], [1, 1, 1], [1, 1, 1], [1, 0, 1], [1, 0, 0]],
}

type Result = 'pass' | 'fail' | 'must'

function result(hits: number[], mustPass?: number): Result {
  if (mustPass !== undefined && !hits[mustPass]) return 'must'
  return hits.reduce((a, b) => a + b, 0) >= 2 ? 'pass' : 'fail'
}

const RESULT_LABEL: Record<Result, string> = { pass: 'Pass', fail: 'Again', must: 'Must-pass' }

export function ScoreSheet() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [attempt, setAttempt] = useState<Try>('one')
  const live = useReplay(inView, attempt)
  const results = SCRIPTS.map((s, i) => result(HITS[attempt][i], s.mustPass))
  const passed = results.filter((r) => r === 'pass').length

  return (
    <Figure
      title="One agent’s score sheet: twelve scripts, two tries, and the marks that fail a round"
      caption="Example agent written for this post; the hits and misses are illustrations. A round passes with two of three marks, unless it misses a must-pass mark (outlined), which fails it however good the rest was."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Try>
            label="Attempt"
            value={attempt}
            onChange={setAttempt}
            options={[
              { value: 'one', label: 'First try' },
              { value: 'two', label: 'Second try' },
            ]}
          />
          <p className="text-sm text-ink-2">
            <CountUp value={inView ? passed : 0} start={inView} className="font-mono text-xl font-bold text-ink" /> of {SCRIPTS.length} passed
          </p>
        </div>
        <table className="w-full border-2 border-ink text-left">
          <thead className="bg-paper">
            <tr>
              <th className="tl-mono border-b-2 border-ink px-2 py-1.5 text-[10px] font-bold text-ink">Script</th>
              {['1', '2', '3'].map((m) => (
                <th key={m} className="tl-mono w-8 border-b-2 border-ink py-1.5 text-center text-[10px] font-bold text-ink">
                  M{m}
                </th>
              ))}
              <th className="tl-mono w-[92px] border-b-2 border-ink px-1 py-1.5 text-[10px] font-bold text-ink sm:w-[132px]">Result</th>
            </tr>
          </thead>
          <tbody className="bg-sheet">
            {SCRIPTS.map((s, i) => {
              const r = results[i]
              return (
                <tr key={s.id} className="border-t border-ink/20">
                  <td className="px-2 py-1 text-[12.5px] leading-tight text-ink">
                    <span className="mr-1 font-mono text-[10px] font-bold text-ink-2">{i + 1}.</span>
                    {SHORT[i]}
                  </td>
                  {HITS[attempt][i].map((h, j) => {
                    const must = s.mustPass === j
                    return (
                      <td key={j} className="py-1">
                        <div
                          className={`mx-auto flex h-5 w-5 items-center justify-center font-mono text-[11px] font-bold transition-all duration-300 ${
                            must ? 'border-[3px]' : 'border-2'
                          } border-ink ${live ? (h ? 'bg-mint text-ink' : 'bg-peach text-stamp-red') : 'bg-paper text-transparent'}`}
                          style={{ transitionDelay: live ? `${i * 60 + j * 25}ms` : '0ms' }}
                        >
                          {h ? '✓' : '✗'}
                        </div>
                      </td>
                    )
                  })}
                  <td className="px-1 py-1">
                    <span
                      className={`tl-stamp px-1.5 py-1 text-[9.5px] ${r === 'pass' ? 'text-stamp-green' : 'text-stamp-red'}`}
                      style={stampStyle(live, 0.3 + i * 0.07, i % 2 ? '3deg' : '-3deg')}
                    >
                      {RESULT_LABEL[r]}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </Figure>
  )
}
