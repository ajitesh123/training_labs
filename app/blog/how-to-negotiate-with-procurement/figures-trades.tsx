'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// the trade list: what each concession costs you and how the buyer can count it
// ------------------------------------------------------------------------------
type Counts = 'reduction' | 'avoidance' | 'other' | 'none'
type Trade = { give: string; cost: 1 | 2 | 3; counts: Counts; get: string; say: string }

const COUNTS: Record<Counts, { label: string; fill: string }> = {
  reduction: { label: 'Cost reduction', fill: 'bg-butter' },
  avoidance: { label: 'Cost avoidance', fill: 'bg-sky-soft' },
  other: { label: 'Other benefit', fill: 'bg-mint' },
  none: { label: 'Not a saving', fill: 'bg-paper border-dashed' },
}

const TRADES: Trade[] = [
  { give: 'Price cut on the first quote', cost: 3, counts: 'reduction', get: 'A longer term, a committed volume or a signature date', say: '“I can do 6% if we sign for two years.”' },
  { give: 'Lower unit price at a volume tier', cost: 1, counts: 'reduction', get: 'A committed minimum by a date', say: '“The unit price drops at 200 seats. Can you commit to 200 by June?”' },
  { give: 'Cap on the year-two increase', cost: 2, counts: 'avoidance', get: 'A multi-year agreement', say: '“I can cap year two at 3% on a two-year agreement.”' },
  { give: 'Longer payment terms', cost: 2, counts: 'other', get: 'A purchase order by a date, or annual billing', say: '“Net 60 works if the PO is issued by the 20th.”' },
  { give: 'Extra onboarding or training', cost: 1, counts: 'none', get: 'A case study or a reference call', say: '“We’ll add two training sessions if you can take a reference call after launch.”' },
  { give: 'Smaller first phase at their budget', cost: 1, counts: 'none', get: 'Phase two priced and agreed today', say: '“At your budget we start with one site, and we price the second site now.”' },
]

type Sort = 'cheap' | 'counts'
const COUNT_RANK: Record<Counts, number> = { reduction: 0, avoidance: 1, other: 2, none: 3 }

