'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// the off-label question: one surgeon, two replies, played turn by turn
// ------------------------------------------------------------------------------
type Mode = 'weak' | 'strong'
type Turn = { rep: boolean; text: string; note?: string }

const ASK = 'This plate is cleared for the wrist. Any reason I couldn’t use it in an ankle?'

const TALKS: Record<Mode, { turns: Turn[]; stamp: string; ok: boolean; after: string }> = {
  weak: {
    turns: [
      { rep: false, text: ASK },
      { rep: true, text: 'Officially, no. But you’d be surprised how many people do.', note: 'A claim, from the one person in the room paid to make it' },
      { rep: false, text: 'Really? Does it hold?' },
      { rep: true, text: 'Never heard a complaint. I’ll send you some papers tonight.', note: 'Now you are promoting it, and choosing the evidence' },
    ],
    stamp: 'You answered it',
    ok: false,
    after: 'The surgeon asked an honest question and got a sales answer about a use nobody has cleared. Your company owns that sentence.',
  },
  strong: {
    turns: [
      { rep: false, text: ASK },
      { rep: true, text: 'It isn’t cleared for the ankle, so I can’t advise you on that.', note: 'Says where the clearance stops, in the first line' },
      { rep: false, text: 'Fine, but I’d still like to know.' },
      {
        rep: true,
        text: 'Our medical affairs team can answer you directly. What exactly should I ask them?',
        note: 'Hands it to people trained for it, and gets the question in the surgeon’s words',
      },
    ],
    stamp: 'Handed over',
    ok: true,
    after: 'It took two sentences and nobody lost face. Write the question down word for word, send it the same day, and tell the surgeon who will reply.',
  },
}

export function OffLabelTalk() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const [mode, setMode] = useState<Mode>('weak')
  const talk = TALKS[mode]
  const step = useStepper(inView, talk.turns.length + 1, 1000, mode)
  const done = step > talk.turns.length

  return (
    <Figure
      title="“Could I use it for this?” Same question, two replies"
      caption="An example conversation with an invented product. Use the wording your own regulatory team has approved."
      source="FDA draft guidance on unsolicited off-label requests, December 2011, and final guidance on scientific information about unapproved uses, January 2025."
    >
      <div ref={ref}>
        <Segmented<Mode>
          label="Which reply"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'weak', label: 'The friendly reply' },
            { value: 'strong', label: 'The practiced reply' },
          ]}
        />
        <ol className="mt-5 space-y-3">
          {talk.turns.map((t, i) => (
            <li
              key={`${mode}-${t.text}`}
              className={`flex flex-col transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
                step > i ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
              } ${t.rep ? 'items-end' : 'items-start'}`}
            >
              <p className="tl-mono mb-1 text-[10px] font-semibold text-ink-2">{t.rep ? 'You' : 'Surgeon'}</p>
              <p
                className={`max-w-[88%] border-2 border-ink px-3.5 py-2.5 text-[15.5px] leading-snug text-ink sm:max-w-[74%] ${
                  t.rep ? (talk.ok ? 'bg-mint' : 'bg-peach') : 'bg-paper'
                }`}
              >
                {t.text}
              </p>
              {t.note && (
                <p className="mt-1 max-w-[88%] text-right text-[12.5px] leading-snug text-ink-2 sm:max-w-[74%]">{t.note}</p>
              )}
            </li>
          ))}
        </ol>
        <div
          className={`mt-5 flex flex-col gap-4 border-2 border-ink bg-butter p-4 transition-opacity duration-500 sm:flex-row sm:items-center ${
            done ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span
            key={`${mode}-${done}`}
            className={`tl-stamp shrink-0 self-start bg-sheet text-[11px] sm:self-center ${talk.ok ? 'text-stamp-green' : 'text-stamp-red'}`}
            style={{ ...stampStyle(done, 0.15, '-4deg'), mixBlendMode: 'normal' }}
          >
            {talk.stamp}
          </span>
          <p className="text-[14.5px] leading-snug text-ink">{talk.after}</p>
        </div>
      </div>
    </Figure>
  )
}
