'use client'

import { useState } from 'react'
import { Figure, Segmented, SliderField, useInView } from '@/components/blog/figures'
import { SORT_LINES, type Verdict } from './data'
import { stampStyle } from './fx'

// ------------------------------------------------------------------------------
// sort eight caller lines: fair or mis-selling?
// ------------------------------------------------------------------------------
export function MisSellSorter() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  const [picks, setPicks] = useState<Record<number, Verdict>>({})
  const done = Object.keys(picks).length
  const right = SORT_LINES.filter((l, i) => picks[i] === l.verdict).length

  return (
    <Figure
      title="Fair, or mis-selling? Sort what a caller might say"
      caption="Lines written for this guide. Verdicts follow the definition of mis-selling and the illustrative dark-pattern list in RBI’s Responsible Business Conduct amendments, in force from 1 January 2027, and RBI’s credit card directions. Your compliance team decides how they apply to your products."
      source="RBI (Commercial Banks, Responsible Business Conduct) Second Amendment Directions, 2026, paragraphs 4(20A), 85N, 85O, 85V and Annex IIA; RBI credit card directions. Read December 2026."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <p className="tl-mono text-[11px] font-semibold text-ink-2">
            Sorted {done} of {SORT_LINES.length}
            {done > 0 && ` · ${right} right`}
          </p>
          <button type="button" onClick={() => setPicks({})} className="tl-btn tl-btn-sm">
            Reset
          </button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {SORT_LINES.map((l, i) => {
            const pick = picks[i]
            const isMis = l.verdict === 'mis'
            return (
              <div
                key={l.line}
                className={`flex flex-col border-2 border-ink p-3 ${inView ? 'blog-fade-up' : 'opacity-0'} ${pick ? (isMis ? 'bg-peach' : 'bg-mint') : 'bg-paper'}`}
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <p className="text-[14px] font-semibold leading-snug text-ink">{l.line}</p>
                <p className="mt-1 text-[12px] leading-snug text-ink-2">{l.meaning}</p>
                {pick ? (
                  <div className="mt-3 flex flex-wrap items-center gap-2.5">
                    <span className={`tl-stamp ${isMis ? 'text-stamp-red' : 'text-stamp-green'}`} style={stampStyle(true, 0, isMis ? '4deg' : '-4deg')}>
                      {isMis ? 'Mis-selling' : 'Fair'}
                    </span>
                    <p className="min-w-0 flex-1 text-[12px] leading-snug text-ink">
                      {pick === l.verdict ? 'Right. ' : 'Not quite. '}
                      {l.why}
                    </p>
                  </div>
                ) : (
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => setPicks((p) => ({ ...p, [i]: 'fair' }))}
                      className="tl-mono cursor-pointer border-2 border-ink bg-sheet px-2.5 py-1 text-[11px] font-semibold text-ink hover:bg-mint"
                    >
                      Fair
                    </button>
                    <button
                      type="button"
                      onClick={() => setPicks((p) => ({ ...p, [i]: 'mis' }))}
                      className="tl-mono cursor-pointer border-2 border-ink bg-sheet px-2.5 py-1 text-[11px] font-semibold text-ink hover:bg-peach"
                    >
                      Mis-selling
                    </button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// before you dial: the hour, and the number the call must come from
// ------------------------------------------------------------------------------
type CallKind = 'pitch' | 'mixed' | 'service'

const KINDS: Record<CallKind, { label: string; series: string; note: string }> = {
  pitch: {
    label: 'Sales pitch',
    series: '140xx',
    note: 'Promotional calls come from 140-series numbers and must respect each person’s Do Not Disturb choice.',
  },
  mixed: {
    label: 'Service call + an offer',
    series: '140xx',
    note: 'Add a pitch to a service call and TRAI treats the whole call as promotional.',
  },
  service: {
    label: 'Service call only',
    series: '1600xx',
    note: 'Banks, NBFCs and insurers make service and transactional calls from 1600-series numbers.',
  },
}

const AXIS = [
  { h: 6, label: '6 am' },
  { h: 9, label: '9 am' },
  { h: 19, label: '7 pm' },
  { h: 23, label: '11 pm' },
]

const hourLabel = (h: number) => `${h % 12 === 0 ? 12 : h % 12}:00 ${h < 12 || h === 24 ? 'am' : 'pm'}`

export function PreDialCheck() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [hour, setHour] = useState(20)
  const [kind, setKind] = useState<CallKind>('pitch')
  const inHours = hour >= 9 && hour < 19
  const k = KINDS[kind]

  return (
    <Figure
      title="Before you dial: is it the right hour, and the right number?"
      caption="The 9 am to 7 pm window applies to a bank’s direct selling and marketing agents under RBI’s 2027 directions; calls outside it need the customer’s request. The number series and the mixed-call rule come from TRAI’s customer preference regulations. Check the rules for your own type of lender or insurer."
      source="RBI Second Amendment Directions, 2026, paragraph 85N(4); TRAI TCCCPR as amended (consolidated text, November 2026); TRAI 1600-series directions of 19 November and 16 December 2025."
    >
      <div ref={ref} className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-5">
          <SliderField label="Time of the call" value={hour} min={6} max={23} step={1} onChange={setHour} format={hourLabel} />
          <div>
            <div className="relative h-6 border-2 border-ink bg-paper">
              <div className="absolute inset-y-0 border-x-2 border-ink bg-mint" style={{ left: `${((9 - 6) / 17) * 100}%`, width: `${(10 / 17) * 100}%` }} />
              <div
                className="absolute -top-1.5 h-8 w-1 bg-ink transition-[left] duration-300 motion-reduce:transition-none"
                style={{ left: `calc(${((hour - 6) / 17) * 100}% - 2px)` }}
              />
            </div>
            <div className="relative mt-1 h-4 font-mono text-[10px] text-ink-2">
              {AXIS.map((a) => (
                <span key={a.label} className="absolute -translate-x-1/2 whitespace-nowrap first:translate-x-0 last:-translate-x-full" style={{ left: `${((a.h - 6) / 17) * 100}%` }}>
                  {a.label}
                </span>
              ))}
            </div>
          </div>
          <span
            key={`h-${inHours}`}
            className={`tl-stamp ${inHours ? 'text-stamp-green' : 'text-stamp-red'}`}
            style={stampStyle(inView, 0.1, inHours ? '-4deg' : '4deg')}
          >
            {inHours ? 'Normal calling hours' : 'Only if the customer asked'}
          </span>
        </div>

        <div className="space-y-4">
          <Segmented<CallKind>
            label="Type of call"
            value={kind}
            onChange={setKind}
            options={(Object.keys(KINDS) as CallKind[]).map((v) => ({ value: v, label: KINDS[v].label }))}
          />
          <div className="border-2 border-ink bg-paper p-4 shadow-[5px_5px_0_var(--color-ink)]">
            <p className="tl-mono text-[10px] font-bold text-ink-2">Caller ID must start</p>
            <p key={kind} className="blog-fade-up font-mono text-[34px] font-bold leading-tight text-ink">
              {k.series}
            </p>
            <p className="mt-2 text-[13px] leading-snug text-ink">{k.note}</p>
          </div>
        </div>
      </div>
    </Figure>
  )
}
