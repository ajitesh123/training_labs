'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// five things sellers say at the table: the reflex, the reply, the paper to show
// ------------------------------------------------------------------------------
type Key = 'higher' | 'fee' | 'spring' | 'private' | 'think'
type Card = { seller: string; reflex: string; flaw: string; reply: string; paper: string }

const CARDS: Record<Key, Card> = {
  higher: {
    seller: '“Another agent said we could list for $40,000 more.”',
    reflex: '“Then they’re just trying to buy your listing.”',
    flaw: 'Attacks a rival',
    reply:
      '“They might be right. Which sales support that number? Let’s put it next to these four. If you want to start higher, let’s write a date into the plan when we look at the price again.”',
    paper: 'Comps sheet with a price review date',
  },
  fee: {
    seller: '“Another agent will do it for less.”',
    reflex: '“My commission isn’t negotiable.”',
    flaw: 'Not true, and your agreement says so',
    reply:
      '“Commissions are negotiable, so that’s a fair thing to raise. Let’s look at what you’d keep at both fees, and what each fee pays for. If you don’t need the open houses or the video, we can price less work.”',
    paper: 'Net sheet at both fees',
  },
  spring: {
    seller: '“We’ll wait for spring, when prices are better.”',
    reflex: '“Spring is overrated. List now.”',
    flaw: 'Opinion against their plan',
    reply:
      '“Spring can bring more buyers, and more competing listings. When do you need to be in the next place? Let’s look at last year’s sales by month for this neighborhood and decide from that.”',
    paper: 'Last year’s sales by month',
  },
  private: {
    seller: '“Can we sell it without putting it online?”',
    reflex: '“Sure, we’ll keep it quiet.”',
    flaw: 'Skips the required disclosure',
    reply:
      '“You can. Your MLS calls it an office exclusive or a delayed marketing listing. You’d give up immediate exposure to every buyer searching online, and you’d sign a form saying you understand that. What makes you want to keep it quiet?”',
    paper: 'Exempt listing disclosure',
  },
  think: {
    seller: '“We need to think about it.”',
    reflex: '“What is there to think about?”',
    flaw: 'Pressure',
    reply:
      '“Of course. What’s the one question you’d want answered before you’d feel comfortable? I’ll get you that, and can I call Thursday at six, after you’ve talked?”',
    paper: 'A dated next step on their calendar',
  },
}

const OPTIONS: { value: Key; label: string }[] = [
  { value: 'higher', label: 'Higher price' },
  { value: 'fee', label: 'Lower fee' },
  { value: 'spring', label: 'Wait for spring' },
  { value: 'private', label: 'Keep it private' },
  { value: 'think', label: 'Think about it' },
]

