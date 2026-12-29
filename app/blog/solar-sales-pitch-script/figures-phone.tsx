'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { hlStyle, stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// the phone opener: three things the first sentence has to carry
// ------------------------------------------------------------------------------
type Need = 'seller' | 'purpose' | 'product'
type Piece = { text: string; need?: Need }
type Opener = 'vague' | 'clear'

const NEEDS: { id: Need; label: string; rule: string }[] = [
  { id: 'seller', label: 'Who is selling', rule: 'The identity of the seller' },
  { id: 'purpose', label: 'That it is a sales call', rule: 'That the purpose of the call is to sell' },
  { id: 'product', label: 'What is being sold', rule: 'The nature of the goods or services' },
]

const OPENERS: Record<Opener, Piece[]> = {
  vague: [
    { text: '“Hi Maria, it’s Sam! Just following up on the energy savings program in your area. Got a quick minute?”' },
  ],
  clear: [
    { text: '“Hi Maria, this is Sam with ' },
    { text: 'BrightRoof Solar', need: 'seller' },
    { text: '. This is ' },
    { text: 'a sales call', need: 'purpose' },
    { text: ' about the ' },
    { text: 'home solar system quote', need: 'product' },
    { text: ' you asked for on our site on Tuesday. Do you have ten minutes now, or is later better?”' },
  ],
}

const ORDER: Need[] = ['seller', 'purpose', 'product']

export function PhoneOpener() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const [opener, setOpener] = useState<Opener>('vague')
  const live = useReplay(inView, opener)
  const pieces = OPENERS[opener]
  const said = (n: Need) => pieces.some((p) => p.need === n)
  const count = NEEDS.filter((n) => said(n.id)).length

  return (
    <Figure
      title="The first sentence of an outbound sales call: does it say all three?"
      caption="Example openers written for this guide. The vague one sounds friendlier and fails all three disclosures: “energy savings program” hides both the seller and the sale. This is training material, not legal advice."
      source="FTC Telemarketing Sales Rule, 16 CFR 310.4(c) and (d), and 310.2 (read December 2026)."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Opener>
            label="Opener"
            value={opener}
            onChange={setOpener}
            options={[
              { value: 'vague', label: 'The usual opener' },
              { value: 'clear', label: 'The compliant opener' },
            ]}
          />
          <p className="font-mono text-sm font-bold text-ink">{count} of 3 said</p>
        </div>

        <div className="border-2 border-ink bg-paper p-3.5 sm:p-4">
          <p className="tl-mono mb-1.5 text-[10px] font-bold text-ink-2">Rep, first breath of the call</p>
          <p className="text-[16px] font-semibold leading-relaxed text-ink">
            {pieces.map((p) =>
              p.need ? (
                <span key={p.text} className="tl-mark" style={hlStyle(live, 0.3 + ORDER.indexOf(p.need) * 0.45)}>
                  {p.text}
                </span>
              ) : (
                <span key={p.text}>{p.text}</span>
              )
            )}
          </p>
        </div>

        <ul className="mt-4 grid gap-2 sm:grid-cols-3">
          {NEEDS.map((n, i) => {
            const ok = said(n.id)
            return (
              <li key={n.id} className={`flex flex-col gap-2 border-2 border-ink p-3 ${ok ? 'bg-mint' : 'bg-sheet'}`}>
                <p className="tl-mono text-[10.5px] font-bold text-ink">
                  {i + 1}. {n.label}
                </p>
                <p className="text-[11.5px] leading-snug text-ink-2">Rule: {n.rule}</p>
                <span
                  className={`tl-stamp self-start ${ok ? 'text-stamp-green' : 'text-stamp-red'}`}
                  style={stampStyle(live, 0.5 + i * 0.45, i % 2 ? '4deg' : '-4deg')}
                >
                  {ok ? 'Said' : 'Missing'}
                </span>
              </li>
            )
          })}
        </ul>

        <div className="tl-mono mt-4 grid gap-2 text-[10.5px] font-semibold text-ink sm:grid-cols-2">
          <p className="border-2 border-ink bg-sky-soft px-3 py-2">Call time: 8:00 a.m. to 9:00 p.m., her local time</p>
          <p className="border-2 border-ink bg-sky-soft px-3 py-2">On the Do Not Call list? Her inquiry must be under 90 days old</p>
        </div>
      </div>
    </Figure>
  )
}
