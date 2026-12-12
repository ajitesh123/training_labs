'use client'

import type { ReactNode } from 'react'
import { CountUp, useInView } from '@/components/blog/figures'
import { LETTERS } from './content'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: a certificate with eight quiz ticks and eight empty boxes
// ------------------------------------------------------------------------------
const N = LETTERS.length
const LAST = N * 2 + 2
const FILLS = ['bg-butter', 'bg-sky', 'bg-mint', 'bg-peach', 'bg-sky-soft', 'bg-butter', 'bg-mint', 'bg-sky'] as const

export function CertificateHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  const step = useStepper(inView, LAST, 190, 'hero')
  const ticks = Math.min(Math.max(step - N, 0), N)
  const done = step >= LAST

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet p-3 shadow-[7px_7px_0_var(--color-ink)] sm:p-5"
    >
      <div className="border-2 border-ink bg-sheet p-1.5">
        <div className="border-2 border-ink px-3 pb-5 pt-5 sm:px-7 sm:pb-7">
          <p className="tl-mono text-center text-[11px] font-semibold text-ink-2">Certificate of completion</p>
          <p className="mt-1 text-center font-mono text-[17px] font-bold uppercase leading-tight text-ink sm:text-[22px]">
            This rep knows eight letters
          </p>

          <div className="mt-5 grid grid-cols-8 gap-1 sm:gap-2">
            {LETTERS.map((l, i) => (
              <div
                key={l.name}
                className={`flex aspect-square items-center justify-center border-2 border-ink font-mono text-[20px] font-bold text-ink transition-all duration-300 ease-out motion-reduce:transition-none sm:text-[34px] ${FILLS[i]} ${
                  step > i ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
                }`}
              >
                {l.letter}
              </div>
            ))}
          </div>

          <MarkRow label="Passed a quiz on it" count={ticks} start={inView} tone="done">
            {(i) => (
              <span className={`text-stamp-green transition-transform duration-200 motion-reduce:transition-none ${ticks > i ? 'scale-100' : 'scale-0'}`}>
                <Tick />
              </span>
            )}
          </MarkRow>

          <div className="relative">
            <MarkRow label="Asked a buyer out loud" count={0} start={inView} tone="empty">
              {() => null}
            </MarkRow>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-9 items-center justify-center sm:h-12">
              <span className="tl-stamp bg-sheet text-[10px] text-stamp-red sm:text-[13px]" style={{ ...stampStyle(done, 0, '-4deg'), mixBlendMode: 'normal' }}>
                Not on the test
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
        <Stat value="$0 to $3,970" label="Published prices, December 2026" />
        <Stat value="2.5 to 4.7 hours" label="Video in the courses aimed at sellers" />
        <Stat value="1 level" label="With a written and an oral exam: trainers" />
      </div>
    </div>
  )
}

type MarkRowProps = {
  label: string
  count: number
  start: boolean
  tone: 'done' | 'empty'
  children: (i: number) => ReactNode
}

function MarkRow({ label, count, start, tone, children }: MarkRowProps) {
  return (
    <div className="mt-4">
      <p className="tl-mono mb-1.5 flex items-baseline justify-between gap-3 text-[10px] font-semibold text-ink sm:text-[11px]">
        <span>{label}</span>
        <span className="shrink-0 whitespace-nowrap">
          <CountUp value={count} start={start} durationMs={150} /> / {N}
        </span>
      </p>
      <div className="grid grid-cols-8 gap-1 sm:gap-2">
        {LETTERS.map((l, i) => (
          <span
            key={l.name}
            className={`flex h-9 items-center justify-center border-2 border-ink sm:h-12 ${tone === 'done' ? 'bg-paper' : 'border-dashed bg-paper'}`}
          >
            {children(i)}
          </span>
        ))}
      </div>
    </div>
  )
}

function Tick() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden>
      <path d="M4 13l5.5 5.5L20 6" fill="none" stroke="currentColor" strokeWidth="4" />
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
