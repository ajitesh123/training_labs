'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useReplay, useStepper } from './fx'

// ------------------------------------------------------------------------------
// teach, tailor, take control: one call, two ways
// ------------------------------------------------------------------------------
type Style = 'relationship' | 'challenger'

type Turn = {
  move: string
  buyer: string
  replies: Record<Style, { line: string; stamp: string }>
}

// Example lines written for this guide, not Challenger’s course material.
const TURNS: Turn[] = [
  {
    move: 'Teach',
    buyer: 'Ops director: “We’re fine with our setup. Just seeing what’s out there.”',
    replies: {
      relationship: { line: '“Totally understand. What would you like to see today?”', stamp: 'Waited to be told' },
      challenger: {
        line: '“Most teams your size blame missed appointments on technicians. In the fleets we see, it’s usually the scheduling rules. Can I show you where that shows up in your numbers?”',
        stamp: 'Taught something new',
      },
    },
  },
  {
    move: 'Tailor',
    buyer: 'Finance lead joins: “What does this mean for cost?”',
    replies: {
      relationship: { line: '“It’s a great platform, with lots of features your team will love.”', stamp: 'Same pitch for everyone' },
      challenger: {
        line: '“For finance it shows up as overtime. Two missed visits a day become return trips: paid hours with no invoice. Want to run that on your numbers?”',
        stamp: 'Tailored to finance',
      },
    },
  },
  {
    move: 'Take control',
    buyer: 'Ops director: “Can you do 20% off if we sign this quarter?”',
    replies: {
      relationship: { line: '“Let me see what I can do with my manager.”', stamp: 'Price gave way' },
      challenger: {
        line: '“I’d rather not cut price before we know it works for you. Let’s agree what a 60-day pilot has to show. If it shows it, we talk terms.”',
        stamp: 'Held the line',
      },
    },
  },
]

export function ChallengerTurns() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [style, setStyle] = useState<Style>('relationship')
  const live = useReplay(inView, style)
  const step = useStepper(inView, TURNS.length, 1100, style)
  const good = style === 'challenger'

  return (
    <Figure
      title="One discovery call, two ways: the three moves Challenger teaches"
      caption="Example lines written for this guide to show the moves, not Challenger’s course material. A field service software sale is used because Challenger is built for complex B2B deals with more than one decision maker."
      source="Move names from Challenger’s training page, read December 2026."
    >
      <div ref={ref}>
        <div className="mb-5">
          <Segmented<Style>
            label="Seller style"
            value={style}
            onChange={setStyle}
            options={[
              { value: 'relationship', label: 'Relationship reply' },
              { value: 'challenger', label: 'Challenger reply' },
            ]}
          />
        </div>
        <ol className="space-y-3">
          {TURNS.map((t, i) => {
            const on = live && step > i
            const r = t.replies[style]
            return (
              <li
                key={t.move}
                className={`border-2 border-ink p-3 transition-opacity duration-500 ${on ? 'opacity-100' : 'opacity-30'} ${
                  good && step === i + 1 ? 'shadow-[5px_5px_0_var(--color-ink)]' : ''
                } ${good ? 'bg-sheet' : 'bg-paper'}`}
              >
                <p className="tl-mono mb-1.5 text-[10.5px] font-bold text-ink">
                  {i + 1} · {t.move}
                </p>
                <p className="mb-2 text-xs text-ink-2">{t.buyer}</p>
                <div className="grid gap-2 sm:grid-cols-[1fr_auto] sm:items-end">
                  <p
                    className={`text-sm leading-snug motion-reduce:![clip-path:none] ${good ? 'font-semibold text-ink' : 'text-ink-2'}`}
                    style={printStyle(on, 0.1)}
                  >
                    Seller: {r.line}
                  </p>
                  <span
                    className={`tl-stamp self-start justify-self-start text-[9.5px] sm:self-end sm:justify-self-end ${good ? 'text-stamp-green' : 'text-stamp-red'}`}
                    style={stampStyle(on, 0.8, i % 2 ? '4deg' : '-4deg')}
                  >
                    {r.stamp}
                  </span>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </Figure>
  )
}
