'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useReplay, useStepper } from './fx'

// ------------------------------------------------------------------------------
// three answers to four questions; each strong answer hits three marks
// ------------------------------------------------------------------------------
type QKey = 'why' | 'learn' | 'lost' | 'or'
type Answer = { text: string; hits: number[] }
type Question = { tab: string; ask: string; marks: [string, string, string]; answers: [Answer, Answer, Answer] }

const QUESTIONS: Record<QKey, Question> = {
  why: {
    tab: 'Why device sales',
    ask: '“Why medical device sales?”',
    marks: ['Specific about the work', 'Shows they have done part of it', 'Tied to this company'],
    answers: [
      { text: '“I’ve always wanted to help people, and healthcare is a growing industry.”', hits: [] },
      { text: '“I like being in front of customers and I’m competitive. Device sales pays for results, and I want that.”', hits: [0] },
      {
        text: '“I want a job judged on numbers where my customers are clinicians. I’ve carried a quota for two years, and last month I spent a day with one of your reps in two spine cases. That’s the work I want, and your fusion line is where I’d start.”',
        hits: [0, 1, 2],
      },
    ],
  },
  learn: {
    tab: 'Learn fast',
    ask: '“Tell me about a time you had to learn something technical quickly.”',
    marks: ['A real deadline', 'How they learned, step by step', 'Proof it worked'],
    answers: [
      { text: '“I’m a fast learner. I pick things up quickly.”', hits: [] },
      { text: '“When we launched new software, I read all the documentation and got comfortable with it.”', hits: [1] },
      {
        text: '“We added a lab analyzer to our line with three weeks to launch. I sat in on two installs, wrote a one-page cheat sheet and taught it back to our service lead until he had no corrections. I ran the first demo alone in week four, and that lab ordered two units.”',
        hits: [0, 1, 2],
      },
    ],
  },
  lost: {
    tab: 'A lost deal',
    ask: '“Tell me about a deal you lost.”',
    marks: ['Owns the loss', 'Names the real reason', 'What changed after'],
    answers: [
      { text: '“Honestly, I don’t lose many. When I do, it’s usually price.”', hits: [] },
      { text: '“I lost a renewal to a cheaper competitor. I should have built more relationships in the account.”', hits: [0] },
      {
        text: '“I lost a 40-bed hospital because I only knew the nurse manager, and purchasing ran a bid I didn’t know about. Since then I map who signs in the first two meetings, and I’ve won the next three bids in that system.”',
        hits: [0, 1, 2],
      },
    ],
  },
  or: {
    tab: 'The OR',
    ask: '“Are you comfortable in the operating room and with on-call hours?”',
    marks: ['Honest about experience', 'Knows the rules exist', 'Has a plan to get ready'],
    answers: [
      { text: '“Totally. Blood doesn’t bother me at all.”', hits: [] },
      { text: '“I haven’t been in an OR yet, but I’ve watched surgery videos and I don’t mind early mornings.”', hits: [0] },
      {
        text: '“I haven’t been in a live case yet. I know I’d need credentialing first, with immunizations, a background check and OR protocol training, and that the rep works where the hospital allows. I’d shadow your senior rep until he signs me off, and I’ve finished a bloodborne pathogens course.”',
        hits: [0, 1, 2],
      },
    ],
  },
}

