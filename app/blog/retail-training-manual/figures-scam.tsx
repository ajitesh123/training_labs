'use client'

import { useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// gift card scam at the till: the exchange plays out, the FTC warning signs light up
// ------------------------------------------------------------------------------
type Sign = 'card' | 'phone' | 'payment' | 'urgent'
type Turn = { who: 'Customer' | 'Associate'; line: string; signs: Sign[] }

const SIGNS: { id: Sign; label: string }[] = [
  { id: 'card', label: 'Told which card to buy' },
  { id: 'phone', label: 'Someone stays on the phone' },
  { id: 'payment', label: 'It pays a bill, fine or fee' },
  { id: 'urgent', label: 'It has to happen right now' },
]

// Example exchange written for this post; the warning signs are the FTC's.
const TURNS: Turn[] = [
  { who: 'Customer', line: '“Four Apple gift cards, $500 each. It has to be Apple.”', signs: ['card'] },
  { who: 'Customer', line: '(into the phone) “Yes, I’m at the counter. I won’t hang up.”', signs: ['phone'] },
  { who: 'Associate', line: '“Before I ring these up, can I ask who they’re for?”', signs: [] },
  { who: 'Customer', line: '“It’s for my bank. They said my account is frozen until I pay today.”', signs: ['payment', 'urgent'] },
  {
    who: 'Associate',
    line: '“I want to be straight with you. No real bank, company or government office takes payment in gift cards. This is a common scam.”',
    signs: [],
  },
  {
    who: 'Associate',
    line: '“Would you hang up and call your bank on the number on your card? My manager can stay with you while you do.”',
    signs: [],
  },
]

const STEP_MS = 1500

export function GiftCardScamScene() {
  const { ref, inView } = useInView<HTMLDivElement>(0.35)
  const [run, setRun] = useState(0)
  const step = useStepper(inView, TURNS.length + 1, STEP_MS, `run-${run}`)
  const lit = new Set(TURNS.slice(0, step).flatMap((t) => t.signs))

  return (
    <Figure
      title="A gift card scam at the till, turn by turn: the warning signs, then the line"
      caption="Example exchange written for this post. The four warning signs are from the FTC’s gift card scam guidance; whether a cashier may refuse the sale is a store policy decision, so the page should say it."
      source="FTC, Avoiding and Reporting Gift Card Scams (updated January 2026) and the Stop Gift Card Scams retailer toolkit, read December 27, 2026."
    >
      <div ref={ref} className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <div className="order-2 min-h-[360px] space-y-2 lg:order-1">
          {TURNS.map((t, i) => {
            const shown = step >= i + 1
            const mine = t.who === 'Associate'
            return (
              <div key={t.line} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[88%] border-2 border-ink px-3 py-2 transition-opacity duration-300 ${mine ? 'bg-mint' : 'bg-paper'} ${
                    shown ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <p className="tl-mono text-[9.5px] font-bold text-ink-2">{t.who}</p>
                  <p className="text-[13.5px] leading-snug text-ink" style={printStyle(shown, 0.1)}>
                    {t.line}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="order-1 flex flex-col gap-3 lg:order-2">
          <div className="border-2 border-ink bg-sheet p-3">
            <p className="tl-mono mb-2 text-[10px] font-bold text-ink">FTC warning signs</p>
            <ul className="space-y-1.5">
              {SIGNS.map((s) => {
                const on = lit.has(s.id)
                return (
                  <li
                    key={s.id}
                    className={`flex items-center gap-2 border-2 px-2 py-1.5 text-[12.5px] transition-all duration-300 ${
                      on ? 'border-ink bg-peach font-semibold text-ink' : 'border-ink/25 text-ink-2'
                    }`}
                  >
                    <span className={`h-3 w-3 shrink-0 border-2 border-ink ${on ? 'bg-stamp-red' : 'bg-sheet'}`} />
                    {s.label}
                  </li>
                )
              })}
            </ul>
          </div>
          <div className="relative border-2 border-ink bg-paper p-3">
            <p className="text-[12.5px] leading-snug text-ink-2">
              {lit.size} of {SIGNS.length} signs. Two or more: say the line, offer the manager, keep the tone kind.
            </p>
            <span className="tl-stamp absolute -top-3 right-2 text-stamp-green" style={stampStyle(step > TURNS.length, 0.1, '-5deg')}>
              Customer protected
            </span>
          </div>
          <button type="button" onClick={() => setRun((r) => r + 1)} className="tl-btn tl-btn-sm self-start">
            Replay the exchange
          </button>
        </div>
      </div>
    </Figure>
  )
}
