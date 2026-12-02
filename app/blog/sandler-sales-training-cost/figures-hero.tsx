'use client'

import { useInView } from '@/components/blog/figures'
import { stampStyle } from './fx'

// ------------------------------------------------------------------------------
// hero: a board of price tags pinned by local Sandler offices
// ------------------------------------------------------------------------------
// Every tag is a public listing cited in the post; dates are the session date.
type Tag = { where: string; what: string; price: string; when: string; fill: string; tilt: string }

const TAGS: Tag[] = [
  { where: 'Bend, OR', what: 'Two-day boot camp', price: '$2,250', when: 'Dec 2026', fill: 'bg-butter', tilt: '-rotate-2' },
  { where: 'Irvine, CA', what: 'Two-day boot camp', price: '$2,495', when: 'May 2026', fill: 'bg-butter', tilt: 'rotate-1' },
  { where: 'Overland Park, KS', what: 'Two-day boot camp', price: '$2,999', when: 'Oct 2026', fill: 'bg-butter', tilt: '-rotate-1' },
  { where: 'Partner course', what: '10-lesson Foundations', price: '$2,625', when: 'Nov 2026', fill: 'bg-sky', tilt: 'rotate-2' },
  { where: 'Sandler Miami', what: 'Community, coaching clinics', price: '$100/mo', when: 'Nov 2026', fill: 'bg-mint', tilt: '-rotate-1' },
  { where: 'One franchisor’s FDD', what: 'Reinforcement and coaching', price: '$0 to $550/mo', when: '2025', fill: 'bg-mint', tilt: 'rotate-1' },
]

// Ruler for the boot camp seats: $1,800 to $3,100.
const LO = 1800
const HI = 3100
const pos = (v: number) => `${((v - LO) / (HI - LO)) * 100}%`
const MARKS = [
  { v: 1950, label: '$1,950', note: 'OR maker rate', up: false },
  { v: 2250, label: '$2,250', note: 'Bend', up: true },
  { v: 2495, label: '$2,495', note: 'Irvine', up: false },
  { v: 2999, label: '$2,999', note: 'Overland Park', up: true },
]

const STEP = 0.32

export function SandlerPriceBoardHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  const stampAt = 0.3 + TAGS.length * STEP + 0.3

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-4 pb-6 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-8"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ Sandler prices, as listed by local offices ]</p>
        <p className="tl-mono text-[10.5px] text-ink-2">Public listings, 2025 to 2026</p>
      </div>

      <div className="relative">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {TAGS.map((t, i) => (
            <div
              key={t.where}
              className={`${t.tilt} ${inView ? 'blog-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${0.3 + i * STEP}s` }}
            >
              <div className="relative border-2 border-ink bg-paper">
                <span aria-hidden className="absolute left-1/2 top-1.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full border-2 border-ink bg-sheet" />
                <div className={`border-b-2 border-ink px-2.5 pb-1.5 pt-5 ${t.fill}`}>
                  <p className="tl-mono text-[10px] font-semibold leading-tight text-ink">{t.where}</p>
                </div>
                <div className="px-2.5 py-2">
                  <p className="font-mono text-[19px] font-bold leading-none text-ink sm:text-[22px]">{t.price}</p>
                  <p className="mt-1.5 text-[12.5px] leading-snug text-ink">{t.what}</p>
                  <p className="tl-mono mt-1 text-[9.5px] text-ink-2">{t.when}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0 hidden items-center justify-center sm:flex">
          <span className="tl-stamp bg-sheet px-3 py-2 text-[16px] text-stamp-red" style={stampStyle(inView, stampAt, '-8deg')}>
            No national price list
          </span>
        </div>
      </div>
      <div className="mt-4 flex justify-center sm:hidden">
        <span className="tl-stamp bg-sheet px-3 py-2 text-[13px] text-stamp-red" style={stampStyle(inView, stampAt, '-5deg')}>
          No national price list
        </span>
      </div>

      <div className="mt-7">
        <p className="tl-mono mb-9 text-[10.5px] font-semibold text-ink">Two-day boot camp, per person</p>
        <div className="relative h-7 border-2 border-ink bg-paper">
          <div
            className="absolute inset-y-0 border-x-2 border-ink bg-butter transition-[width] duration-1000 ease-out motion-reduce:transition-none"
            style={{ left: pos(1950), width: inView ? `calc(${pos(2999)} - ${pos(1950)})` : '0%', transitionDelay: `${stampAt + 0.4}s` }}
          />
          {MARKS.map((m, i) => (
            <div
              key={m.v}
              className={`absolute top-0 h-full ${inView ? 'blog-fade-up' : 'opacity-0'}`}
              style={{ left: pos(m.v), animationDelay: `${stampAt + 0.6 + i * 0.25}s` }}
            >
              <span className="absolute -top-1.5 h-[calc(100%+12px)] w-0.5 -translate-x-1/2 bg-ink" />
              <span
                className={`absolute whitespace-nowrap ${m.v > 2800 ? '-translate-x-[88%] text-right' : '-translate-x-1/2 text-center'} ${
                  m.up ? 'bottom-full mb-2.5' : 'top-full mt-2.5'
                }`}
              >
                <span className="block font-mono text-[11px] font-bold leading-none text-ink">{m.label}</span>
                <span className="tl-mono block text-[8.5px] leading-tight text-ink-2">{m.note}</span>
              </span>
            </div>
          ))}
        </div>
        <div className="h-9" />
      </div>

      <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
        <Stat value="$1,950 to $2,999" label="Boot camp seat in 2026 listings" note="Three offices" />
        <Stat value="$0 to $550" label="Reinforcement per month, one 2025 FDD" note="Focus CFO, Item 6" />
        <Stat value="$59k to $65k" label="Franchise fee, not a training price" note="Sandler FAQ, 2025 FDD" />
      </div>
    </div>
  )
}

function Stat({ value, label, note }: { value: string; label: string; note: string }) {
  return (
    <div className="border-2 border-ink bg-sheet px-3 py-2.5">
      <p className="font-mono text-[19px] font-bold leading-none text-ink">{value}</p>
      <p className="mt-1.5 text-[12.5px] leading-snug text-ink">{label}</p>
      <p className="tl-mono mt-0.5 text-[9.5px] text-ink-2">{note}</p>
    </div>
  )
}
