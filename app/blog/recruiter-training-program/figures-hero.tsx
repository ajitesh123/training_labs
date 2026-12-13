'use client'

import type { ReactNode } from 'react'
import { useInView } from '@/components/blog/figures'
import { CALLS } from './content'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: five call slips pinned to a board, joined by string to a start date
// ------------------------------------------------------------------------------
const FILLS = ['bg-butter', 'bg-sky', 'bg-mint', 'bg-peach', 'bg-sky-soft'] as const
const TILT = [-1.4, 1, -0.8, 1.2, -1, 0.7] as const
const SLOTS = CALLS.length + 1
const LAST = SLOTS + 1

// Pin positions in percent, for three columns (wide) and two columns (phones).
type Pin = [number, number]
const WIDE: Pin[] = [[16.6, 3.5], [50, 3.5], [83.4, 3.5], [16.6, 57.2], [50, 57.2], [83.4, 57.2]]
const NARROW: Pin[] = [[25, 2.9], [75, 2.9], [25, 37.6], [75, 37.6], [25, 72.4], [75, 72.4]]

export function CallBoardHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  const step = useStepper(inView, LAST, 520, 'hero')

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-4 pt-4 shadow-[7px_7px_0_var(--color-ink)] sm:px-6 sm:pb-6 sm:pt-5"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ One hire, five conversations ]</p>
        <p className="tl-mono text-[10.5px] font-semibold text-ink">
          {Math.min(step, CALLS.length)} / {CALLS.length} held
        </p>
      </div>

      <div className="relative">
        <Twine pins={WIDE} step={step} className="hidden sm:block" />
        <Twine pins={NARROW} step={step} className="sm:hidden" />
        <ol className="relative grid auto-rows-fr grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-7">
          {CALLS.map((c, i) => (
            <li key={c.name} className="flex">
              <Slip on={step > i} tilt={TILT[i]} fill={FILLS[i]}>
                <p className="tl-mono text-[9.5px] font-semibold text-ink-2 sm:text-[10px]">Call {i + 1}</p>
                <p className="font-mono text-[14.5px] font-bold uppercase leading-tight text-ink sm:text-[18px]">{c.name}</p>
                <p className="mt-0.5 text-[12px] leading-snug text-ink-2 sm:text-[13px]">{c.who}</p>
                <p className="mt-auto border-t-2 border-dashed border-ink/40 pt-2 text-[12.5px] font-semibold leading-snug text-ink sm:text-[13.5px]">
                  {c.leave}
                </p>
              </Slip>
            </li>
          ))}
          <li className="flex">
            <Slip on={step >= SLOTS} tilt={TILT[5]} fill="bg-sheet">
              <p className="tl-mono text-[9.5px] font-semibold text-ink-2 sm:text-[10px]">Start date</p>
              <p className="font-mono text-[14.5px] font-bold uppercase leading-tight text-ink sm:text-[18px]">Monday, 9:00</p>
              <div className="flex flex-1 items-center justify-center pt-3">
                <span
                  className="tl-stamp text-[10px] text-stamp-green sm:text-[13px]"
                  style={{ ...stampStyle(step >= LAST, 0, '-5deg'), mixBlendMode: 'normal' }}
                >
                  Showed up
                </span>
              </div>
            </Slip>
          </li>
        </ol>
      </div>

      <div className="mt-6 grid gap-2.5 sm:grid-cols-3">
        <Stat value="48%" label="of candidates accepted their latest offer in late 2025, down from 85% two years earlier" />
        <Stat value="$0 to $2,495" label="published course prices, December 2026" />
        <Stat value="6 weeks" label="from first day to owning one job, in the plan below" />
      </div>
      <p className="mt-3 text-[11px] leading-snug text-ink-2">Offer figures: Gartner, June 2026.</p>
    </div>
  )
}

type SlipProps = { on: boolean; tilt: number; fill: string; children: ReactNode }

function Slip({ on, tilt, fill, children }: SlipProps) {
  return (
    <div
      className={`relative flex w-full flex-col border-2 border-ink px-2.5 pb-2.5 pt-4 transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none sm:min-h-[172px] sm:px-3.5 sm:pb-3 ${fill}`}
      style={{
        opacity: on ? 1 : 0,
        transform: on ? `rotate(${tilt}deg)` : `translateY(-26px) rotate(${tilt * 5}deg)`,
      }}
    >
      <span aria-hidden className="absolute left-1/2 top-1.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full border-2 border-ink bg-stamp-red" />
      {children}
    </div>
  )
}

function Twine({ pins, step, className }: { pins: Pin[]; step: number; className: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={`absolute inset-0 h-full w-full overflow-visible ${className}`}
    >
      {pins.slice(1).map(([x, y], i) => (
        <line
          key={`${x}-${y}`}
          x1={pins[i][0]}
          y1={pins[i][1]}
          x2={x}
          y2={y}
          stroke="var(--color-stamp-red)"
          strokeWidth="2.5"
          vectorEffect="non-scaling-stroke"
          className="transition-opacity duration-300"
          style={{ opacity: step > i + 1 ? 1 : 0 }}
        />
      ))}
    </svg>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="border-2 border-ink bg-sheet px-3 py-2.5">
      <p className="font-mono text-[18px] font-bold leading-none text-ink">{value}</p>
      <p className="mt-1.5 text-[12.5px] leading-snug text-ink-2">{label}</p>
    </div>
  )
}
