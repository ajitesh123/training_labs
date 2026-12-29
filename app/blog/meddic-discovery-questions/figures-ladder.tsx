'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { LETTERS, MEDDIC, type LetterKey } from './content'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// the follow-up ladder: ask, hear the vague answer, follow up, write the fact
// ------------------------------------------------------------------------------
export function FollowUpLadder() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const [key, setKey] = useState<LetterKey>('DP')
  const l = LETTERS.find((x) => x.key === key) ?? LETTERS[0]
  const step = useStepper(inView, 4, 650, key)

  const rungs = [
    { tag: 'You ask', fill: 'bg-sheet', body: <p className="text-[15px] font-semibold leading-snug text-ink">{l.ask}</p> },
    {
      tag: 'They say',
      fill: 'bg-peach',
      body: (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[15px] leading-snug text-ink">{l.vague}</p>
          <span className="tl-stamp text-stamp-red" style={stampStyle(step >= 2, 0.3, '4deg')}>
            Vague
          </span>
        </div>
      ),
    },
    {
      tag: 'You follow up',
      fill: 'bg-sheet shadow-[5px_5px_0_var(--color-ink)]',
      body: (
        <p className="tl-line text-[15px] font-semibold leading-snug text-ink" style={printStyle(step >= 3, 0.05)}>
          {l.follow}
        </p>
      ),
    },
    {
      tag: 'Write down',
      fill: 'bg-mint',
      body: (
        <div className="space-y-1.5">
          <p className="text-[14px] font-semibold leading-snug text-ink">Pass mark: {l.pass}</p>
          <p className="text-[12.5px] italic leading-snug text-ink-2">Example note: {l.example}</p>
          <span className="tl-stamp text-stamp-green" style={stampStyle(step >= 4, 0.35, '-4deg')}>
            Fact
          </span>
        </div>
      ),
    },
  ]

  return (
    <Figure
      title="Pick a letter: the question, the vague answer, the follow-up, the note"
      caption="Example questions and answers for the made-up HVAC deal. P and the second C, with dashed edges, are the two letters MEDDPICC adds. Put the questions in your own words; keep the pass marks."
    >
      <div ref={ref}>
        <div role="group" aria-label="Letter" className="mb-5 grid grid-cols-4 gap-1.5 sm:grid-cols-8">
          {LETTERS.map((x) => (
            <button
              key={x.key}
              type="button"
              onClick={() => setKey(x.key)}
              aria-pressed={key === x.key}
              className={`flex cursor-pointer flex-col items-center border-2 border-ink px-1 py-1.5 transition-[background-color,box-shadow,translate] duration-200 motion-reduce:transition-none ${
                x.extra ? 'border-dashed' : ''
              } ${key === x.key ? '-translate-y-0.5 bg-butter shadow-[3px_3px_0_var(--color-ink)]' : 'bg-paper hover:bg-sky-soft'}`}
            >
              <span className="font-mono text-[20px] font-bold leading-none text-ink">{x.letter}</span>
              <span className="tl-mono mt-1 text-center text-[8.5px] leading-tight text-ink-2">{x.name}</span>
            </button>
          ))}
        </div>

        <ol className="relative space-y-3 pl-9">
          <span aria-hidden className="absolute bottom-3 left-[13px] top-3 w-[2px] bg-ink" />
          {rungs.map((r, i) => {
            const on = step >= i + 1
            return (
              <li
                key={`${key}-${r.tag}`}
                className={`relative border-2 border-ink p-3 transition-[opacity,translate] duration-300 ${r.fill} ${
                  on ? 'translate-x-0 opacity-100' : 'translate-x-2 opacity-0'
                }`}
              >
                <span className="absolute -left-[34px] top-2.5 flex h-6 w-6 items-center justify-center border-2 border-ink bg-sheet font-mono text-[11px] font-bold text-ink">
                  {i + 1}
                </span>
                <p className="tl-mono mb-1 text-[10px] font-bold text-ink-2">{r.tag}</p>
                {r.body}
              </li>
            )
          })}
        </ol>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// score your own deal: none, claim or fact for each letter
// ------------------------------------------------------------------------------
type Level = '0' | '1' | '2'
const EXAMPLE: Record<string, Level> = { M: '2', E: '1', DC: '1', DP: '0', I: '2', C: '1' }

function verdict(score: number) {
  if (score <= 5) return 'Not qualified yet. The next call is discovery again.'
  if (score <= 9) return 'Qualified on hope. Close the gaps before you write a proposal.'
  if (score <= 11) return 'Nearly there. One letter left to prove.'
  return 'Every letter has a fact behind it. Write the proposal.'
}

export function ScoreYourDeal() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const [levels, setLevels] = useState<Record<string, Level>>(EXAMPLE)
  const score = MEDDIC.reduce((sum, l) => sum + Number(levels[l.key]), 0)
  const gaps = MEDDIC.filter((l) => levels[l.key] !== '2')

  return (
    <Figure
      title="Score your own deal: none, a claim, or a fact for each letter"
      caption="Starts on the made-up HVAC deal after the first call. A claim is something someone said; a fact meets the pass mark in the table above. The score bands are our suggestion for training, not a standard."
    >
      <div ref={ref}>
        <div className="space-y-2">
          {MEDDIC.map((l) => (
            <div
              key={l.key}
              className="flex flex-col items-start gap-1.5 border-b border-ink/15 pb-2 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-2"
            >
              <p className="text-sm text-ink">
                <span className="mr-2 font-mono text-[16px] font-bold">{l.letter}</span>
                {l.name}
              </p>
              <Segmented<Level>
                label={l.name}
                value={levels[l.key]}
                onChange={(v) => setLevels((prev) => ({ ...prev, [l.key]: v }))}
                options={[
                  { value: '0', label: 'None' },
                  { value: '1', label: 'Claim' },
                  { value: '2', label: 'Fact' },
                ]}
              />
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4">
          <div className="grid flex-1 grid-cols-12 gap-0.5 border-2 border-ink bg-paper p-0.5" aria-hidden>
            {Array.from({ length: 12 }, (_, i) => (
              <span
                key={i}
                className={`h-5 transition-colors duration-300 ${inView && i < score ? 'bg-mint' : 'bg-paper'}`}
                style={{ transitionDelay: `${i * 40}ms` }}
              />
            ))}
          </div>
          <p className="font-mono text-[22px] font-bold text-ink">
            <CountUp value={score} start={inView} />
            /12
          </p>
          <button type="button" onClick={() => setLevels(EXAMPLE)} className="tl-btn tl-btn-sm">
            Reset
          </button>
        </div>
        <p className="mt-2 text-sm font-semibold text-ink">{verdict(score)}</p>

        <div className="mt-4 border-2 border-ink bg-sheet p-3 shadow-[5px_5px_0_var(--color-ink)]">
          <p className="tl-mono mb-2 text-[10.5px] font-bold text-ink-2">Next call agenda: {gaps.length} letters</p>
          {gaps.length === 0 ? (
            <p className="text-sm text-ink">Nothing left to ask. Confirm the plan with the economic buyer.</p>
          ) : (
            <ol className="list-decimal space-y-1.5 pl-5 text-[13.5px] leading-snug text-ink">
              {gaps.map((l) => (
                <li key={l.key} className="blog-fade-up">
                  <strong>{l.name}:</strong> {levels[l.key] === '0' ? l.ask : l.follow}
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </Figure>
  )
}
