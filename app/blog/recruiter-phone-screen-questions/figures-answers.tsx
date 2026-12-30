'use client'

import { useState } from 'react'
import { Figure, Segmented, StackedBar, type Segment, useInView } from '@/components/blog/figures'
import { MUSTS, type MustKey } from './content'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// how long to book: the same parts, 15 minutes or 30
// ------------------------------------------------------------------------------
type Length = '15' | '30'

const PLANS: Record<Length, Segment[]> = {
  '15': [
    { label: 'Open: length, plan, notes', value: 1, colorClass: 'bg-paper' },
    { label: 'Knockouts', value: 2, colorClass: 'bg-peach' },
    { label: 'Why this job, why now', value: 2, colorClass: 'bg-butter' },
    { label: 'Must-have examples', value: 6, colorClass: 'bg-mint' },
    { label: 'Pay, start date, other offers', value: 2, colorClass: 'bg-sky' },
    { label: 'Their questions, next step', value: 2, colorClass: 'bg-sky-soft' },
  ],
  '30': [
    { label: 'Open: length, plan, notes', value: 2, colorClass: 'bg-paper' },
    { label: 'Knockouts', value: 3, colorClass: 'bg-peach' },
    { label: 'Why this job, why now', value: 4, colorClass: 'bg-butter' },
    { label: 'Must-have examples', value: 12, colorClass: 'bg-mint' },
    { label: 'Pay, start date, other offers', value: 4, colorClass: 'bg-sky' },
    { label: 'Their questions, next step', value: 5, colorClass: 'bg-sky-soft' },
  ],
}

const WHEN: Record<Length, string> = {
  '15': 'Book 15 when the candidate applied, the knockouts were answered on the application, and one or two must-haves need an example.',
  '30': 'Book 30 when the candidate is not actively looking, three must-haves each need an example, or you will write the hiring manager’s summary from this call alone.',
}

export function CallPlan() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [len, setLen] = useState<Length>('15')

  return (
    <Figure
      title="Same six parts, two lengths. Most of the extra time goes to examples"
      caption="Our plan for a structured screen. Both bars share one 30-minute scale, so the 15-minute call is drawn at half the width. The minutes are a starting point, not data."
    >
      <div ref={ref}>
        <Segmented<Length>
          label="Length of the screen"
          value={len}
          onChange={setLen}
          options={[
            { value: '15', label: '15 minutes' },
            { value: '30', label: '30 minutes' },
          ]}
        />
        <div className="mt-5">
          <StackedBar segments={PLANS[len]} start={inView} scaleMax={30} format={(n) => `${n} min`} />
        </div>
        <p className="mt-4 border-l-4 border-ink pl-3 text-[14px] leading-snug text-ink">{WHEN[len]}</p>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// weak, middling and strong answers to each scored question, with the anchor they hit
// ------------------------------------------------------------------------------
type Answer = { text: string; score: 1 | 2 | 3 | 4 }

const ANSWERS: Record<MustKey, Answer[]> = {
  crew: [
    { text: '“I’m kind of the go-to person on my team. People come to me when it gets busy.”', score: 1 },
    { text: '“I cover for my supervisor when she’s off, three people on the desk. If something big comes up, I call her.”', score: 2 },
    {
      text: '“I ran the overnight desk at a warehouse company for two years, six dispatchers. One night two called out, so I took a board myself, moved the cold loads first and sent my manager a summary at 6.”',
      score: 4,
    },
  ],
  night: [
    { text: '“Honestly, we don’t really have bad nights. Our team is pretty solid.”', score: 1 },
    { text: '“A driver broke down once. I called my manager and he found a replacement.”', score: 2 },
    {
      text: '“A truck lost its transmission at 2 a.m. with a hospital delivery on it. I found the nearest driver with hours left, had the load moved by 4:15, and it arrived 40 minutes late instead of a day late. After that we kept a list of backup drivers by region.”',
      score: 4,
    },
  ],
  record: [
    { text: '“I haven’t done nights, but I’m a night owl, so it should be fine.”', score: 1 },
    { text: '“Fourteen months on nights at my last job. I moved to days when the schedule changed.”', score: 3 },
    { text: '“Three years on nights. I keep the same sleep hours on my days off, blackout curtains, the whole routine. The routine is what makes it work.”', score: 4 },
  ],
}

const SCORE_FILL = ['bg-sheet', 'bg-peach', 'bg-butter', 'bg-sky-soft', 'bg-mint']
const SCORE_INK = ['', 'text-stamp-red', 'text-ink', 'text-ink', 'text-stamp-green']

export function AnswerScorer() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const [key, setKey] = useState<MustKey>('night')
  const [picked, setPicked] = useState<number | null>(null)
  const m = MUSTS.find((x) => x.key === key) ?? MUSTS[0]
  const answers = ANSWERS[key]
  const step = useStepper(inView, answers.length, 1100, key)
  const active = picked ?? Math.max(step - 1, 0)
  const activeScore = step > 0 ? answers[active].score : 0

  const choose = (k: MustKey) => {
    setKey(k)
    setPicked(null)
  }

  return (
    <Figure
      title="Three answers to the same question. Tap one to see the line it reaches"
      caption="Example answers written for this guide. The four levels on the right were written before any call; the score is the highest level the answer fully reaches."
    >
      <div ref={ref}>
        <Segmented<MustKey> label="Scored question" value={key} onChange={choose} options={MUSTS.map((x) => ({ value: x.key, label: x.tab }))} />
        <p className="mt-4 text-[14.5px] font-semibold leading-snug text-ink">{m.ask}</p>
        <div className="mt-3 grid gap-4 md:grid-cols-[minmax(0,1fr)_230px]">
          <div className="space-y-2.5">
            {answers.map((a, i) => {
              const on = step > i
              return (
                <button
                  key={`${key}-${i}`}
                  type="button"
                  onClick={() => setPicked(i)}
                  aria-pressed={active === i}
                  className={`block w-full cursor-pointer border-2 border-ink px-3 py-2.5 text-left transition-[background-color,box-shadow] duration-300 ${
                    active === i && on ? 'bg-sheet shadow-[5px_5px_0_var(--color-ink)]' : 'bg-paper'
                  }`}
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className="tl-line text-[13.5px] leading-snug text-ink" style={printStyle(on, 0.05)}>
                      {a.text}
                    </span>
                    <span className={`tl-stamp shrink-0 ${SCORE_INK[a.score]}`} style={stampStyle(on, 0.85, i % 2 ? '5deg' : '-5deg')}>
                      {a.score} of 4
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
          <ol className="flex flex-col-reverse gap-1.5">
            {m.anchors.map((text, i) => {
              const level = i + 1
              const hit = level === activeScore
              return (
                <li
                  key={text}
                  className={`flex gap-2 border-2 border-ink px-2 py-1.5 text-[12px] leading-snug text-ink transition-colors duration-300 ${
                    hit ? SCORE_FILL[level] : 'bg-sheet'
                  } ${hit ? 'font-semibold' : ''}`}
                >
                  <span className="font-mono font-bold">{level}</span>
                  <span>{text}</span>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </Figure>
  )
}