export function AnswerScorer() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const [key, setKey] = useState<QKey>('why')
  const [picked, setPicked] = useState<number | null>(null)
  const q = QUESTIONS[key]
  const step = useStepper(inView, q.answers.length, 1200, key)
  const active = picked ?? Math.max(step - 1, 0)
  const hits = step > 0 ? q.answers[active].hits : []

  const choose = (k: QKey) => {
    setKey(k)
    setPicked(null)
  }

  return (
    <Figure
      title="Three answers to the same question. Tap one to see which marks it earns"
      caption="Example answers written for this guide; the people, products and numbers are made up. The three marks for each question are the ones to agree before the interview."
    >
      <div ref={ref}>
        <Segmented<QKey>
          label="Interview question"
          value={key}
          onChange={choose}
          options={(Object.keys(QUESTIONS) as QKey[]).map((k) => ({ value: k, label: QUESTIONS[k].tab }))}
        />
        <p className="mt-4 text-[14.5px] font-semibold leading-snug text-ink">{q.ask}</p>
        <div className="mt-3 grid gap-4 md:grid-cols-[minmax(0,1fr)_220px]">
          <div className="space-y-2.5">
            {q.answers.map((a, i) => {
              const on = step > i
              const score = a.hits.length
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
                    <span
                      className={`tl-stamp shrink-0 ${score === 3 ? 'text-stamp-green' : score === 0 ? 'text-stamp-red' : 'text-ink'}`}
                      style={stampStyle(on, 0.85, i % 2 ? '5deg' : '-5deg')}
                    >
                      {score} of 3
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
          <ul className="space-y-1.5 self-start">
            {q.marks.map((m, i) => {
              const hit = hits.includes(i)
              return (
                <li
                  key={m}
                  className={`flex items-center gap-2 border-2 border-ink px-2 py-1.5 text-[12.5px] leading-snug text-ink transition-colors duration-300 ${
                    hit ? 'bg-mint font-semibold' : 'bg-sheet'
                  }`}
                >
                  <span className={`h-3.5 w-3.5 shrink-0 border-2 border-ink ${hit ? 'bg-ink' : 'bg-sheet'}`} />
                  {m}
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// the three role play formats, and the moves the panel listens for in each
// ------------------------------------------------------------------------------
type Format = 'pen' | 'product' | 'scene'
type Play = { tab: string; time: string; buyer: string; listen: string; moves: [string, string, string]; close: string }

const PLAYS: Record<Format, Play> = {
  pen: {
    tab: 'Sell me this pen',
    time: 'Often 2 to 5 minutes, no notice',
    buyer: 'The interviewer, as themselves',
    listen: 'Do you ask questions first, or start talking?',
    moves: ['Ask when they use a pen and for what', 'Ask what they dislike about the one they have', 'Tie one feature to that answer'],
    close: '“Would you try it this week?”',
  },
  product: {
    tab: 'Pitch their product',
    time: '10 to 20 minutes, prepared',
    buyer: 'A panel playing a surgeon, a nurse manager or a value analysis committee',
    listen: 'One or two features tied to what they said, each with evidence',
    moves: ['Confirm their time, then ask what they use now', 'Ask what they would change, and what matters most', 'Present one feature, why it matters to them, one piece of evidence'],
    close: '“Can we set up an evaluation with your committee?”',
  },
  scene: {
    tab: 'Surgeon on a rival',
    time: 'Inside a field ride or final round',
    buyer: 'The manager, as a surgeon happy with a competitor',
    listen: 'Calm under pushback, honest about what you know',
    moves: ['Ask how the case goes today', 'Get a number for the problem', 'Answer the objection without knocking the competitor'],
    close: '“Would you try it on your next five cases like this?”',
  },
}

export function RolePlayFormats() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [fmt, setFmt] = useState<Format>('product')
  const live = useReplay(inView, fmt)
  const p = PLAYS[fmt]

  return (
    <Figure
      title="Three role play formats. Each one ends the same way: ask for a next step"
      caption="Formats, timings and structure from The Lobby Network’s guide to device interview pitches; the lines in quotes are examples written for this guide."
      source="The Lobby Network, How to Give a Medical Device Sales Pitch in an Interview (December 2026)."
    >
      <div ref={ref}>
        <Segmented<Format>
          label="Role play format"
          value={fmt}
          onChange={setFmt}
          options={(Object.keys(PLAYS) as Format[]).map((k) => ({ value: k, label: PLAYS[k].tab }))}
        />
        <div className="mt-4 grid gap-2 text-[12.5px] sm:grid-cols-3">
          {[
            ['Time', p.time],
            ['Who plays the buyer', p.buyer],
            ['They listen for', p.listen],
          ].map(([k, v]) => (
            <div key={k} className="border-2 border-ink bg-paper px-2.5 py-2">
              <p className="tl-mono text-[9.5px] font-bold text-ink-2">{k}</p>
              <p className="leading-snug text-ink">{v}</p>
            </div>
          ))}
        </div>
        <ol className="mt-4 grid gap-2 sm:grid-cols-4">
          {[...p.moves, p.close].map((m, i) => {
            const isClose = i === 3
            return (
              <li
                key={`${fmt}-${i}`}
                className={`relative border-2 border-ink px-2.5 py-2 text-[13px] leading-snug text-ink transition-[opacity,transform] duration-500 ${
                  isClose ? 'bg-butter shadow-[4px_4px_0_var(--color-ink)]' : 'bg-sheet'
                } ${live ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}
                style={{ transitionDelay: `${i * 260}ms` }}
              >
                <span className="tl-mono mb-1 block text-[9.5px] font-bold text-ink-2">{isClose ? 'Close' : `Move ${i + 1}`}</span>
                <span className={isClose ? 'font-semibold' : ''}>{m}</span>
              </li>
            )
          })}
        </ol>
        <span key={`${fmt}-stamp`} className="tl-stamp mt-4 text-stamp-red" style={stampStyle(live, 1.5, '-4deg')}>
          Never end on “any questions?”
        </span>
      </div>
    </Figure>
  )
}
