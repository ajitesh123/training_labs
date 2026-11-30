'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// one mock call, scored line by line against a QA form
// ------------------------------------------------------------------------------
type Take = 'weak' | 'strong'
type Line = { who: 'Customer' | 'Agent'; text: string; earns?: number }

const QA = [
  'Opens with brand and own name',
  'Acknowledges the problem before fixing it',
  'Verifies identity before account details',
  'Asks before placing on hold',
  'Resolves with the right process and a timeline',
  'Recaps with a reference and closes',
]

const LINES: Record<Take, Line[]> = {
  weak: [
    { who: 'Agent', text: 'Customer care, hello.' },
    { who: 'Customer', text: 'I was charged twice for my recharge. This is the third time I’m calling.' },
    { who: 'Agent', text: 'Registered number and date of birth?', earns: 2 },
    { who: 'Agent', text: '(Silence for 90 seconds. The customer was put on hold without being told.)' },
    { who: 'Agent', text: 'It will be refunded automatically, sir.' },
    { who: 'Agent', text: 'Anything else?' },
  ],
  strong: [
    { who: 'Agent', text: 'Thank you for calling Brightline Mobile, this is Priya.', earns: 0 },
    { who: 'Customer', text: 'I was charged twice for my recharge. This is the third time I’m calling.' },
    { who: 'Agent', text: 'I’m sorry, a double charge after three calls is frustrating. Let’s close it on this call.', earns: 1 },
    { who: 'Agent', text: 'To open your account, please confirm the registered number and your date of birth.', earns: 2 },
    { who: 'Agent', text: 'I need about two minutes to check the payments. May I place you on hold?', earns: 3 },
    { who: 'Agent', text: 'I can see both charges. I’ve raised a refund for the second one; it reaches your account in 5 to 7 working days.', earns: 4 },
    { who: 'Agent', text: 'So: one refund raised, reference ending 4471, and an SMS confirmation today. Anything else?', earns: 5 },
  ],
}

const STEP = 0.55

export function MockCallFigure() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [take, setTake] = useState<Take>('weak')
  const lines = LINES[take]
  const live = useReplay(inView, take)
  const earnedAt = new Map(lines.flatMap((l, i) => (l.earns === undefined ? [] : [[l.earns, i] as const])))
  const score = earnedAt.size
  const stampAt = 0.2 + lines.length * STEP + 0.3
  const pass = score === QA.length

  return (
    <Figure
      title="The same billing complaint, two mock calls, one QA form"
      caption="Example mock call for an invented telecom client. The six QA items are a typical voice-process checklist written for this example; use your client’s QA form. The refund window is an example input."
    >
      <div ref={ref}>
        <div className="mb-5">
          <Segmented<Take>
            label="Mock call"
            value={take}
            onChange={setTake}
            options={[
              { value: 'weak', label: 'Week 1 trainee' },
              { value: 'strong', label: 'Ready for nesting' },
            ]}
          />
        </div>
        <div className="grid gap-5 md:grid-cols-[1.3fr_1fr]">
          <ol key={take} className="space-y-2.5 border-2 border-ink bg-paper p-4">
            {lines.map((l, i) => (
              <li
                key={`${take}-${i}`}
                className={`grid grid-cols-[4.5rem_1fr] gap-2 ${inView ? 'blog-fade-up' : 'opacity-0'}`}
                style={{ animationDelay: `${0.2 + i * STEP}s` }}
              >
                <span className={`tl-mono pt-0.5 text-[10px] font-semibold ${l.who === 'Agent' ? 'text-ink' : 'text-ink-2'}`}>
                  {l.who}
                </span>
                <span
                  className={`text-[14px] leading-snug ${l.who === 'Agent' ? 'border-l-[3px] border-ink pl-2.5 text-ink' : 'text-ink-2'}`}
                >
                  {l.text}
                </span>
              </li>
            ))}
          </ol>
          <div className="border-2 border-ink bg-sheet p-4">
            <div className="mb-3 flex items-baseline justify-between border-b-2 border-ink pb-2">
              <p className="tl-mono text-[11px] font-semibold text-ink">QA form</p>
              <p className="font-mono text-sm text-ink-2">
                <CountUp value={live ? score : 0} start={inView} durationMs={lines.length * STEP * 1000} className="text-lg font-bold text-ink" /> / {QA.length}
              </p>
            </div>
            <ul className="space-y-2">
              {QA.map((q, i) => {
                const at = earnedAt.get(i)
                const ok = at !== undefined
                const delay = { transitionDelay: live ? `${0.4 + (ok ? at : lines.length) * STEP}s` : '0s' }
                return (
                  <li key={q} className="flex items-start gap-2.5">
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 border-ink text-[11px] font-bold leading-none transition-colors duration-300 ${
                        ok && live ? 'bg-mint text-ink' : 'bg-paper text-stamp-red'
                      }`}
                      style={delay}
                    >
                      <span className={`transition-opacity duration-300 ${live ? 'opacity-100' : 'opacity-0'}`} style={delay}>
                        {ok ? '✓' : '✕'}
                      </span>
                    </span>
                    <span className={`text-[13.5px] leading-snug ${ok ? 'text-ink' : 'text-ink-2'}`}>{q}</span>
                  </li>
                )
              })}
            </ul>
            <div className="mt-4 min-h-[38px]">
              <span
                key={take}
                className={`tl-stamp ${pass ? 'text-stamp-green' : 'text-stamp-red'}`}
                style={stampStyle(live, stampAt, pass ? '-5deg' : '4deg')}
              >
                {pass ? 'Ready for nesting' : 'Repeat call type'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Figure>
  )
}
