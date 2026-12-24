'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// service animals: eight things a desk agent might say, sorted by the ADA
// ------------------------------------------------------------------------------
type Verdict = 'ok' | 'no'
type Filter = 'all' | Verdict
type Line = { say: string; verdict: Verdict; why: string }

const LINES: Line[] = [
  { say: '“Is the dog a service animal required because of a disability?”', verdict: 'ok', why: 'Question one of two' },
  { say: '“What work or task has the dog been trained to perform?”', verdict: 'ok', why: 'Question two of two' },
  { say: '“Can I see its certification or ID card?”', verdict: 'no', why: 'No documentation may be required' },
  { say: '“Could it show me what it does?”', verdict: 'no', why: 'No demonstration may be required' },
  { say: '“What is your disability?”', verdict: 'no', why: 'Staff may not ask about the disability' },
  { say: '“We put service animals in our pet-friendly rooms.”', verdict: 'no', why: 'Any available room, like other guests' },
  { say: '“There’s a $75 pet cleaning fee.”', verdict: 'no', why: 'No fee for hair or dander' },
  { say: '“If the dog damages the room, the usual damage charges apply.”', verdict: 'ok', why: 'Same damage fee as any guest' },
]

export function TwoQuestions() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [filter, setFilter] = useState<Filter>('all')
  const live = useReplay(inView, 'sort')
  const allowed = LINES.filter((l) => l.verdict === 'ok').length

  return (
    <Figure
      title="At the desk with a service animal: what you may say, and what you may not"
      caption="Applies in the US, when it is not obvious what the dog does. Wording of the lines is ours; the rules behind each verdict are the Department of Justice’s."
      source="ADA.gov, Frequently Asked Questions about Service Animals and the ADA (last updated February 2020, read December 2026); 28 CFR 36.302(c)."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Filter>
            label="Filter lines"
            value={filter}
            onChange={setFilter}
            options={[
              { value: 'all', label: 'All' },
              { value: 'ok', label: 'Allowed' },
              { value: 'no', label: 'Not allowed' },
            ]}
          />
          <p className="text-sm text-ink-2">
            <CountUp value={allowed} start={inView} className="font-mono text-lg font-bold text-ink" /> of {LINES.length} are allowed
          </p>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {LINES.map((l, i) => {
            const dim = filter !== 'all' && filter !== l.verdict
            return (
              <div key={l.say} className={live ? 'blog-fade-up' : 'opacity-0'} style={{ animationDelay: `${i * 90}ms` }}>
                <div
                  className={`flex h-full items-start justify-between gap-2 border-2 border-ink p-3 transition-all duration-500 ${
                    l.verdict === 'ok' ? 'bg-sheet' : 'bg-paper'
                  } ${dim ? 'scale-95 opacity-30' : ''}`}
                >
                  <div>
                    <p className="text-[13.5px] font-semibold leading-snug text-ink">{l.say}</p>
                    <p className="mt-1 text-[12px] text-ink-2">{l.why}</p>
                  </div>
                  <span
                    className={`tl-stamp shrink-0 px-1.5 py-1 text-[10px] ${l.verdict === 'ok' ? 'text-stamp-green' : 'text-stamp-red'}`}
                    style={stampStyle(live, 0.9 + i * 0.12, l.verdict === 'ok' ? '-5deg' : '5deg')}
                  >
                    {l.verdict === 'ok' ? 'Allowed' : 'Not allowed'}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// fees: the same stay shown rate-first and total-first
// ------------------------------------------------------------------------------
type View = 'rate' | 'total'
const NIGHTS = 2
const RATE = 189
const FEE = 35
const TOTAL = NIGHTS * (RATE + FEE)
const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`

export function FeeTotal() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [view, setView] = useState<View>('rate')
  const total = view === 'total'

  return (
    <Figure
      title="One stay, two booking screens: why the fee question reaches the desk"
      caption={`Example numbers: ${NIGHTS} nights at $${RATE} with a mandatory $${FEE} nightly fee, before taxes. Since May 12, 2025, US hotels that show a price must show the total, with mandatory fees, more prominently than other pricing; taxes may be shown separately.`}
      source="FTC, Rule on Unfair or Deceptive Fees, 16 CFR Part 464, and staff FAQ (May 2025)."
    >
      <div ref={ref}>
        <Segmented<View>
          label="Booking screen"
          value={view}
          onChange={setView}
          options={[
            { value: 'rate', label: 'Rate first (old habit)' },
            { value: 'total', label: 'Total first (the rule)' },
          ]}
        />
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className={`border-2 border-ink p-4 ${total ? 'bg-sheet shadow-[5px_5px_0_var(--color-ink)]' : 'bg-paper'}`}>
            <p className="tl-mono text-[10px] font-bold text-ink-2">Booking screen, king room</p>
            <CountUp
              value={total ? TOTAL : RATE}
              start={inView}
              format={usd}
              className="mt-1 block font-mono text-4xl font-bold text-ink"
            />
            <p className="text-sm font-semibold text-ink">{total ? `Total for ${NIGHTS} nights, before taxes` : 'Per night'}</p>
            <p className="mt-3 border-t-2 border-dashed border-ink/40 pt-2 text-[12px] leading-snug text-ink-2">
              {total
                ? `Includes $${RATE} a night and a $${FEE} nightly destination fee: parking, Wi-Fi, fitness center.`
                : `+ $${FEE} destination fee per night, + taxes. Shown on the last step.`}
            </p>
          </div>
          <div className="border-2 border-ink bg-sheet p-4">
            <p className="tl-mono text-[10px] font-bold text-ink-2">Then, at the desk</p>
            <p key={view} className="blog-fade-up mt-2 text-[14px] font-semibold leading-snug text-ink">
              {total ? '“What does the destination fee cover?”' : '“What is this $35 fee? Nobody told me.”'}
            </p>
            <p key={`${view}-n`} className="blog-fade-up mt-2 text-[13px] leading-snug text-ink-2" style={{ animationDelay: '150ms' }}>
              {total
                ? 'A question, not a complaint. The agent names what it covers and points to the confirmation.'
                : 'A complaint. The agent names the fee, shows where it was disclosed, and escalates if the guest never saw it in a total.'}
            </p>
            <span
              key={`${view}-s`}
              className={`tl-stamp mt-3 ${total ? 'text-stamp-green' : 'text-stamp-red'}`}
              style={stampStyle(inView, 0.4, total ? '-4deg' : '4deg')}
            >
              {total ? 'Easy call' : 'Hard call'}
            </span>
          </div>
        </div>
      </div>
    </Figure>
  )
}
