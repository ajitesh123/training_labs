'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { hlStyle, printStyle, stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// policies: the handbook sentence vs the words an associate says at the counter
// ------------------------------------------------------------------------------
type View = 'policy' | 'say'

type Policy = {
  name: string
  policy: string
  // spoken version split so the promise the customer hears can be highlighted
  say: [string, string, string]
  pushback: string
}

const POLICIES: Policy[] = [
  {
    name: 'Return without a receipt',
    policy:
      'Merchandise returned without proof of purchase is eligible for store credit only, at the lowest selling price in the prior 30 days, subject to valid photo identification and manager approval.',
    say: [
      'I can do this as store credit. Without a receipt it goes back at the lowest price it sold for this month, and I’ll need a photo ID. ',
      'My manager approves it, and that takes about two minutes.',
      '',
    ],
    pushback: '“I understand. If you can find the receipt or the card you paid with, I can refund it to that card instead.”',
  },
  {
    name: 'Final sale item',
    policy: 'Items marked final sale are not eligible for return or exchange except where required by law.',
    say: [
      'This one was marked final sale, so I can’t take it back as a return. ',
      'If something is wrong with it, that’s different: let me have a look.',
      '',
    ],
    pushback: '“I know that’s not what you hoped to hear. I can check whether we have it in another size if fit is the problem.”',
  },
  {
    name: 'Price adjustment',
    policy:
      'Price adjustments are honored on identical items reduced within 14 days of purchase, with original receipt. Clearance and limited-time promotions are excluded.',
    say: [
      'If it dropped in price within 14 days and you have the receipt, ',
      'I’ll refund the difference right now.',
      ' Clearance prices don’t count, so let me check which one this is.',
    ],
    pushback: '“That price was a one-day offer, so it isn’t covered. What I can do is tell you when the next sale starts.”',
  },
]

export function PolicyTranslator() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [view, setView] = useState<View>('policy')
  const live = useReplay(inView, view)
  const say = view === 'say'

  return (
    <Figure
      title="Write each policy twice: the handbook sentence and the words said at the counter"
      caption="Example policies and wording, not legal advice; your store’s own terms decide the details. The highlighted part is the promise the customer hears, which is what a supervisor checks."
      source="Written for this post. NRF and Happy Returns (October 2025) put fraudulent returns at 9% of all returns, which is why return pages need both versions."
    >
      <div ref={ref}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Segmented<View>
            label="Version"
            value={view}
            onChange={setView}
            options={[
              { value: 'policy', label: 'Handbook version' },
              { value: 'say', label: 'Counter version' },
            ]}
          />
          <p className="text-xs text-ink-2">Flip to hear how each one sounds out loud</p>
        </div>
        <div className="grid gap-3 lg:grid-cols-3">
          {POLICIES.map((p, i) => (
            <div
              key={p.name}
              className={`relative flex flex-col border-2 border-ink p-3 transition-colors duration-300 ${say ? 'bg-sheet' : 'bg-paper'}`}
            >
              <p className="tl-mono pr-16 text-[10.5px] font-bold text-ink">{p.name}</p>
              <p
                className={`mt-2 leading-snug ${say ? 'text-[14px] text-ink' : 'font-mono text-[12px] text-ink-2'}`}
                style={printStyle(live, 0.05 + i * 0.25)}
              >
                {say ? (
                  <>
                    “{p.say[0]}
                    <span className="tl-mark" style={hlStyle(live, 1 + i * 0.25)}>
                      {p.say[1]}
                    </span>
                    {p.say[2]}”
                  </>
                ) : (
                  p.policy
                )}
              </p>
              {say && (
                <p className="mt-3 border-t-2 border-dashed border-ink pt-2 text-[12.5px] leading-snug text-ink-2">
                  <span className="tl-mono mr-1 text-[10px] font-bold text-ink">If they push back</span>
                  {p.pushback}
                </p>
              )}
              <span
                className={`tl-stamp absolute -top-3 right-2 text-[0.58rem] ${say ? 'text-stamp-green' : 'text-stamp-red'}`}
                style={stampStyle(live, 0.8 + i * 0.25, i % 2 ? '5deg' : '-5deg')}
              >
                {say ? 'Sayable' : 'Unsayable'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Figure>
  )
}
