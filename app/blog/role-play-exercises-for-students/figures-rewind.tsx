'use client'

import { type CSSProperties, useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// office hours, first try and rewind, scored against the same pass mark
// ------------------------------------------------------------------------------
type Take = 'first' | 'rewind'

const OPENING = [
  ['S', 'Hi, I’m in your Stats 210 section. I’m stuck on problem set 4, question 3.'],
  ['P', 'What have you tried?'],
] as const

const LINES: Record<Take, readonly (readonly [string, string])[]> = {
  first: [
    ...OPENING,
    ['S', 'Nothing really works. Can you just explain it?'],
    ['P', 'Let’s go back through the chapter.'],
    ['S', 'Okay, thanks.'],
  ],
  rewind: [
    ...OPENING,
    ['S', 'A t-test, then a chi-square. Both gave odd answers.'],
    ['S', 'Is it paired, because it’s the same students twice?'],
    ['P', 'Yes. That’s the key.'],
    ['S', 'So I redo it as a paired t-test and check the assumptions. Thanks.'],
  ],
}

const PASS = ['Names the course and the question', 'Shows what they tried', 'Asks one specific question', 'Summarizes the next step'] as const
const MET: Record<Take, boolean[]> = {
  first: [true, false, false, false],
  rewind: [true, true, true, true],
}

export function RewindChecklist() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [take, setTake] = useState<Take>('first')
  const live = useReplay(inView, take)
  const lines = LINES[take]
  const checksAt = lines.length * 0.35 + 0.3
  const score = MET[take].filter(Boolean).length

  return (
    <Figure
      title="Exercise 9, office hours: the first try, then a rewind from line three"
      caption="Invented exchange scored against the exercise’s pass mark. The rewind replays only the moment that went wrong; the teacher’s time-out question was “What were you trying to find out?”"
      source="Time-out, debrief order and rewind from A Foolproof Guide to Running Role Plays, Academy of Communication in Healthcare."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Take>
            label="Attempt"
            value={take}
            onChange={setTake}
            options={[
              { value: 'first', label: 'First try' },
              { value: 'rewind', label: 'Rewind' },
            ]}
          />
          <p className="text-sm text-ink-2">
            Pass mark met:{' '}
            <CountUp value={live ? score : 0} start={inView} durationMs={600} className="font-mono text-lg font-bold text-ink" /> of {PASS.length}
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-[1.5fr_1fr]">
          <ol className="space-y-1.5 border-2 border-ink bg-paper p-3">
            {lines.map(([who, line], i) => (
              <li key={`${take}-${i}`} className="flex gap-2 text-[13.5px] leading-snug text-ink" style={printStyle(live, i * 0.35)}>
                <span
                  className={`tl-mono flex h-5 w-5 shrink-0 items-center justify-center border-2 border-ink text-[9.5px] font-bold ${
                    who === 'S' ? 'bg-butter' : 'bg-sky'
                  }`}
                >
                  {who}
                </span>
                <span>
                  <span className={marked(take, i, who) ? 'tl-mark' : ''} style={marked(take, i, who) ? hl(live, checksAt) : undefined}>
                    {line}
                  </span>
                </span>
              </li>
            ))}
          </ol>
          <div className="border-2 border-ink bg-sheet p-3">
            <p className="tl-mono mb-2 text-[10px] font-semibold text-ink-2">Observer ticks</p>
            <ul className="space-y-2">
              {PASS.map((p, i) => {
                const met = MET[take][i]
                return (
                  <li key={p} className="flex items-center gap-2 text-[12.5px] text-ink">
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center border-2 border-ink font-mono text-[10px] font-bold ${
                        met ? 'bg-mint' : 'bg-peach'
                      } ${live ? 'blog-fade-up' : 'opacity-0'}`}
                      style={{ animationDelay: `${(checksAt + i * 0.15) * 1000}ms` }}
                    >
                      {met ? '✓' : '×'}
                    </span>
                    {p}
                  </li>
                )
              })}
            </ul>
            <span
              className={`tl-stamp mt-4 ${score === PASS.length ? 'text-stamp-green' : 'text-stamp-red'}`}
              style={stampStyle(live, checksAt + 0.8, score === PASS.length ? '-4deg' : '4deg')}
            >
              {score === PASS.length ? 'Passed on the rewind' : 'Time-out, rewind'}
            </span>
          </div>
        </div>
      </div>
    </Figure>
  )
}

/** The student's new lines in the rewind get a highlighter swipe. */
const marked = (take: Take, i: number, who: string) => take === 'rewind' && i >= 2 && who === 'S'

/** Highlighter swipe that runs after the lines print. */
const hl = (on: boolean, at: number): CSSProperties => ({
  boxDecorationBreak: 'clone',
  WebkitBoxDecorationBreak: 'clone',
  ...(on ? { animation: `tl-hl 0.55s ${at}s ease-out forwards` } : {}),
})