export function TradeGrid() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const [sort, setSort] = useState<Sort>('cheap')
  const [open, setOpen] = useState(1)
  const live = useReplay(inView, sort)
  const list = [...TRADES].sort((a, b) => (sort === 'cheap' ? a.cost - b.cost : COUNT_RANK[a.counts] - COUNT_RANK[b.counts]))

  return (
    <Figure
      title="Six things you can give, what each costs you, and what to ask for back"
      caption="Cost to you is our judgment for a typical software or services deal; yours depends on your margins. How the buyer counts each one depends on their own rules. Tap a row for the line to say."
      source="Kinds of saving: VendorFinder, Measuring Procurement Performance (December 2026)."
    >
      <div ref={ref}>
        <Segmented<Sort>
          label="Sort the trade list"
          value={sort}
          onChange={setSort}
          options={[
            { value: 'cheap', label: 'Cheapest for you first' },
            { value: 'counts', label: 'Easiest for them to report' },
          ]}
        />
        <div className="mt-4 space-y-2">
          {list.map((t, i) => {
            const idx = TRADES.indexOf(t)
            const isOpen = open === idx
            return (
              <button
                key={t.give}
                type="button"
                onClick={() => setOpen(idx)}
                aria-expanded={isOpen}
                className={`block w-full cursor-pointer border-2 border-ink p-2.5 text-left transition-[background-color,box-shadow] duration-300 ${
                  isOpen ? 'bg-sheet shadow-[5px_5px_0_var(--color-ink)]' : 'bg-paper'
                } ${inView ? 'blog-fade-up' : 'opacity-0'}`}
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <span className="grid items-center gap-2 sm:grid-cols-[minmax(0,1fr)_88px_128px]">
                  <span className="text-[13.5px] font-semibold leading-snug text-ink">{t.give}</span>
                  <span className="flex items-center gap-1" aria-label={`Costs you ${t.cost} of 3`}>
                    <span className="tl-mono mr-1 text-[9.5px] text-ink-2 sm:hidden">Costs you</span>
                    {[1, 2, 3].map((n) => (
                      <span
                        key={n}
                        className={`h-3.5 w-4 border-2 border-ink transition-colors duration-300 ${live && n <= t.cost ? 'bg-peach' : 'bg-sheet'}`}
                        style={{ transitionDelay: `${300 + n * 120}ms` }}
                      />
                    ))}
                  </span>
                  <span className={`tl-mono justify-self-start border-2 border-ink px-1.5 py-0.5 text-[9.5px] font-bold text-ink ${COUNTS[t.counts].fill}`}>
                    {COUNTS[t.counts].label}
                  </span>
                </span>
                {isOpen && (
                  <span className="mt-2 block border-t-2 border-dashed border-ink/30 pt-2 text-[13px] leading-snug text-ink">
                    <span className="tl-mono mr-1.5 text-[10px] font-bold text-ink-2">Ask for</span>
                    {t.get}
                    <span className="mt-1 block font-semibold">{t.say}</span>
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// eight lines procurement uses: a reply that gives, a reply that trades
// ------------------------------------------------------------------------------
type Key = 'discount' | 'rival' | 'budget' | 'bafo' | 'net90' | 'deadline' | 'addon' | 'silence'
type Tactic = { tab: string; ask: string; weak: string; strong: string; stamp: string; probe: string }

const TACTICS: Record<Key, Tactic> = {
  discount: { tab: 'Discount', ask: '“We need 15% off to approve any new supplier.”', weak: '“Let me see. I think 10% is possible.”', strong: '“I can look at price if something else moves. If you sign for two years, I can do 6%.”', stamp: 'Trades', probe: '“Is 15% a rule for every new supplier, or a target for this category?”' },
  rival: { tab: 'Competitor', ask: '“Your competitor is 20% cheaper.”', weak: '“We can match that.”', strong: '“Can you share what their quote covers? Same scope, same service levels, same term? If it truly matches, I’ll price a smaller scope at their number.”', stamp: 'Tests', probe: '“What made your team pick us in the evaluation?”' },
  budget: { tab: 'Budget', ask: '“The budget is $95,000. That’s it.”', weak: '“Okay, we’ll make it work at $95,000.”', strong: '“At $95,000 we can start with the first site, and price the second site today so it doesn’t come back through this process.”', stamp: 'Re-scopes', probe: '“Is that this year’s budget or the total? When does next year’s open?”' },
  bafo: { tab: 'Best and final', ask: '“Send your best and final offer by Friday.”', weak: '“We can take another 3% off.”', strong: '“Here is our best offer, with the two-year price and the PO date in it. A lower number means taking out on-site training.”', stamp: 'Holds', probe: '“Apart from price, what is being compared in the final round?”' },
  net90: { tab: 'Net 90', ask: '“Our standard terms are net 90.”', weak: '“Sure, net 90 is fine.”', strong: '“Net 90 costs us about 1.3% of the contract. I can do net 60 if the purchase order is issued by the 20th.”', stamp: 'Trades', probe: '“Is net 90 set by your finance system, or can suppliers on annual billing get net 60?”' },
  deadline: { tab: 'Deadline', ask: '“Sign this week at this price, or it waits until next quarter.”', weak: '“Okay, I’ll get it approved today.”', strong: '“Let me check the go-live date with your project lead. If this week matters to your team too, I can hold this price for a signature by Friday.”', stamp: 'Trades', probe: 'To your champion: “What happens on your side if this slips a quarter?”' },
  addon: { tab: 'Add-on', ask: '“Can you include the reporting module at the same price?”', weak: '“Sure, we’ll throw it in.”', strong: '“Yes, at $8,000 a year, or we can swap it for the extra training days already in the quote.”', stamp: 'Trades', probe: '“Who asked for reporting, and what do they need from it in the first six months?”' },
  silence: { tab: 'Silence', ask: 'No reply for eight days after your offer.', weak: 'To procurement: “Just checking in. We could probably do a bit more on price.”', strong: 'To your champion: “Our offer has been with procurement since the 4th. Is anything holding it up that I should know about?”', stamp: 'Asks inside', probe: '“Has anything changed in the budget or the timeline?”' },
}

export function TacticReplies() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [key, setKey] = useState<Key>('discount')
  const live = useReplay(inView, key)
  const t = TACTICS[key]

  return (
    <Figure
      title="Eight lines you will hear from procurement. Pick one to hear both replies"
      caption="Example lines and replies written for this guide; the prices and dates are made up. The 1.3% figure comes from the payment terms calculator above at its default inputs."
    >
      <div ref={ref}>
        <Segmented<Key>
          label="What procurement says"
          value={key}
          onChange={setKey}
          options={(Object.keys(TACTICS) as Key[]).map((k) => ({ value: k, label: TACTICS[k].tab }))}
        />
        <p className="mt-4 border-2 border-ink bg-peach px-3 py-2 text-[14px] font-semibold leading-snug text-ink">{t.ask}</p>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {[
            { label: 'Reply that gives', text: t.weak, stamp: 'Gives', good: false, at: 0.1 },
            { label: 'Reply that holds value', text: t.strong, stamp: t.stamp, good: true, at: 1.0 },
          ].map((r) => (
            <div key={`${key}-${r.label}`} className={`border-2 border-ink p-3 ${r.good ? 'bg-sheet shadow-[5px_5px_0_var(--color-ink)]' : 'bg-paper'}`}>
              <p className="tl-mono mb-1.5 text-[10px] font-bold text-ink-2">{r.label}</p>
              <p className="tl-line text-[13.5px] leading-snug text-ink" style={printStyle(live, r.at)}>
                {r.text}
              </p>
              <span className={`tl-stamp mt-3 ${r.good ? 'text-stamp-green' : 'text-stamp-red'}`} style={stampStyle(live, r.at + 0.8, r.good ? '4deg' : '-5deg')}>
                {r.stamp}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[13px] leading-snug text-ink-2">
          <span className="tl-mono mr-1.5 text-[10px] font-bold text-ink">Then ask</span>
          {t.probe}
        </p>
      </div>
    </Figure>
  )
}
