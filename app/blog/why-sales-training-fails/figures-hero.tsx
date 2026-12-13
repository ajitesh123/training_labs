'use client'

import { CountUp, useInView } from '@/components/blog/figures'
import { VERSIONS } from './content'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: one statistic retyped four times, until the condition falls off
// ------------------------------------------------------------------------------
const PER_ROW = 4
const LAST = VERSIONS.length * PER_ROW + 2

export function StatTrailHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  const step = useStepper(inView, LAST, 300, 'hero')

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-4 pt-4 shadow-[7px_7px_0_var(--color-ink)] sm:px-6 sm:pb-6 sm:pt-5"
    >
      <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ One statistic, 44 years of retyping ]</p>
      <div className="mb-5 mt-2 flex flex-wrap items-end gap-x-4 gap-y-1">
        <CountUp
          value={87}
          start={inView}
          format={(n) => `${Math.round(n)}%`}
          className="font-mono text-[64px] font-bold leading-[0.85] tracking-[-0.04em] text-ink sm:text-[92px]"
        />
        <p className="pb-1 text-[16px] font-semibold leading-tight text-ink sm:text-[19px]">
          of sales training is lost.
          <br />
          <span className="text-ink-2">Watch the middle column.</span>
        </p>
      </div>

      <div className="border-2 border-ink bg-paper">
        <div className="hidden grid-cols-[0.9fr_1fr_1.15fr_0.95fr] border-b-2 border-ink bg-sheet sm:grid">
          {['Year', 'What is lost', 'On what condition', 'By when'].map((h) => (
            <p key={h} className="tl-mono px-3 py-2 text-[10.5px] font-semibold text-ink-2">
              {h}
            </p>
          ))}
        </div>
        <ol className="divide-y-2 divide-ink">
          {VERSIONS.map((v, r) => {
            const at = r * PER_ROW
            return (
              <li key={v.year} className="grid grid-cols-3 sm:grid-cols-[0.9fr_1fr_1.15fr_0.95fr]">
                <div
                  className={`col-span-3 border-b-2 border-dashed border-ink/25 px-3 py-2 transition-opacity duration-300 sm:col-span-1 sm:border-b-0 sm:py-3 ${
                    step > at ? 'opacity-100' : 'opacity-25'
                  }`}
                >
                  <p className="font-mono text-[17px] font-bold leading-none text-ink sm:text-[20px]">{v.year}</p>
                  <p className="mt-1 text-[11.5px] leading-snug text-ink-2">{v.where}</p>
                </div>
                <Cell text={v.lost} on={step > at + 1} edge="border-l-0 sm:border-l-2" />
                {v.unless ? (
                  <Cell text={v.unless} on={step > at + 2} fill="bg-mint" strong />
                ) : (
                  <div
                    className={`flex items-center justify-center border-l-2 border-dashed border-ink/25 px-1 py-3 transition-colors duration-300 ${
                      step > at + 2 ? 'bg-peach' : ''
                    }`}
                  >
                    <span
                      className="tl-stamp text-[9px] text-stamp-red sm:text-[11.5px]"
                      style={{ ...stampStyle(step > at + 2, 0.15, r % 2 ? '4deg' : '-5deg'), mixBlendMode: 'normal' }}
                    >
                      Dropped
                    </span>
                  </div>
                )}
                <Cell text={v.when} on={step > at + 3} />
              </li>
            )
          })}
        </ol>
      </div>

      <div
        className={`mt-5 border-2 border-ink bg-butter p-3.5 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
          step >= LAST ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
        }`}
      >
        <p className="text-[15.5px] font-semibold leading-snug text-ink sm:text-[17px]">
          The original was never about memory. It was about what happens to a new skill when nobody follows up.
        </p>
      </div>
      <p className="mt-3 text-[11px] leading-snug text-ink-2">
        Wording shortened. Sources: Training and Development Journal, November 1979 and August 1990; SBI, September 2016;
        Highspot’s note in ATD’s State of Sales Training, June 2023.
      </p>
    </div>
  )
}

type CellProps = { text: string; on: boolean; fill?: string; strong?: boolean; edge?: string }

function Cell({ text, on, fill = '', strong = false, edge = 'border-l-2' }: CellProps) {
  return (
    <div
      className={`flex items-center border-dashed border-ink/25 px-2 py-2.5 transition-colors duration-300 sm:px-3 ${edge} ${on ? fill : ''}`}
    >
      <p
        className={`text-[12.5px] leading-snug text-ink motion-reduce:![clip-path:none] sm:text-[14.5px] ${strong ? 'font-semibold' : ''}`}
        style={printStyle(on, 0)}
      >
        {text}
      </p>
    </div>
  )
}
