'use client'

import { useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: the buyer plays four cards from a public handbook, the price tag drops
// ------------------------------------------------------------------------------
type Round = { card: string; source: string; buyer: string; rep: string; price: number }

const LIST = 60000
const ROUNDS: Round[] = [
  { card: 'Do not accept the first no.', source: 'Virginia’s IT agency', buyer: '“Is that really the best you can do?”', rep: '“Let me see… could you do 57?”', price: 57000 },
  { card: 'Use silence.', source: 'NIGP, public buyers’ institute', buyer: '(Says nothing for six seconds.)', rep: '“…or I could get to 54.”', price: 54000 },
  { card: 'Hold your own concessions back.', source: 'NIGP again', buyer: '“We’re getting closer.”', rep: '“Okay. 51, and I’ll add onboarding.”', price: 51000 },
  { card: 'Close near their quarter end.', source: 'Two negotiators at UC Davis', buyer: '“We could maybe sign this month.”', rep: '“Sign by the 31st and it’s 48.”', price: 48000 },
]
const LAST = ROUNDS.length + 1
const usd = (n: number) => `$${n.toLocaleString('en-US')}`

export function HandbookHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  const step = useStepper(inView, LAST, 1900, 'hero')
  const round = Math.min(step, ROUNDS.length)
  const done = step >= LAST
  const r = ROUNDS[Math.max(round - 1, 0)]

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-4 pt-4 shadow-[7px_7px_0_var(--color-ink)] sm:px-6 sm:pb-6 sm:pt-5"
    >
      <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ One side of this call went to training ]</p>
      <div className="mt-3 grid items-center gap-4 sm:grid-cols-[0.9fr_1.1fr] sm:gap-6">
        <PriceTag round={round} done={done} />
        <div className="min-h-[262px]">
          <div
            key={round}
            className={round > 0 ? 'blog-fade-up' : 'opacity-0'}
          >
            <div className="relative border-2 border-ink bg-sky p-3.5 shadow-[4px_4px_0_var(--color-ink)]">
              <p className="tl-mono text-[10.5px] font-semibold text-ink">Buyer’s handbook, card {Math.max(round, 1)} of 4</p>
              <p className="mt-1.5 font-mono text-[17px] font-bold uppercase leading-tight text-ink sm:text-[20px]">{r.card}</p>
              <p className="mt-1.5 text-[12px] text-ink">From: {r.source}</p>
            </div>
            <p className="tl-mono mt-4 text-[10px] font-semibold text-ink-2">Buyer</p>
            <p className="text-[15.5px] leading-snug text-ink motion-reduce:![clip-path:none]" style={printStyle(round > 0, 0.3)}>
              {r.buyer}
            </p>
            <p className="tl-mono mt-2.5 text-[10px] font-semibold text-ink-2">Rep, never trained</p>
            <p
              className="text-[15.5px] font-semibold leading-snug text-ink motion-reduce:![clip-path:none]"
              style={printStyle(round > 0, 0.85)}
            >
              {r.rep}
            </p>
          </div>
        </div>
      </div>
      <div
        className={`mt-3 border-2 border-ink bg-butter p-3.5 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
          done ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
        }`}
      >
        <p className="text-[15.5px] font-semibold leading-snug text-ink sm:text-[17px]">
          $12,000 gone in four sentences. The buyer promised nothing and told no lies.
        </p>
      </div>
      <p className="mt-3 text-[11px] leading-snug text-ink-2">
        The call is an example. The advice is paraphrased from Virginia IT Agency, Buy IT Manual (Spring 2025), section 26.5; NIGP, Global Best
        Practice: Negotiation; and EDUCAUSE Quarterly, Number 1, 2001.
      </p>
    </div>
  )
}

/** A hanging tag that swings each time the price is cut. */
function PriceTag({ round, done }: { round: number; done: boolean }) {
  const price = round > 0 ? ROUNDS[round - 1].price : LIST
  const struck = [LIST, ...ROUNDS.map((x) => x.price)].slice(0, round)
  const tilt = round === 0 ? 0 : round % 2 ? -5 : 4
  return (
    <div className="relative mx-auto w-full max-w-[300px]">
      <svg viewBox="0 0 300 250" className="block w-full overflow-visible" role="img" aria-label={`Price tag, now ${usd(price)}, started at ${usd(LIST)}`}>
        <path d="M150 0 V34" stroke="var(--color-ink)" strokeWidth="4" />
        <g
          className="transition-transform duration-700 ease-[cubic-bezier(0.3,2.2,0.5,1)] motion-reduce:transition-none"
          style={{ transform: `rotate(${tilt}deg)`, transformOrigin: '150px 34px' }}
        >
          <path d="M150 22 L206 56 H276 V242 H24 V56 H94 Z" fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth="5" strokeLinejoin="round" />
          <circle cx="150" cy="46" r="9" fill="var(--color-sheet)" stroke="var(--color-ink)" strokeWidth="4" />
          <text x="150" y="122" textAnchor="middle" fontSize="50" fontWeight="700" fontFamily="var(--font-mono)" letterSpacing="-2" fill="var(--color-ink)">
            {usd(price)}
          </text>
          {struck.map((p, i) => {
            const x = i % 2 ? 214 : 88
            const y = 162 + Math.floor(i / 2) * 36
            return (
              <g key={p}>
                <text x={x} y={y} textAnchor="middle" fontSize="23" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--color-ink-2)">
                  {usd(p)}
                </text>
                <line x1={x - 52} y1={y - 5} x2={x + 52} y2={y - 11} stroke="var(--color-stamp-red)" strokeWidth="4" />
              </g>
            )
          })}
        </g>
      </svg>
      <span
        className="tl-stamp absolute bottom-[-4px] right-[2%] bg-sheet text-[11px] text-stamp-red sm:text-[12.5px]"
        style={{ ...stampStyle(done, 0.1, '-6deg'), mixBlendMode: 'normal' }}
      >
        20% off, for nothing
      </span>
    </div>
  )
}
