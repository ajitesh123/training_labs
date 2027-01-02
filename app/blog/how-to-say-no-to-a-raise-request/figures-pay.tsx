'use client'

import { useState } from 'react'
import { AnimatedBars, CountUp, Figure, Segmented, SliderField, useInView } from '@/components/blog/figures'
import { LENA } from './content'
import { stampStyle } from './fx'

// ------------------------------------------------------------------------------
// who thinks they are underpaid: Payscale 2025 vs 2021
// ------------------------------------------------------------------------------
type Year = '2025' | '2021'

const BELIEF: Record<Year, { below: number; at: number; above: number }> = {
  '2025': { below: 74, at: 63, above: 47 },
  '2021': { below: 72, at: 57, above: 42 },
}

export function UnderpaidBelief() {
  const [year, setYear] = useState<Year>('2025')
  const b = BELIEF[year]
  return (
    <Figure
      title="Share of employees who believe they are paid below market, by what they are actually paid"
      caption="At market means within 10% of the national median for the job and experience level. Pay and beliefs come from Payscale’s online salary survey, so respondents chose to take it."
      source="Payscale, 2025 Fair Pay Impact Report (June 2025), 327,583 survey responses from January 2021 to January 2025."
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Segmented<Year>
          label="Survey year"
          value={year}
          onChange={setYear}
          options={[
            { value: '2025', label: '2025' },
            { value: '2021', label: '2021' },
          ]}
        />
        <p className="text-xs text-ink-2">Switch years to see the belief grow</p>
      </div>
      <AnimatedBars
        format="pct"
        max={100}
        items={[
          { label: 'Actually paid below market', value: b.below },
          { label: 'Actually paid at market', value: b.at, highlight: true, note: 'most of your team' },
          { label: 'Actually paid above market', value: b.above },
        ]}
      />
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// where their pay sits: compa-ratio and range position
// ------------------------------------------------------------------------------
const k = (n: number) => `$${Math.round(n / 1000)}k`
const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`

function verdict(pos: number): { text: string; good: boolean } {
  if (pos < 0.35) return { text: 'Low in range: a no needs a strong reason', good: false }
  if (pos <= 0.8) return { text: 'Mid range: show the data', good: true }
  return { text: 'Near the top: the path is a bigger job', good: true }
}

export function RangePosition() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [lo, setLo] = useState(LENA.min)
  const [span, setSpan] = useState(LENA.max - LENA.min)
  const [pay, setPay] = useState(LENA.pay)
  const [ask, setAsk] = useState(LENA.ask)
  const hi = lo + span
  const mid = (lo + hi) / 2
  const compa = pay / mid
  const pos = (pay - lo) / (hi - lo)
  // Axis runs a little past both ends so a pay or an ask outside the range still shows.
  const a0 = lo - span * 0.25
  const a1 = hi + span * 0.4
  const x = (n: number) => `${Math.min(Math.max(((n - a0) / (a1 - a0)) * 100, 0), 100)}%`
  const v = verdict(pos)

  return (
    <Figure
      title="Where does their pay sit? Compa-ratio and range position"
      caption="Defaults are the example in this post, not data: a $62,000 to $78,000 range, pay of $76,000 and an ask of $84,000. Compa-ratio is pay divided by the range midpoint; range position is how far pay has moved from the minimum to the maximum."
      source="Formulas as defined by Payscale, “A Crash Course in Key Compensation Metrics.”"
    >
      <div ref={ref} className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
        <div className="space-y-4">
          <SliderField label="Range minimum" value={lo} min={30000} max={150000} step={1000} onChange={setLo} format={usd} />
          <SliderField label="Range width" value={span} min={5000} max={60000} step={1000} onChange={setSpan} format={usd} hint={`Maximum: ${usd(hi)}`} />
          <SliderField label="Their pay today" value={pay} min={30000} max={220000} step={1000} onChange={setPay} format={usd} />
          <SliderField label="What they asked for" value={ask} min={30000} max={240000} step={1000} onChange={setAsk} format={usd} />
        </div>
        <div className="border-2 border-ink bg-paper p-4">
          <div className="relative mx-1 mb-10 mt-8 h-7">
            <div className="absolute inset-y-0 border-2 border-ink bg-sky-soft" style={{ left: x(lo), right: `calc(100% - ${x(hi)})` }} />
            <div className="absolute inset-y-0 border-l-2 border-dashed border-ink" style={{ left: x(mid) }} />
            {[
              { n: lo, label: 'Min' },
              { n: mid, label: 'Mid' },
              { n: hi, label: 'Max' },
            ].map((t) => (
              <p key={t.label} className="tl-mono absolute top-full mt-1 -translate-x-1/2 text-center text-[9.5px] leading-tight text-ink-2" style={{ left: x(t.n) }}>
                {t.label}
                <br />
                {k(t.n)}
              </p>
            ))}
            <span
              className="absolute bottom-full mb-1 -translate-x-1/2 border-2 border-ink bg-butter px-1 font-mono text-[10px] font-bold text-ink transition-[left] duration-700 ease-out"
              style={{ left: inView ? x(pay) : x(a0) }}
            >
              Pay
            </span>
            <span
              className="absolute inset-y-[-6px] w-1 -translate-x-1/2 bg-ink transition-[left] duration-700 ease-out"
              style={{ left: inView ? x(pay) : x(a0) }}
            />
            <span
              className="absolute inset-y-[-6px] w-0 -translate-x-1/2 border-l-[3px] border-dotted border-stamp-red transition-[left] delay-300 duration-700 ease-out"
              style={{ left: inView ? x(ask) : x(a0) }}
            />
          </div>
          <p className="mb-3 text-right text-[11px] text-ink-2">
            <span className="mr-1 inline-block h-3 w-0 border-l-[3px] border-dotted border-stamp-red align-middle" /> the ask
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div className="border-2 border-ink bg-sheet p-3">
              <p className="tl-mono text-[10px] text-ink-2">Compa-ratio</p>
              <CountUp value={compa} start={inView} format={(n) => n.toFixed(2)} className="font-mono text-2xl font-bold text-ink" />
            </div>
            <div className="border-2 border-ink bg-sheet p-3">
              <p className="tl-mono text-[10px] text-ink-2">Range position</p>
              <CountUp value={pos * 100} start={inView} format={(n) => `${Math.round(n)}%`} className="font-mono text-2xl font-bold text-ink" />
            </div>
          </div>
          <div className="mt-4 min-h-[36px]">
            <span key={v.text} className={`tl-stamp whitespace-normal ${v.good ? 'text-stamp-green' : 'text-stamp-red'}`} style={stampStyle(inView, 0.5, '-3deg')}>
              {v.text}
            </span>
          </div>
          {ask > hi && (
            <p className="mt-3 border-2 border-dashed border-ink bg-sheet p-2 text-[12.5px] text-ink-2">
              The ask is {usd(ask - hi)} above the top of this range. No raise inside the role can pay it; only a bigger role can.
            </p>
          )}
        </div>
      </div>
    </Figure>
  )
}
