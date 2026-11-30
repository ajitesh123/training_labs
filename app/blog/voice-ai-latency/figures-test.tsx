'use client'

import { useState } from 'react'
import { CountUp, Figure, useInView } from '@/components/blog/figures'
import { stampStyle } from './fx'

// ------------------------------------------------------------------------------
// the 10-minute realism test, scored as you go
// ------------------------------------------------------------------------------
type Check = { name: string; how: string; pass: string; fail: string }
type Mark = 'pass' | 'fail'

const CHECKS: Check[] = [
  { name: 'Time the reply', how: 'Ask a short question and count the silence.', pass: 'Most replies start in about a second.', fail: 'You hear two seconds of nothing, or say “hello?”.' },
  { name: 'Pause mid-thought', how: 'Stop for a full second in the middle of a sentence.', pass: 'It waits for the rest.', fail: 'It jumps in and answers half a sentence.' },
  { name: 'Say “mm-hm”', how: 'Make small listening noises while it talks.', pass: 'It keeps going.', fail: 'It stops or starts over.' },
  { name: 'Cut in', how: 'Interrupt with a different question.', pass: 'It stops within about half a second and answers you.', fail: 'It finishes its line first.' },
  { name: 'Read a long number', how: 'Give a phone or account number with natural pauses.', pass: 'It waits, then repeats it correctly.', fail: 'It cuts in after the first digits.' },
  { name: 'Go off script', how: 'Ask something the scenario did not plan for.', pass: 'It answers in character.', fail: 'It turns into a helpful assistant.' },
  { name: 'Push back three times', how: 'Repeat the same objection.', pass: 'It holds its position with a new reason.', fail: 'It caves at once or repeats itself word for word.' },
  { name: 'Listen back', how: 'Play the session recording.', pass: 'Gaps sound as short as they felt.', fail: 'Gaps are longer on the recording.' },
]

function verdict(score: number) {
  if (score >= 7) return { text: 'Ready for practice', good: true }
  if (score >= 5) return { text: 'Usable for simple scenarios', good: true }
  return { text: 'Keep looking', good: false }
}

export function RealismTestFigure() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  const [marks, setMarks] = useState<Record<number, Mark>>({})
  const done = Object.keys(marks).length
  const score = Object.values(marks).filter((m) => m === 'pass').length
  const v = verdict(score)
  const set = (i: number, m: Mark) => setMarks((prev) => ({ ...prev, [i]: m }))

  return (
    <Figure
      title="The 10-minute realism test: run it in any free trial and mark each check"
      caption="A checklist we wrote for this guide, not an industry standard. Thresholds follow the research cited above: replies near one second, a cut-off at a one-second pause, and an interruption stop of about half a second."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-ink-2">
            <CountUp value={score} start={inView} className="font-mono text-2xl font-bold text-ink" /> of {CHECKS.length} passed
            <span className="tl-mono ml-2 text-[10px]">({done} marked)</span>
          </p>
          <div className="min-h-[34px]">
            {done === CHECKS.length && (
              <span key={v.text} className={`tl-stamp ${v.good ? 'text-stamp-green' : 'text-stamp-red'}`} style={stampStyle(true, 0.1, v.good ? '-4deg' : '5deg')}>
                {v.text}
              </span>
            )}
          </div>
        </div>
        <ol className="space-y-2">
          {CHECKS.map((c, i) => {
            const m = marks[i]
            return (
              <li
                key={c.name}
                className={`grid gap-2 border-2 border-ink p-3 sm:grid-cols-[1fr_auto] sm:items-center ${
                  m === 'pass' ? 'bg-mint' : m === 'fail' ? 'bg-peach' : 'bg-paper'
                } ${inView ? 'blog-fade-up' : 'opacity-0'}`}
                style={{ animationDelay: `${i * 0.09}s` }}
              >
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold text-ink">
                    <span className="tl-mono mr-2 text-[10px] text-ink-2">{String(i + 1).padStart(2, '0')}</span>
                    {c.name}
                  </p>
                  <p className="text-[13px] leading-snug text-ink-2">{c.how}</p>
                  <p className="mt-1 text-[12.5px] leading-snug text-ink">
                    <span className="tl-mono text-[9.5px] text-stamp-green">Pass </span>
                    {c.pass} <span className="tl-mono text-[9.5px] text-stamp-red">Fail </span>
                    {c.fail}
                  </p>
                </div>
                <div role="group" aria-label={`Mark ${c.name}`} className="flex gap-2">
                  {(['pass', 'fail'] as const).map((k) => (
                    <button
                      key={k}
                      type="button"
                      aria-pressed={m === k}
                      onClick={() => set(i, k)}
                      className={`tl-mono cursor-pointer border-2 border-ink px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                        m === k ? 'bg-ink text-sheet' : 'bg-sheet text-ink hover:bg-butter'
                      }`}
                    >
                      {k === 'pass' ? 'Pass' : 'Fail'}
                    </button>
                  ))}
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </Figure>
  )
}
