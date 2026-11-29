'use client'

import { useInView } from '@/components/blog/figures'
import { stampStyle } from './fx'

// ------------------------------------------------------------------------------
// hero: a buyer's path to closing, one conversation at a time
// ------------------------------------------------------------------------------
type Stop = { label: string; who: string; gate?: boolean }

const STOPS: Stop[] = [
  { label: 'Sphere call', who: 'Past client or friend' },
  { label: 'Buyer consult', who: 'Needs, budget, timing' },
  { label: 'Written agreement', who: 'Fee stated, then signed', gate: true },
  { label: 'First tour', who: 'In person or live video' },
  { label: 'Offer and counter', who: 'Seller’s agent' },
  { label: 'Closing', who: 'Ask for the referral' },
]

const STEP = 0.42
const GATE_AT = STEP * 2 + 0.9

export function BuyerPathHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-4 pb-6 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-8"
    >
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ A buyer’s path to closing, one conversation at a time ]</p>
        <p className="tl-mono text-[10.5px] text-ink-2">US, MLS listings</p>
      </div>
      <div className="relative">
        <div
          aria-hidden
          className="absolute bottom-3 left-[11px] top-3 w-[3px] origin-top bg-ink transition-transform duration-[2600ms] ease-out motion-reduce:transition-none sm:hidden"
          style={{ transform: inView ? 'scaleY(1)' : 'scaleY(0)' }}
        />
        <div
          aria-hidden
          className="absolute left-[8.33%] right-[8.33%] top-[11px] hidden h-[3px] origin-left bg-ink transition-transform duration-[2600ms] ease-out motion-reduce:transition-none sm:block"
          style={{ transform: inView ? 'scaleX(1)' : 'scaleX(0)' }}
        />
        <ol className="relative grid gap-3 sm:grid-cols-6 sm:gap-2">
          {STOPS.map((s, i) => (
            <li
              key={s.label}
              className={`flex items-start gap-3 sm:flex-col sm:items-stretch sm:gap-2 ${inView ? 'blog-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${0.15 + i * STEP}s` }}
            >
              <span
                className={`relative z-10 mt-0.5 h-[25px] w-[25px] shrink-0 border-2 border-ink sm:mx-auto sm:mt-0 ${
                  s.gate ? 'bg-butter' : 'bg-sky'
                }`}
              />
              <div
                className={`min-w-0 flex-1 border-2 border-ink p-2.5 sm:min-h-[104px] ${
                  s.gate ? 'bg-butter shadow-[5px_5px_0_var(--color-ink)]' : 'bg-paper'
                }`}
              >
                <p className="tl-mono text-[9.5px] text-ink-2">Step {i + 1}</p>
                <p className="text-[14px] font-semibold leading-snug text-ink sm:text-[13px]">{s.label}</p>
                <p className="mt-1 text-[12px] leading-snug text-ink-2">{s.who}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-md text-[13px] leading-snug text-ink-2">
          Every box is a conversation an agent can rehearse. Since August 17, 2024, step 3 has to happen
          before step 4 for MLS participants working with a buyer.
        </p>
        <span className="tl-stamp text-stamp-green" style={stampStyle(inView, GATE_AT + 0.4, '-5deg')}>
          Signed before touring
        </span>
      </div>
    </div>
  )
}
