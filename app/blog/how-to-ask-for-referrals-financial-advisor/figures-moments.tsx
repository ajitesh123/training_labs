'use client'

import { useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// a client year: where the sentence fits, and where to stay quiet
// ------------------------------------------------------------------------------
type Verdict = 'say' | 'invite' | 'quiet'

type Moment = { id: string; when: string; name: string; verdict: Verdict; line: string; why: string }

const MOMENTS: Moment[] = [
  {
    id: 'onboard',
    when: 'Month 1',
    name: 'Onboarding',
    verdict: 'quiet',
    line: '“If any part of getting started felt confusing, tell me. I want it to be easier for the next person.”',
    why: 'The client has not seen results yet. Ask for feedback, not names.',
  },
  {
    id: 'plan',
    when: 'Month 3',
    name: 'Plan delivered',
    verdict: 'say',
    line: '“I’m glad it feels clearer. This is the work I like most: teachers a few years from retirement, deciding what to do with a pension.”',
    why: 'Relief is when a client is most likely to think of someone. Say the sentence once, then stop.',
  },
  {
    id: 'mention',
    when: 'Any time',
    name: 'Names someone',
    verdict: 'say',
    line: '“It sounds like your sister faces the same choice. If it would help her, I’m glad to have a no-obligation conversation. Shall I send a note you can forward?”',
    why: 'The strongest moment: the client has already picked the person. Your only job is to make the next step easy.',
  },
  {
    id: 'drop',
    when: 'Market fall',
    name: 'After a drop',
    verdict: 'quiet',
    line: '“I wanted to call before you saw the headlines. Here is what it means for your plan, and what we are not changing.”',
    why: 'This call is about the client alone. A referral request here sounds like self-interest.',
  },
  {
    id: 'review',
    when: 'Month 12',
    name: 'Annual review',
    verdict: 'invite',
    line: '“Would it help to bring your daughter next time, since she’ll handle this one day?”',
    why: 'Inviting family is the most natural introduction there is, and it serves the client first.',
  },
  {
    id: 'event',
    when: 'Big day',
    name: 'Retires or sells',
    verdict: 'say',
    line: '“Congratulations. Helping people get to this day is my favourite part of the job.”',
    why: 'Celebrate first. If the client thanks you, the sentence fits. If not, this is still the story they will tell.',
  },
]

const FOCUS = MOMENTS.findIndex((m) => m.id === 'mention')

const STAMP: Record<Verdict, { text: string; color: string }> = {
  say: { text: 'Say the sentence', color: 'text-stamp-green' },
  invite: { text: 'Invite, don’t ask', color: 'text-stamp-green' },
  quiet: { text: 'Don’t ask here', color: 'text-stamp-red' },
}

export function MomentsTimeline() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [picked, setPicked] = useState<number | null>(null)
  // play through the year once, then settle on the moment worth practising most
  const auto = useStepper(inView && picked === null, MOMENTS.length + 1, 1600, 'auto')
  const index = picked ?? (auto > MOMENTS.length ? FOCUS : Math.max(auto - 1, 0))
  const m = MOMENTS[index]
  const shown = picked !== null || auto > 0

  return (
    <Figure
      title="A client year: where the sentence fits, and where to stay quiet"
      caption="Example lines written for this guide. Tap a moment to see what to say. The order follows a typical first year with a new planning client; your service calendar may differ."
    >
      <div ref={ref}>
        <div className="relative">
          <div
            className="absolute left-[8%] top-[19px] hidden h-0.5 bg-ink transition-[width] duration-1000 ease-out motion-reduce:transition-none sm:block"
            style={{ width: inView ? '84%' : '0%' }}
          />
          <ol className="relative grid grid-cols-3 gap-2 sm:grid-cols-6">
            {MOMENTS.map((mo, i) => {
              const active = i === index && shown
              const quiet = mo.verdict === 'quiet'
              return (
                <li key={mo.id} className="flex flex-col items-center text-center">
                  <button
                    type="button"
                    onClick={() => setPicked(i)}
                    aria-pressed={active}
                    aria-label={`${mo.when}: ${mo.name}`}
                    className={`relative z-10 flex h-10 w-10 cursor-pointer items-center justify-center border-2 border-ink font-mono text-[13px] font-bold text-ink transition-all duration-200 ${
                      active ? `${quiet ? 'bg-peach' : 'bg-butter'} -translate-y-0.5 shadow-[4px_4px_0_var(--color-ink)]` : 'bg-sheet hover:bg-sky-soft'
                    }`}
                  >
                    {i + 1}
                  </button>
                  <p className="tl-mono mt-1.5 text-[9.5px] font-bold leading-tight text-ink-2">{mo.when}</p>
                  <p className="text-[11.5px] leading-tight text-ink">{mo.name}</p>
                </li>
              )
            })}
          </ol>
        </div>

        <div key={m.id} className="mt-5 border-2 border-ink bg-paper p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="tl-mono text-[10.5px] font-bold text-ink-2">
              {m.when} · {m.name}
            </p>
            <span className={`tl-stamp ${STAMP[m.verdict].color}`} style={stampStyle(shown, 0.5, m.verdict === 'quiet' ? '4deg' : '-4deg')}>
              {STAMP[m.verdict].text}
            </span>
          </div>
          <p className="tl-line mt-3 text-[15.5px] font-semibold leading-snug text-ink" style={printStyle(shown, 0)}>
            {m.line}
          </p>
          <p className="mt-2 text-[13px] leading-snug text-ink-2">{m.why}</p>
        </div>
      </div>
    </Figure>
  )
}
