'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// which no: the line, the evidence, the path and the date for each reason
// ------------------------------------------------------------------------------
type Reason = 'budget' | 'top' | 'notyet' | 'market'
type NoCard = { say: string; show: string; path: string; date: string; never: string }

const NOS: Record<Reason, NoCard> = {
  budget: {
    say: '“I can’t approve a raise this cycle. The raise budget is committed, and I won’t promise money I don’t have.”',
    show: 'The date the budget resets, and where their pay sits in the range today.',
    path: '“I’ll put your case to the March review myself, with the two projects you led.”',
    date: '“We’ll meet on 10 March, before the review closes.”',
    never: '“Everyone’s in the same boat.”',
  },
  top: {
    say: '“I can’t raise your pay in this role. You’re at $76,000 and the role tops out at $78,000.”',
    show: 'The range, its midpoint, and the range of the next role up.',
    path: '“Senior account manager pays up to $92,000. It needs two renewals you lead end to end.”',
    date: '“Let’s check progress on 15 April.”',
    never: '“You’re already well paid.”',
  },
  notyet: {
    say: '“Not yet. A raise here depends on retention above 90%, and the last two quarters were at 84%.”',
    show: 'The expectation in writing, and their own numbers against it.',
    path: '“Two quarters at 90% and I’ll put the raise forward without you asking.”',
    date: '“Monthly check-ins, and a decision on 30 June.”',
    never: '“Just keep doing what you’re doing.”',
  },
  market: {
    say: '“No, and I want to show you why. I checked the market for your role, and your pay is in line with it.”',
    show: 'The market data you used, their compa-ratio, and the job adverts they brought.',
    path: '“Pay above this level comes with a bigger scope. Here is what that scope is.”',
    date: '“We’ll look at the market again at the September review.”',
    never: '“HR won’t let me.”',
  },
}

const ROWS: { key: keyof Omit<NoCard, 'never'>; label: string }[] = [
  { key: 'say', label: 'Say' },
  { key: 'show', label: 'Show' },
  { key: 'path', label: 'Path' },
  { key: 'date', label: 'Date' },
]

