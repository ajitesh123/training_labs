'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle } from './fx'

// ------------------------------------------------------------------------------
// after the one reply: three ways the buyer answers, three different moves
// ------------------------------------------------------------------------------
type LaneId = 'opens' | 'repeats' | 'dnc'
type Lane = { id: LaneId; signal: string; move: string; buyer: string; rep: string; stamp: string; tone: string; fill: string }

const LANES: Lane[] = [
  {
    id: 'opens',
    signal: 'They ask a question or name a problem',
    move: 'Answer in one line, then ask for a short meeting with two times.',
    buyer: 'What does it cost, roughly?',
    rep: 'It depends on locations, which is what 15 minutes would answer. Tuesday or Thursday?',
    stamp: 'Keep going',
    tone: 'text-stamp-green',
    fill: 'bg-mint',
  },
  {
    id: 'repeats',
    signal: 'They give the same no again',
    move: 'Thank them, note the reason in your CRM, end the call.',
    buyer: 'Like I said, not interested.',
    rep: 'Understood. Thanks for your time.',
    stamp: 'Stop here',
    tone: 'text-ink',
    fill: 'bg-butter',
  },
  {
    id: 'dnc',
    signal: 'They ask you not to call again',
    move: 'Stop at once, confirm, and add them to your do-not-call list today.',
    buyer: 'Take me off your list.',
    rep: 'Done. You won’t get another call from us. Sorry for the interruption.',
    stamp: 'Do not call again',
    tone: 'text-stamp-red',
    fill: 'bg-peach',
  },
]

const grow = (on: boolean, delay: number) => ({
  transitionDelay: on ? `${delay}ms` : '0ms',
})

export function StopRuleMap() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [active, setActive] = useState<LaneId>('repeats')

  return (
    <Figure
      title="After your one reply: three answers, three moves"
      caption="Example lines written for this post. The do-not-call lane follows the FTC’s entity-specific do-not-call rule for US consumer telemarketing; most business-to-business calls are exempt from that rule, but honoring the request is still the only reply that protects your number and your name."
      source="FTC, Complying with the Telemarketing Sales Rule (read December 2026)."
    >
      <div ref={ref}>
        <div className="mb-5">
          <Segmented<LaneId>
            label="Buyer's answer"
            value={active}
            onChange={setActive}
            options={[
              { value: 'opens', label: 'Opens up' },
              { value: 'repeats', label: 'Same no' },
              { value: 'dnc', label: 'Don’t call me' },
            ]}
          />
        </div>

        <div className="flex flex-col items-center">
          <Node on={inView} delay={0} label="Buyer objects" />
          <span className={`w-0.5 bg-ink transition-[height] duration-500 ${inView ? 'h-5' : 'h-0'}`} style={grow(inView, 250)} />
          <Node on={inView} delay={400} label="Your one reply: agree, reason, question" strong />
          <span className={`w-0.5 bg-ink transition-[height] duration-500 ${inView ? 'h-5' : 'h-0'}`} style={grow(inView, 700)} />
          <span
            className={`hidden h-0.5 bg-ink transition-[width] duration-700 sm:block ${inView ? 'w-2/3' : 'w-0'}`}
            style={grow(inView, 900)}
          />
        </div>

        <div className="mt-0 grid gap-3 sm:grid-cols-3">
          {LANES.map((l, i) => {
            const on = active === l.id
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => setActive(l.id)}
                aria-pressed={on}
                className={`flex cursor-pointer flex-col border-2 border-ink p-3 text-left transition-all duration-300 sm:mt-5 ${
                  on ? `${l.fill} -translate-y-0.5 shadow-[5px_5px_0_var(--color-ink)]` : 'bg-sheet'
                } ${inView ? 'blog-fade-up' : 'opacity-0'}`}
                style={{ animationDelay: `${1100 + i * 250}ms` }}
              >
                <span className="tl-mono mb-1 text-[9.5px] text-ink-2">If</span>
                <span className="text-[14px] font-semibold leading-snug text-ink">{l.signal}</span>
                <span className="tl-mono mb-1 mt-3 text-[9.5px] text-ink-2">Then</span>
                <span className="text-[13.5px] leading-snug text-ink">{l.move}</span>
                <span className="mt-3 self-start">
                  <span className={`tl-stamp text-[10.5px] ${l.tone}`} style={stampStyle(inView, 1.9 + i * 0.35, i % 2 ? '4deg' : '-5deg')}>
                    {l.stamp}
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        {LANES.filter((l) => l.id === active).map((l) => (
          <div key={l.id} className="blog-fade-up mt-4 border-2 border-dashed border-ink bg-paper p-3 text-[14px] leading-snug">
            <p className="text-ink-2">
              <span className="tl-mono mr-1.5 text-[9.5px] text-ink">Buyer</span>
              {l.buyer}
            </p>
            <p className="mt-1.5 text-ink">
              <span className="tl-mono mr-1.5 text-[9.5px]">Rep</span>
              {l.rep}
            </p>
          </div>
        ))}
      </div>
    </Figure>
  )
}

function Node({ on, delay, label, strong }: { on: boolean; delay: number; label: string; strong?: boolean }) {
  return (
    <p
      className={`tl-mono border-2 border-ink px-3 py-1.5 text-center text-[10.5px] font-semibold text-ink ${
        strong ? 'bg-sky shadow-[4px_4px_0_var(--color-ink)]' : 'bg-paper'
      } ${on ? 'blog-fade-up' : 'opacity-0'}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {label}
    </p>
  )
}
