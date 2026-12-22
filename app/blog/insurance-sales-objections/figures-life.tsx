'use client'

import { CountUp, Figure, useInView } from '@/components/blog/figures'
import { stampStyle } from './fx'

// ------------------------------------------------------------------------------
// the price in the client's head: a guess that slides far past the quote
// ------------------------------------------------------------------------------
const MAX_X = 6
const pos = (x: number) => `${(x / MAX_X) * 100}%`

const CHIPS = [
  { value: 75, suffix: '%', label: 'about three in four consumers overestimate the cost', fill: 'bg-peach' },
  { value: 46, suffix: '%', label: 'say their estimate was a gut feeling or a wild guess', fill: 'bg-butter' },
  { value: 4, suffix: '%', label: 'of consumers 30 and younger priced a basic policy correctly', fill: 'bg-sky-soft' },
]

export function GuessVsQuote() {
  const { ref, inView } = useInView<HTMLDivElement>(0.4)
  return (
    <Figure
      title="The price in the client’s head: under-31s guess five to six times the real cost"
      caption="The ruler shows the size of the gap for a $250,000, 20-year term policy, as a multiple of the real price; LIMRA does not publish the dollar figures in its summary. “About three in four” is LIMRA’s wording; we show it as 75%. The gap narrows with age."
      source="2026 Insurance Barometer Study, LIMRA and Life Happens (survey of 5,237 adults, January 2026), member toolkit (August 2026) and Life Happens summary (June 2026)."
    >
      <div ref={ref}>
        <div className="relative mx-2 mb-2 mt-14 h-10 border-2 border-ink bg-paper sm:mx-4">
          <div
            className={`absolute inset-y-0 border-x-2 border-dashed border-ink bg-butter/70 transition-opacity delay-1000 duration-500 ${inView ? 'opacity-100' : 'opacity-0'}`}
            style={{ left: pos(5), width: `${100 / MAX_X}%` }}
          />
          <div
            className="absolute inset-y-0 left-0 border-r-2 border-ink bg-peach transition-[width] delay-300 duration-[1600ms] ease-out motion-reduce:transition-none"
            style={{ width: inView ? pos(5.5) : pos(1) }}
          />
          <div className="absolute inset-y-0 left-0 border-r-2 border-ink bg-mint" style={{ width: pos(1) }} />
          <Tag at={1} fill="bg-mint" label="Real quote" />
          <div
            className="absolute bottom-full mb-1.5 -translate-x-3/4 transition-[left] delay-300 duration-[1600ms] ease-out motion-reduce:transition-none"
            style={{ left: inView ? pos(5.5) : pos(1) }}
          >
            <span className="tl-mono block whitespace-nowrap border-2 border-ink bg-peach px-1.5 py-0.5 text-[10.5px] font-bold text-ink">
              Their guess
            </span>
          </div>
        </div>
        <div className="relative mx-2 mt-9 h-5 sm:mx-4" aria-hidden>
          {Array.from({ length: MAX_X + 1 }, (_, i) => (
            <span key={i} className="tl-mono absolute -translate-x-1/2 text-[10.5px] text-ink-2" style={{ left: pos(i) }}>
              {i}×
            </span>
          ))}
        </div>
        <div className="mt-2 flex justify-end">
          <span className="tl-stamp text-stamp-red" style={stampStyle(inView, 1.9, '-4deg')}>
            5 to 6 times too high
          </span>
        </div>
        <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
          {CHIPS.map((c, i) => (
            <div
              key={c.label}
              className={`border-2 border-ink p-3 ${c.fill} ${inView ? 'blog-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${1400 + i * 200}ms` }}
            >
              <p className="font-mono text-2xl font-bold text-ink">
                <CountUp value={c.value} start={inView} />
                {c.suffix}
              </p>
              <p className="mt-1 text-[13px] leading-snug text-ink">{c.label}</p>
            </div>
          ))}
        </div>
      </div>
    </Figure>
  )
}

function Tag({ at, fill, label }: { at: number; fill: string; label: string }) {
  return (
    <div className="absolute top-full mt-1.5 -translate-x-1/2" style={{ left: pos(at) }}>
      <span className={`tl-mono block whitespace-nowrap border-2 border-ink px-1.5 py-0.5 text-[10.5px] font-bold text-ink ${fill}`}>
        {label}
      </span>
    </div>
  )
}
