'use client'

import { useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: two secret role sheets, a number line, and the zone where a deal can happen
// ------------------------------------------------------------------------------
const LO = 100
const HI = 260
const pos = (v: number) => `${((v - LO) / (HI - LO)) * 100}%`

const SELLER_MIN = 140
const BUYER_MAX = 210

const CARDS = [
  {
    seat: 'Seller · secret',
    fill: 'bg-butter',
    text: 'You paid $400 for this road bike. You move next week. A neighbor offered $140 cash.',
    limit: `Won’t go below $${SELLER_MIN}`,
  },
  {
    seat: 'Buyer · secret',
    fill: 'bg-sky',
    text: 'Your new commute starts Monday. A similar new bike costs $260. You have saved $210.',
    limit: `Can’t pay over $${BUYER_MAX}`,
  },
] as const

// Offers alternate: buyer below the line, seller above it.
const OFFERS = [
  { who: 'B', v: 120 },
  { who: 'S', v: 240 },
  { who: 'B', v: 155 },
  { who: 'S', v: 205 },
  { who: 'B', v: 175 },
  { who: 'S', v: 185 },
] as const

const LINE_AT = 3
const ZONE_AT = 4
const FIRST_OFFER_AT = 5
const DEAL = 180
const DEAL_AT = FIRST_OFFER_AT + OFFERS.length
const TICKS = [100, 140, 180, 220, 260]

export function BikeSaleHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const step = useStepper(inView, DEAL_AT + 1, 750, 'bike')

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ Exercise 1 · the bike sale · two secret sheets ]</p>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-4">
        {CARDS.map((c, i) => (
          <div
            key={c.seat}
            className={`border-2 border-ink p-2.5 transition-all duration-500 ease-out motion-reduce:transition-none sm:p-3.5 ${c.fill} ${
              step > i ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
            }`}
          >
            <p className="tl-mono text-[9.5px] font-semibold text-ink sm:text-[10.5px]">{c.seat}</p>
            <p className="mt-1.5 text-[12px] leading-snug text-ink sm:text-[13.5px]">{c.text}</p>
            <p className="tl-mono mt-2 border-t-2 border-dashed border-ink/40 pt-1.5 text-[10px] font-bold text-ink sm:text-[11px]">{c.limit}</p>
          </div>
        ))}
      </div>

      <div className={`mt-5 border-2 border-ink bg-paper px-4 pb-3 pt-2 transition-opacity duration-500 ${step >= LINE_AT ? 'opacity-100' : 'opacity-0'}`}>
        <div className="relative h-28">
          <div
            className="absolute top-1/2 h-7 -translate-y-1/2 border-2 border-ink bg-mint transition-[clip-path] duration-700 ease-out motion-reduce:transition-none"
            style={{
              left: pos(SELLER_MIN),
              width: `calc(${pos(BUYER_MAX)} - ${pos(SELLER_MIN)})`,
              clipPath: step >= ZONE_AT ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)',
            }}
          >
            <span className="tl-mono absolute inset-0 flex items-center justify-center text-[9.5px] font-bold text-ink sm:text-[10.5px]">
              Deal zone
            </span>
          </div>
          <div className="absolute inset-x-0 top-1/2 h-0.5 bg-ink" />
          {[SELLER_MIN, BUYER_MAX].map((v) => (
            <span key={v} className="absolute top-[22%] h-[56%] w-0.5 bg-ink" style={{ left: pos(v) }} />
          ))}
          {OFFERS.map((o, i) => {
            const shown = step >= FIRST_OFFER_AT + i
            const seller = o.who === 'S'
            return (
              <span
                key={`${o.who}${o.v}`}
                className={`tl-mono absolute -translate-x-1/2 border-2 border-ink px-1 text-[9.5px] font-bold text-ink transition-all duration-300 sm:text-[10.5px] ${
                  seller ? 'top-0 bg-butter' : 'bottom-0 bg-sky'
                } ${shown ? 'opacity-100' : 'opacity-0'} ${shown ? '' : seller ? '-translate-y-2' : 'translate-y-2'}`}
                style={{ left: pos(o.v) }}
              >
                {o.v}
              </span>
            )
          })}
          <span
            className={`absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 border-2 border-ink bg-ink transition-opacity duration-300 ${
              step >= DEAL_AT ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ left: pos(DEAL) }}
          />
        </div>
        <div className="relative h-4">
          {TICKS.map((t) => (
            <span key={t} className="tl-mono absolute -translate-x-1/2 text-[9px] text-ink-2 sm:text-[10px]" style={{ left: pos(t) }}>
              ${t}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <span className="tl-stamp text-stamp-green" style={stampStyle(step >= DEAL_AT, 0, '-4deg')}>
          Deal at ${DEAL}
        </span>
        <p className="max-w-md text-[13px] leading-snug text-ink">
          Any price from <strong>$140 to $210</strong> beats walking away for both. Where it lands depends on the first offers.
        </p>
      </div>
      <p className="mt-3 text-[11px] leading-snug text-ink-2">
        Example run of exercise 1 below. Yellow tags are the seller’s offers, blue tags the buyer’s. Neither student ever sees the other sheet,
        so neither knows the zone until the debrief.
      </p>
    </div>
  )
}
