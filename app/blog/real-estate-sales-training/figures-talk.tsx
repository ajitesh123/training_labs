'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// the buyer agreement conversation: weak vs stronger
// ------------------------------------------------------------------------------
type Version = 'weak' | 'strong'

const CHECKS = [
  'Says the fee as an amount or rate',
  'Fee is fixed, not “whatever the seller offers”',
  'Caps pay from any source at that amount',
  'Says fees are negotiable, not set by law',
  'Explains what the buyer gets for it',
]

// Which checklist items each version covers, by index.
const COVERS: Record<Version, number[]> = { weak: [], strong: [0, 1, 2, 3, 4] }

const LINES: Record<Version, string[]> = {
  weak: [
    'Before we go see it, I just need you to sign this. It’s standard.',
    'Don’t worry about my fee, the seller usually takes care of it.',
    'We can sort out the details later if you find a house you like.',
  ],
  strong: [
    'Before the first tour I owe you a written agreement, so here is what you get: search, tours, pricing advice, negotiation and closing.',
    'My fee is 2.5% of the price. If a seller offers to pay part of it, that comes off what you owe, and I can’t be paid more than 2.5% from anyone.',
    'Fees aren’t set by law, they’re negotiable, so if part of this isn’t worth it to you, tell me now.',
    'Questions before we sign?',
  ],
}

export function BuyerAgreementFigure() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [v, setV] = useState<Version>('weak')
  const covered = COVERS[v]

  return (
    <Figure
      title="The same signature, asked for two ways"
      caption="Example script, not legal advice. The 2.5% fee is an example input. The four required terms come from NAR’s guidance on written buyer agreements; the fifth, explaining services, is NAR’s suggestion rather than a settlement requirement. Use your broker’s form and your state’s rules."
      source="NAR, Written Buyer Agreements 101 and What the NAR Settlement Means for Home Buyers and Sellers (read November 2026)."
    >
      <div ref={ref}>
        <div className="mb-5">
          <Segmented<Version>
            label="Version"
            value={v}
            onChange={setV}
            options={[
              { value: 'weak', label: 'Weak version' },
              { value: 'strong', label: 'Stronger version' },
            ]}
          />
        </div>
        <div className="grid gap-5 md:grid-cols-[1.25fr_1fr]">
          <div className="border-2 border-ink bg-paper p-4">
            <p className="tl-mono mb-3 border-b-2 border-ink pb-2 text-[11px] font-semibold text-ink">Agent says</p>
            <ul key={v} className="space-y-3">
              {LINES[v].map((line, i) => (
                <li
                  key={line}
                  className={`border-l-[3px] border-ink pl-3 text-[14px] leading-snug text-ink ${inView ? 'blog-fade-up' : 'opacity-0'}`}
                  style={{ animationDelay: `${0.1 + i * 0.35}s` }}
                >
                  “{line}”
                </li>
              ))}
            </ul>
          </div>
          <div className="border-2 border-ink bg-sheet p-4">
            <p className="tl-mono mb-3 border-b-2 border-ink pb-2 text-[11px] font-semibold text-ink">
              Covered: {covered.length} of {CHECKS.length}
            </p>
            <ul className="space-y-2.5">
              {CHECKS.map((c, i) => {
                const ok = covered.includes(i)
                return (
                  <li key={c} className="flex items-start gap-2.5">
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 border-ink text-[11px] font-bold leading-none transition-colors duration-300 ${
                        ok ? 'bg-mint text-ink' : 'bg-paper text-stamp-red'
                      }`}
                      style={{ transitionDelay: inView ? `${0.3 + i * 0.18}s` : '0s' }}
                    >
                      {ok ? '✓' : '✕'}
                    </span>
                    <span className={`text-[13.5px] leading-snug ${ok ? 'text-ink' : 'text-ink-2'}`}>{c}</span>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// the commission question: pick a reply
// ------------------------------------------------------------------------------
type Reply = { id: string; label: string; says: string; stamp: string; good: boolean; why: string }

const REPLIES: Reply[] = [
  {
    id: 'cave',
    label: 'Match it',
    says: '“Sure, I can do 1.5% too.”',
    stamp: 'Caves',
    good: false,
    why: 'The seller learns your first number was padding, and the next ask will be for something else. Nothing about the service was discussed.',
  },
  {
    id: 'wall',
    label: 'Refuse',
    says: '“My commission isn’t negotiable.”',
    stamp: 'Not true',
    good: false,
    why: 'Commissions are not set by law and are fully negotiable, and the listing agreement has to say so. A flat no also ends the conversation you came to have.',
  },
  {
    id: 'trade',
    label: 'Ask, then trade',
    says: '“Fair question. Can I show you what my 2.5% pays for, next to what the 1.5% includes? If there’s a piece you don’t need, we can price it without that piece.”',
    stamp: 'Trades scope',
    good: true,
    why: 'It keeps the fee tied to the work: photos, pricing, showings, negotiation. If the seller still wants less, both of you know what changes.',
  },
]

export function CommissionReplyFigure() {
  const [pick, setPick] = useState<string>('')
  const chosen = REPLIES.find((r) => r.id === pick)

  return (
    <Figure
      title="The seller says: “Another agent will list it for 1.5%. Can you match that?”"
      caption="Example exchange. Fee percentages are example inputs, not market rates. Pick a reply to see how it lands."
      source="NAR, Summary of MLS Policy Changes (September 2024), in effect since August 17, 2024."
    >
      <div role="group" aria-label="Pick a reply" className="grid gap-2 sm:grid-cols-3">
        {REPLIES.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setPick(r.id)}
            aria-pressed={pick === r.id}
            className={`tl-btn tl-btn-sm w-full ${pick === r.id ? 'bg-ink text-sheet' : r.good ? 'bg-mint' : 'bg-sheet'}`}
          >
            {r.label}
          </button>
        ))}
      </div>
      <div className="mt-5 min-h-[168px] border-2 border-ink bg-paper p-4">
        {chosen ? (
          <div key={chosen.id} className="blog-fade-up">
            <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
              <p className="max-w-lg text-[15px] font-medium leading-snug text-ink">{chosen.says}</p>
              <span
                className={`tl-stamp ${chosen.good ? 'text-stamp-green' : 'text-stamp-red'}`}
                style={{ animation: 'tl-stamp 0.32s 0.25s cubic-bezier(0.3, 1.6, 0.6, 1) forwards' }}
              >
                {chosen.stamp}
              </span>
            </div>
            <p className="text-[13.5px] leading-relaxed text-ink-2">{chosen.why}</p>
          </div>
        ) : (
          <p className="tl-mono pt-12 text-center text-[11px] text-ink-2">Pick a reply above</p>
        )}
      </div>
    </Figure>
  )
}
