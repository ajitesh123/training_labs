'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// portal first: who was more worried after reading results before the call
// ------------------------------------------------------------------------------
type Result = 'normal' | 'abnormal'

// Steitz et al., JAMA Network Open 2023: more worried after reading results before
// the clinician called, by whether the result was normal (294 of 5,918) or not (403 of 2,442).
const WORRIED: Record<Result, number> = { normal: 5.0, abnormal: 16.5 }
const CELLS = 100

export function PortalWorry() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [result, setResult] = useState<Result>('abnormal')
  const live = useReplay(inView, result)
  const lit = Math.round(WORRIED[result])

  return (
    <Figure
      title="They read it before you called: who was more worried, by result"
      caption="Each grid is 100 respondents; shaded squares are rounded to the nearest whole percent. Worry was self-reported by patients who reviewed results in the portal before a clinician contacted them."
      source="Steitz BD and colleagues, JAMA Network Open, March 2023: 8,139 respondents at four US academic medical centers."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Result>
            label="Result"
            value={result}
            onChange={setResult}
            options={[
              { value: 'normal', label: 'Normal result' },
              { value: 'abnormal', label: 'Not normal' },
            ]}
          />
          <p className="text-[14px] text-ink">
            More worried:{' '}
            <strong className="font-mono text-lg">
              <CountUp value={WORRIED[result]} start={inView} format={(n) => `${n.toFixed(1)}%`} />
            </strong>
          </p>
        </div>
        <div className="grid grid-cols-[minmax(0,15rem)_1fr] items-center gap-4 max-sm:grid-cols-1">
          <div className="grid grid-cols-10 gap-[3px] border-2 border-ink bg-paper p-1.5" aria-hidden>
            {Array.from({ length: CELLS }, (_, i) => (
              <span
                key={i}
                className={`aspect-square border border-ink/40 transition-colors duration-300 ${live && i < lit ? 'bg-peach' : 'bg-sheet'}`}
                style={{ transitionDelay: `${i * 25}ms` }}
              />
            ))}
          </div>
          <div className="space-y-3">
            <p className="text-[14px] leading-snug text-ink">
              {result === 'abnormal'
                ? 'About 1 in 6 patients with a result that was not normal said reading it first made them more worried. That is the person you are calling.'
                : 'With a normal result, 1 in 20 said reading it first raised their worry.'}
            </p>
            <div className="border-2 border-ink bg-mint p-3">
              <p className="tl-mono text-[10px] font-bold text-ink">Still wanted it early</p>
              <p className="text-[14px] leading-snug text-ink">
                <strong className="font-mono">95.3%</strong> of those with results that were not normal still preferred immediate release.
              </p>
            </div>
            <span key={result} className="tl-stamp text-stamp-red" style={stampStyle(live, 0.9, '-4deg')}>
              Ask what they have read
            </span>
          </div>
        </div>
      </div>
    </Figure>
  )
}
