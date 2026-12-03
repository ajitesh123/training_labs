'use client'

import type { CSSProperties } from 'react'
import { CountUp, useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'
import { firstReply, SCRIPTS, wordCount } from './scripts'

// ------------------------------------------------------------------------------
// hero: one objection, one three-move reply, two ways the call can go
// ------------------------------------------------------------------------------
const SCRIPT = SCRIPTS[0]
const MOVES = [
  { key: 'agree', label: '1 · Agree', text: SCRIPT.agree, fill: 'bg-butter' },
  { key: 'reason', label: '2 · Reason', text: SCRIPT.reason, fill: 'bg-sky' },
  { key: 'question', label: '3 · Question', text: SCRIPT.question, fill: 'bg-mint' },
] as const

const TICK_MS = 750
const STEPS = 7

const show = (on: boolean) =>
  `transition-all duration-500 motion-reduce:transition-none ${on ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`

export function ScriptCardHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  const step = useStepper(inView, STEPS, TICK_MS, 'hero')

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-4 pb-6 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-8"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ One objection, one script ]</p>
        <p className="tl-mono text-[10.5px] text-ink-2">Cold call · example</p>
      </div>

      <div className={`mb-4 max-w-[80%] ${show(step >= 1)}`}>
        <p className="tl-mono mb-1 text-[9.5px] text-ink-2">Buyer</p>
        <p className="inline-block border-2 border-ink bg-paper px-3 py-2 text-[15px] font-semibold text-ink">
          {SCRIPT.objection}
        </p>
      </div>

      <div className="mb-6 ml-auto max-w-[94%] sm:max-w-[86%]">
        <p className="tl-mono mb-1 text-right text-[9.5px] text-ink-2">Rep, under 40 words</p>
        <div className="border-2 border-ink bg-paper p-3 sm:p-4">
          <div className="mb-2 flex flex-wrap gap-1.5">
            {MOVES.map((m, i) => (
              <span
                key={m.key}
                className={`tl-mono border-2 border-ink px-1.5 py-0.5 text-[9.5px] font-semibold text-ink ${m.fill} ${show(step >= i + 2)}`}
              >
                {m.label}
              </span>
            ))}
          </div>
          <p className="text-[15px] leading-relaxed text-ink">
            {MOVES.map((m, i) => (
              <span
                key={m.key}
                className={`box-decoration-clone px-0.5 transition-colors duration-700 motion-reduce:transition-none ${
                  step >= i + 2 ? `${m.fill} opacity-100` : 'bg-transparent opacity-0'
                }`}
              >
                {m.text}{' '}
              </span>
            ))}
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Branch
          on={step >= 5}
          title="If they open up"
          exchange={SCRIPT.open}
          stamp="Next step booked"
          tone="text-stamp-green"
          stampStyleProp={stampStyle(step >= 5, 0.5, '-5deg')}
        />
        <Branch
          on={step >= 6}
          title="If they say no again"
          exchange={SCRIPT.again}
          stamp="Thank them, end the call"
          tone="text-ink"
          stampStyleProp={stampStyle(step >= 6, 0.5, '4deg')}
        />
      </div>

      <div className="tl-mono mt-5 grid grid-cols-3 gap-2 text-center text-[10px] font-semibold text-ink sm:text-[11px]">
        <p className="border-2 border-ink bg-butter py-1.5">3 moves</p>
        <p className="border-2 border-ink bg-sky py-1.5">
          <CountUp value={wordCount(firstReply(SCRIPT))} start={step >= 4} /> words
        </p>
        <p className="border-2 border-ink bg-mint py-1.5">1 reply, then stop</p>
      </div>
    </div>
  )
}

type BranchProps = {
  on: boolean
  title: string
  exchange: { buyer: string; rep: string }
  stamp: string
  tone: string
  stampStyleProp: CSSProperties
}

function Branch({ on, title, exchange, stamp, tone, stampStyleProp }: BranchProps) {
  return (
    <div className={`relative border-2 border-ink bg-sheet p-3 ${show(on)}`}>
      <p className="tl-mono mb-2 border-b-2 border-ink pb-1.5 text-[10px] font-semibold text-ink">{title}</p>
      <p className="text-[13.5px] leading-snug text-ink-2">
        <span className="tl-mono mr-1 text-[9.5px] text-ink">Buyer</span>
        {exchange.buyer}
      </p>
      <p className="mt-1.5 text-[13.5px] leading-snug text-ink">
        <span className="tl-mono mr-1 text-[9.5px]">Rep</span>
        {exchange.rep}
      </p>
      <div className="mt-3 flex justify-end">
        <span className={`tl-stamp text-[11px] ${tone}`} style={stampStyleProp}>
          {stamp}
        </span>
      </div>
    </div>
  )
}
