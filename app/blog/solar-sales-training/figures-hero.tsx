'use client'

import { CountUp, useInView } from '@/components/blog/figures'
import { MEDIAN, OLD_CREDIT } from './content'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: a roof fills up, then the credit line is struck off the quote
// ------------------------------------------------------------------------------
const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`
const PANELS = Array.from({ length: MEDIAN.kw }, (_, i) => i)
const COLS = 4
// Steps: 12 panels, then quote lines, strike, stamp.
const STRIKE_AT = 16
const LAST = 18

export function RoofQuoteHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  const step = useStepper(inView, LAST, 220, 'hero')
  const struck = step >= STRIKE_AT
  const net = struck ? MEDIAN.price : MEDIAN.price - OLD_CREDIT

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-4 pb-6 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-8"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ Same roof, 2026 quote ]</p>
        <p className="tl-mono text-[10.5px] font-semibold text-ink">
          <CountUp value={Math.min(step, MEDIAN.kw)} start={inView} durationMs={200} className="text-[14px] font-bold" /> kW on the roof
        </p>
      </div>

      <div className="grid items-end gap-6 sm:grid-cols-[1.05fr_1fr]">
        <Roof step={step} on={inView} />
        <div className="border-2 border-ink bg-paper">
          <p className="tl-mono border-b-2 border-ink bg-butter px-3 py-1.5 text-[10.5px] font-semibold text-ink">
            Homeowner’s quote
          </p>
          <Row label={`${MEDIAN.kw} kW system`} value={usd(MEDIAN.price)} on={step >= 12} />
          <div className="relative">
            <Row label="Federal credit, 30%" value={`-${usd(OLD_CREDIT)}`} on={step >= 14} muted={struck} />
            <span
              aria-hidden
              className="absolute left-2 right-2 top-1/2 h-[3px] origin-left -rotate-1 bg-stamp-red transition-transform duration-500 ease-out motion-reduce:transition-none"
              style={{ transform: `rotate(-1deg) scaleX(${struck ? 1 : 0})` }}
            />
          </div>
          <div className="flex items-baseline justify-between gap-3 border-t-2 border-ink bg-sheet px-3 py-2.5">
            <span className="tl-mono text-[10.5px] font-bold text-ink">They pay</span>
            <CountUp value={net} start={step >= 14} format={usd} className="font-mono text-2xl font-bold text-ink" />
          </div>
          <div className="flex min-h-[52px] items-center justify-center border-t-2 border-ink px-3 py-2">
            <span className="tl-stamp text-[10px] text-stamp-red sm:text-[11px]" style={stampStyle(step >= LAST, 0, '-4deg')}>
              Ended Dec 31, 2025
            </span>
          </div>
        </div>
      </div>

      <div className="mt-5 border-2 border-ink bg-mint p-3">
        <p className="tl-mono mb-1 text-[10px] font-semibold text-ink-2">What a trained rep says now</p>
        <p
          className="text-[14px] font-semibold leading-snug text-ink motion-reduce:![clip-path:none] sm:text-[15px]"
          style={printStyle(step >= LAST, 0.3)}
        >
          “Your neighbor got 30% back. That ended. Every number on this page is without it.”
        </p>
      </div>
      <p className="mt-3 text-[11px] leading-snug text-ink-2">
        Median quote on EnergySage, first half of 2026, before any state or utility incentive. One panel block is 1 kW.
      </p>
    </div>
  )
}

function Row({ label, value, on, muted }: { label: string; value: string; on: boolean; muted?: boolean }) {
  return (
    <div
      className={`flex items-baseline justify-between gap-3 px-3 py-2.5 transition-opacity duration-500 ${
        on ? (muted ? 'opacity-55' : 'opacity-100') : 'opacity-0'
      }`}
    >
      <span className="text-[13.5px] text-ink">{label}</span>
      <span className="font-mono text-[14px] font-semibold text-ink">{value}</span>
    </div>
  )
}

// A front-on gable roof: panels sit in a 4 x 3 grid on the slope.
function Roof({ step, on }: { step: number; on: boolean }) {
  return (
    <svg viewBox="0 0 320 250" className="w-full" role="img" aria-label="A house whose roof fills with twelve solar panel blocks">
      <circle
        cx="276"
        cy="40"
        r="22"
        fill="var(--color-butter)"
        stroke="var(--color-ink)"
        strokeWidth="3"
        className={`transition-transform duration-[1800ms] ease-out motion-reduce:transition-none ${on ? 'translate-y-0' : 'translate-y-16'}`}
      />
      <rect x="44" y="150" width="232" height="92" fill="var(--color-peach)" stroke="var(--color-ink)" strokeWidth="3" />
      <rect x="140" y="178" width="38" height="64" fill="var(--color-sheet)" stroke="var(--color-ink)" strokeWidth="3" />
      <circle cx="170" cy="211" r="2.5" fill="var(--color-ink)" />
      <rect x="70" y="178" width="44" height="34" fill="var(--color-sky-soft)" stroke="var(--color-ink)" strokeWidth="3" />
      <rect x="206" y="178" width="44" height="34" fill="var(--color-sky-soft)" stroke="var(--color-ink)" strokeWidth="3" />
      <polygon points="70,50 250,50 302,152 18,152" fill="var(--color-sheet)" stroke="var(--color-ink)" strokeWidth="3" strokeLinejoin="round" />
      <g transform="translate(160 58)">
        {PANELS.map((i) => {
          const row = Math.floor(i / COLS)
          const col = i % COLS
          // Rows get wider down the slope so the grid follows the roof.
          const w = 40 + row * 8
          const h = 25
          const x = (col - COLS / 2) * (w + 3) + 1.5
          const y = row * (h + 4)
          const lit = step > i
          return (
            <g
              key={i}
              className="transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none"
              style={{ opacity: lit ? 1 : 0, transform: lit ? 'none' : 'translateY(-14px)' }}
            >
              <rect x={x} y={y} width={w} height={h} fill="var(--color-sky)" stroke="var(--color-ink)" strokeWidth="2.5" />
              <path
                d={`M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`}
                stroke="var(--color-ink)"
                strokeWidth="1.2"
                opacity="0.55"
              />
            </g>
          )
        })}
      </g>
      <line x1="6" y1="242" x2="314" y2="242" stroke="var(--color-ink)" strokeWidth="3" />
    </svg>
  )
}