export function TableObjections() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [k, setK] = useState<Key>('higher')
  const live = useReplay(inView, k)
  const c = CARDS[k]

  return (
    <Figure
      title="Five things sellers say at the table: the reflex, a better reply, and the paper to put down"
      caption="Example wording written for this post. The $40,000 is an illustration. Exempt listing options and their forms depend on your local MLS."
      source="Office exclusive and delayed marketing disclosure: NAR, Multiple Listing Options for Sellers (March 2025). Negotiable commissions: NAR settlement FAQs (October 2024)."
    >
      <div ref={ref}>
        <div className="mb-5">
          <Segmented<Key> label="Seller objection" value={k} onChange={setK} options={OPTIONS} />
        </div>
        <div className="space-y-3">
          <div className="border-2 border-ink bg-peach px-4 py-3">
            <p className="tl-mono mb-1 text-[10px] font-semibold text-ink-2">Seller</p>
            <p className="text-[15.5px] font-semibold text-ink" style={printStyle(live, 0)}>
              {c.seller}
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-[0.85fr_1.15fr]">
            <div className="flex flex-col gap-2 border-2 border-ink bg-paper p-3">
              <p className="tl-mono text-[10px] font-semibold text-ink-2">The reflex</p>
              <p className="text-[14.5px] text-ink">
                <span className="line-through decoration-stamp-red decoration-2">{c.reflex}</span>
              </p>
              <span className="tl-stamp mt-auto self-start text-stamp-red" style={stampStyle(live, 0.9, '-4deg')}>
                {c.flaw}
              </span>
            </div>
            <div className="border-2 border-ink bg-sheet p-3 shadow-[4px_4px_0_var(--color-ink)]">
              <p className="tl-mono text-[10px] font-semibold text-ink-2">A better reply</p>
              <p className="mt-1 text-[14.5px] font-medium leading-snug text-ink" style={printStyle(live, 1.2)}>
                {c.reply}
              </p>
            </div>
          </div>
          <p
            key={k}
            className={`tl-mono flex items-center gap-2 border-2 border-ink bg-mint px-3 py-2 text-[11px] font-bold text-ink ${
              live ? 'blog-fade-up' : 'opacity-0'
            }`}
            style={{ animationDelay: '2000ms' }}
          >
            Put down: <span className="font-sans text-[13.5px] font-semibold normal-case tracking-normal">{c.paper}</span>
          </p>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// rehearsal card: must-pass items gate the round, skill items score it
// ------------------------------------------------------------------------------
const MUST = [
  'Asked the seller’s goals before showing anything',
  'Gave the price as a range, with the sales behind it',
  'Said out loud that the commission is negotiable',
  'Explained that paying a buyer’s agent is the seller’s choice',
  'Asked for a decision or a dated next step',
]
const SKILL = [
  'Seller talked at least as much as you in the first 15 minutes',
  'Used the seller’s own words from the tour',
  'Answered one objection with a paper, not an opinion',
  'Finished inside 45 minutes',
]
// An example round: one must-pass item missed, so the round fails whatever the skill score.
const EXAMPLE = new Set(['m0', 'm1', 'm3', 'm4', 's1', 's2'])
const missedLabel = (n: number) => `${n} must-pass ${n === 1 ? 'item' : 'items'} missed.`

export function RehearsalCard() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [ticked, setTicked] = useState<Set<string>>(EXAMPLE)
  const flip = (id: string) =>
    setTicked((t) => {
      const next = new Set(t)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  const mustOk = MUST.every((_, i) => ticked.has(`m${i}`))
  const skill = SKILL.filter((_, i) => ticked.has(`s${i}`)).length
  const verdict = !mustOk ? 'Run it again' : skill >= 3 ? 'Ready for a seller' : 'Passed, keep drilling'

  return (
    <Figure
      title="Score a rehearsal: five must-pass items, then the skill score"
      caption="An example card. The round shown misses one must-pass item, so it fails even with a decent skill score. Tick and untick items to see the verdict change."
    >
      <div ref={ref} className="grid gap-4 md:grid-cols-2">
        {[
          { title: 'Must pass (all five)', items: MUST, prefix: 'm' },
          { title: `Skill (${skill} of ${SKILL.length})`, items: SKILL, prefix: 's' },
        ].map((col) => (
          <div key={col.prefix} className="border-2 border-ink bg-paper p-3">
            <p className="tl-mono mb-2 text-[11px] font-bold text-ink">{col.title}</p>
            <ul className="space-y-1.5">
              {col.items.map((item, i) => {
                const id = `${col.prefix}${i}`
                const on = ticked.has(id)
                return (
                  <li key={id}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => flip(id)}
                      className={`flex w-full cursor-pointer items-start gap-2.5 text-left text-[13.5px] leading-snug text-ink ${inView ? 'blog-fade-up' : 'opacity-0'}`}
                      style={{ animationDelay: `${i * 90}ms` }}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 border-ink font-mono text-[12px] font-bold transition-colors ${
                          on ? 'bg-mint' : col.prefix === 'm' ? 'bg-peach' : 'bg-sheet'
                        }`}
                      >
                        {on ? '✓' : ''}
                      </span>
                      {item}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
        <div className="flex items-center justify-between gap-3 md:col-span-2">
          <p className="text-[14px] text-ink">
            {mustOk ? 'Every must-pass item done.' : missedLabel(MUST.filter((_, i) => !ticked.has(`m${i}`)).length)} Skill{' '}
            <strong className="font-mono">
              {skill}/{SKILL.length}
            </strong>
            .
          </p>
          <span
            key={verdict}
            className={`tl-stamp ${mustOk ? 'text-stamp-green' : 'text-stamp-red'}`}
            style={stampStyle(inView, 0.6, '-5deg')}
          >
            {verdict}
          </span>
        </div>
      </div>
    </Figure>
  )
}