export function NoSorter() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [reason, setReason] = useState<Reason>('top')
  const card = NOS[reason]
  const step = useStepper(inView, ROWS.length + 1, 650, reason)

  return (
    <Figure
      title="Four reasons for a no, and what has to come with each"
      caption="Example wording for the post’s example, an account manager asking for $84,000. Figures in the lines are example inputs. Put the reason in your own words, and check with HR what you may say about it."
    >
      <div ref={ref}>
        <Segmented<Reason>
          label="Reason for the no"
          value={reason}
          onChange={setReason}
          options={[
            { value: 'budget', label: 'Budget committed' },
            { value: 'top', label: 'Top of range' },
            { value: 'notyet', label: 'Not there yet' },
            { value: 'market', label: 'Paid at market' },
          ]}
        />
        <div className="mt-5 space-y-2">
          {ROWS.map((r, i) => (
            <div key={`${reason}-${r.key}`} className="grid grid-cols-[52px_minmax(0,1fr)] items-start gap-2 sm:grid-cols-[64px_minmax(0,1fr)]">
              <span className="tl-mono mt-1 border-2 border-ink bg-butter px-1 py-0.5 text-center text-[10px] font-bold text-ink">{r.label}</span>
              <p className="tl-line border-2 border-ink bg-paper px-2.5 py-1.5 text-[13.5px] leading-snug text-ink" style={printStyle(step > i, 0.05)}>
                {card[r.key]}
              </p>
            </div>
          ))}
          <div key={`${reason}-never`} className="grid grid-cols-[52px_minmax(0,1fr)] items-center gap-2 sm:grid-cols-[64px_minmax(0,1fr)]">
            <span className="tl-mono border-2 border-ink bg-peach px-1 py-0.5 text-center text-[10px] font-bold text-ink">Never</span>
            <div className="flex flex-wrap items-center gap-3">
              <p className="tl-line text-[13.5px] text-ink-2 line-through decoration-stamp-red decoration-2" style={printStyle(step > ROWS.length, 0.05)}>
                {card.never}
              </p>
              <span className="tl-stamp text-[10px] text-stamp-red" style={stampStyle(step > ROWS.length, 0.6, '4deg')}>
                Sounds like a cover
              </span>
            </div>
          </div>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// pushback drill: the line, a weak reply, a reply that passes, and the pass mark
// ------------------------------------------------------------------------------
type Push = { key: string; tab: string; line: string; weak: string; strong: string; pass: string }

const PUSH: Push[] = [
  {
    key: 'offer',
    tab: 'Another offer',
    line: '“I have another offer at $86,000.”',
    weak: '“Let me see if I can match it.”',
    strong: '“Thank you for telling me. What does the role pay and include? I’ll give you an answer by Friday.”',
    pass: 'No counteroffer in the room. A date for the answer.',
  },
  {
    key: 'peer',
    tab: 'Sam got one',
    line: '“Sam got a raise, and we do the same job.”',
    weak: '“You shouldn’t be discussing pay with Sam.”',
    strong: '“I won’t discuss Sam’s pay, and you’re free to talk about yours with anyone. What I can show you is how yours is set.”',
    pass: 'No ban on pay talk. Explains the method, not the person.',
  },
  {
    key: 'scope',
    tab: 'More work',
    line: '“I’ve been doing more than my job for a year.”',
    weak: '“We all go the extra mile.”',
    strong: '“You have: the Norton migration and the new-hire training. If that work is permanent, that’s a case for the senior role, and I’ll make it.”',
    pass: 'Names the work. Turns it into a case for a bigger role.',
  },
  {
    key: 'maybe',
    tab: 'So, maybe?',
    line: '“So it’s a maybe?”',
    weak: '“Let’s see how things go.”',
    strong: '“No, it’s a no for this cycle. The 15 April review is a real decision, and here is what it depends on.”',
    pass: 'Repeats the no. A condition and a date.',
  },
  {
    key: 'leave',
    tab: 'I’ll look',
    line: '“Then I’ll have to start looking.”',
    weak: '“Don’t do anything hasty. I’ll find the money somehow.”',
    strong: '“I’d be sorry to lose you, and I won’t change the answer today. What else matters to you here?”',
    pass: 'No panic promise, no threat. Asks what else matters.',
  },
]

export function PushbackDrill() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [key, setKey] = useState('offer')
  const p = PUSH.find((x) => x.key === key) ?? PUSH[0]
  const step = useStepper(inView, 4, 900, key)

  return (
    <Figure
      title="Pushback drill: pick the line, then read the reply that passes"
      caption="Example lines for practice. In a role play, the person playing the employee keeps one of these hidden and uses it when the manager goes quiet or softens."
    >
      <div ref={ref}>
        <Segmented
          label="Pushback line"
          value={key}
          onChange={setKey}
          options={PUSH.map((x) => ({ value: x.key, label: x.tab }))}
        />
        <div className="mt-5 space-y-3">
          <p key={`${key}-line`} className="tl-line ml-auto max-w-[92%] border-2 border-ink bg-peach px-3 py-2 text-[14px] font-semibold text-ink" style={printStyle(step > 0, 0.05)}>
            <span className="tl-mono mr-1.5 bg-sheet px-1 text-[9.5px] font-bold">Lena</span>
            {p.line}
          </p>
          <div key={`${key}-weak`} className="flex flex-wrap items-center gap-3">
            <p className="tl-line max-w-[92%] border-2 border-ink bg-paper px-3 py-2 text-[13.5px] text-ink-2" style={printStyle(step > 1, 0.05)}>
              {p.weak}
            </p>
            <span className="tl-stamp text-[10px] text-stamp-red" style={stampStyle(step > 1, 0.6, '-5deg')}>
              Weak
            </span>
          </div>
          <div key={`${key}-strong`} className="flex flex-wrap items-center gap-3">
            <p className="tl-line max-w-[92%] border-2 border-ink bg-sky-soft px-3 py-2 text-[13.5px] font-semibold text-ink shadow-[4px_4px_0_var(--color-ink)]" style={printStyle(step > 2, 0.05)}>
              {p.strong}
            </p>
            <span className="tl-stamp text-[10px] text-stamp-green" style={stampStyle(step > 2, 0.6, '4deg')}>
              Passes
            </span>
          </div>
          <p key={`${key}-pass`} className="tl-line border-t-2 border-dashed border-ink pt-3 text-[13px] text-ink" style={printStyle(step > 3, 0.05)}>
            <span className="tl-mono mr-2 bg-mint px-1 text-[10px] font-bold">Pass mark</span>
            {p.pass}
          </p>
        </div>
      </div>
    </Figure>
  )
}
