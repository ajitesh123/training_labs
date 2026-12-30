'use client'

import { type ReactNode, useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { FORM } from './content'
import { hlStyle, printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// one section of the meeting, turn by turn: ask, vague, follow up, fact, form line
// ------------------------------------------------------------------------------
type TopicKey = 'why' | 'outcomes' | 'musts' | 'pay' | 'loop' | 'feedback'
type Talk = { key: TopicKey; tab: string; ask: string; vague: string; follow: string; fact: string }

const TALKS: Talk[] = [
  {
    key: 'why',
    tab: 'Why now',
    ask: '“Why is this role open now?”',
    vague: '“We just need more help at night.”',
    follow: '“What went wrong on a night in the last month that this person would have stopped?”',
    fact: '“A truck broke down at 1 a.m. two weeks ago. Nobody re-routed the load until the day team came in at 6.”',
  },
  {
    key: 'outcomes',
    tab: '90 days',
    ask: '“What should this person have done by day 90?”',
    vague: '“Get the night shift under control.”',
    follow: '“What number would tell you it’s under control?”',
    fact: '“Night on-time pickups are 88%. Days are 95%. I’d take 93% by April.”',
  },
  {
    key: 'musts',
    tab: 'Must-haves',
    ask: '“What does this person need on day one?”',
    vague: '“Someone who can handle pressure.”',
    follow: '“Think of the best lead you’ve had. What could they do on day one that others couldn’t?”',
    fact: '“Juan had run a crew of six. Nights didn’t bother him, and when a load fell through he fixed it instead of calling me.”',
  },
  {
    key: 'pay',
    tab: 'Pay',
    ask: '“What’s the approved range?”',
    vague: '“It depends on the person.”',
    follow: '“If the best candidate asks for $80,000, can you say yes today? If not, who can?”',
    fact: '“Finance approved $68,000 to $78,000. Anything above that goes to our VP of Ops.”',
  },
  {
    key: 'loop',
    tab: 'Loop',
    ask: '“Who will interview, and who decides?”',
    vague: '“The usual people.”',
    follow: '“Name them, and tell me who can say no on their own.”',
    fact: '“Me for 45 minutes, then our day lead for 30. It’s my call.”',
  },
  {
    key: 'feedback',
    tab: 'Feedback',
    ask: '“How fast can you review profiles?”',
    vague: '“As soon as I can.”',
    follow: '“If I send three profiles Thursday, can I have a yes or no with one reason each by Monday noon?”',
    fact: '“Monday noon works. Put it on my calendar.”',
  },
]

const ROLE = 'tl-mono mb-1 text-[9.5px] font-bold text-ink-2'

function Turn({ who, show, side, fill, children }: { who: string; show: boolean; side: 'left' | 'right'; fill: string; children: ReactNode }) {
  return (
    <div className={`flex ${side === 'right' ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`w-[88%] border-2 border-ink px-3 py-2 transition-all duration-500 motion-reduce:transition-none sm:w-[76%] ${fill} ${
          show ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
        }`}
      >
        <p className={ROLE}>{who}</p>
        {children}
      </div>
    </div>
  )
}

export function VagueToFact() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const [key, setKey] = useState<TopicKey>('musts')
  const t = TALKS.find((x) => x.key === key) ?? TALKS[0]
  const line = FORM.find((r) => r.key === key)?.line ?? ''
  const step = useStepper(inView, 5, 850, key)

  return (
    <Figure
      title="Pick a part of the meeting: the vague answer, the follow-up, the line on the form"
      caption="An example conversation written for this guide, with a made-up freight company. The follow-up asks for an event, a number, a name or a date. The answer to it is what goes on the form."
    >
      <div ref={ref}>
        <Segmented<TopicKey>
          label="Part of the intake meeting"
          value={key}
          onChange={setKey}
          options={TALKS.map((x) => ({ value: x.key, label: x.tab }))}
        />
        <div key={key} className="tl-dots mt-4 space-y-2.5 border-2 border-ink bg-paper p-3 sm:p-4">
          <Turn who="Recruiter asks" show={step >= 1} side="left" fill="bg-sky">
            <p className="text-[14px] font-semibold leading-snug text-ink">{t.ask}</p>
          </Turn>
          <Turn who="Marcus, hiring manager" show={step >= 2} side="right" fill="bg-peach">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[14px] leading-snug text-ink">{t.vague}</p>
              <span className="tl-stamp text-stamp-red" style={stampStyle(step >= 2, 0.45, '5deg')}>
                Vague
              </span>
            </div>
          </Turn>
          <Turn who="Recruiter follows up" show={step >= 3} side="left" fill="bg-sheet shadow-[5px_5px_0_var(--color-ink)]">
            <p className="text-[14px] font-semibold leading-snug text-ink">{t.follow}</p>
          </Turn>
          <Turn who="Marcus" show={step >= 4} side="right" fill="bg-mint">
            <p className="text-[14px] leading-snug text-ink">{t.fact}</p>
          </Turn>
        </div>
        <div className="mt-3 flex flex-col gap-2 border-2 border-ink bg-sheet px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className={ROLE}>On the form</p>
            <p className="tl-line text-[14px] font-semibold leading-snug text-ink" style={printStyle(step >= 5, 0.05)}>
              <span className="tl-mark" style={hlStyle(step >= 5, 0.9)}>
                {line}
              </span>
            </p>
          </div>
          <span className="tl-stamp shrink-0 self-start text-stamp-green sm:self-center" style={stampStyle(step >= 5, 1.4, '-4deg')}>
            Fact
          </span>
        </div>
      </div>
    </Figure>
  )
}
