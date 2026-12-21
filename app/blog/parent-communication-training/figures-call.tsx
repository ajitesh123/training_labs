'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// the three-minute call home, drawn to scale, plus the version for voicemail
// ------------------------------------------------------------------------------
type Mode = 'live' | 'voicemail'

type Part = { label: string; secs: number; fill: string; line: string; why: string }

const CALLS: Record<Mode, { parts: Part[]; stamp: string }> = {
  live: {
    parts: [
      {
        label: 'Not an emergency',
        secs: 15,
        fill: 'bg-sheet',
        line: '“Hi, it’s Ms. Ortiz from Lincoln Middle. Eli is fine. Do you have three minutes?”',
        why: 'A call from school is scary until you say this.',
      },
      {
        label: 'One specific good thing',
        secs: 30,
        fill: 'bg-mint',
        line: '“On Tuesday he explained the density lab to his table better than I did.”',
        why: 'It has to be something only his teacher would know.',
      },
      {
        label: 'The concern, with evidence',
        secs: 30,
        fill: 'bg-peach',
        line: '“Three of his last five homework sets are missing.”',
        why: 'A count, not a label like “lazy” or “distracted.”',
      },
      {
        label: 'Ask, then stop talking',
        secs: 60,
        fill: 'bg-sky',
        line: '“What does homework look like at your place on a weeknight?”',
        why: 'The longest part of the call belongs to the parent.',
      },
      {
        label: 'One next step, with a date',
        secs: 45,
        fill: 'bg-butter',
        line: '“So he starts it in study hall, and I’ll text you Friday either way.”',
        why: '“Either way” means they hear good news too.',
      },
    ],
    stamp: 'Three minutes, one plan',
  },
  voicemail: {
    parts: [
      {
        label: 'Who is calling',
        secs: 5,
        fill: 'bg-sheet',
        line: '“Hi, this is Ms. Ortiz from Lincoln Middle, calling for Eli’s parent.”',
        why: 'Full name and school, said slowly.',
      },
      {
        label: 'Not an emergency',
        secs: 5,
        fill: 'bg-mint',
        line: '“Eli is fine, and this isn’t an emergency.”',
        why: 'Say it before anything else.',
      },
      {
        label: 'When you will try again',
        secs: 10,
        fill: 'bg-butter',
        line: '“I’ll try you tomorrow at 4, or you can reach me through the front office.”',
        why: 'No grades, no behavior. You don’t know who will listen.',
      },
    ],
    stamp: 'Twenty seconds, no details',
  },
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

export function ThreeMinuteCall() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [mode, setMode] = useState<Mode>('live')
  const { parts, stamp } = CALLS[mode]
  const step = useStepper(inView, parts.length, 1150, mode)
  const total = parts.reduce((s, p) => s + p.secs, 0)
  const startOf = (i: number) => parts.slice(0, i).reduce((s, p) => s + p.secs, 0)

  return (
    <Figure
      title="The call home, drawn to scale: where the time goes"
      caption="Example call. The timings are a target to practice against, not a measured average. The bar is drawn to scale, so the widest block is the one where the parent talks."
    >
      <div ref={ref}>
        <Segmented<Mode>
          label="Who picks up"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'live', label: 'They pick up' },
            { value: 'voicemail', label: 'Voicemail' },
          ]}
        />
        <div className="mt-4 flex h-11 border-2 border-ink bg-paper">
          {parts.map((p, i) => (
            <div
              key={`${mode}-${p.label}`}
              className={`flex items-center justify-center overflow-hidden border-ink transition-[width] duration-700 ease-out motion-reduce:transition-none ${
                step > i ? 'border-r-2 last:border-r-0' : ''
              } ${p.fill}`}
              style={{ width: step > i ? `${(p.secs / total) * 100}%` : '0%' }}
            >
              <span className="tl-mono text-[11px] font-bold text-ink">{i + 1}</span>
            </div>
          ))}
        </div>
        <div className="mt-1 flex justify-between">
          <span className="tl-mono text-[10px] text-ink-2">0:00</span>
          <span className="tl-mono text-[10px] text-ink-2">{clock(total)}</span>
        </div>
        <ol className="mt-3 space-y-2">
          {parts.map((p, i) => (
            <li
              key={`${mode}-${p.label}-row`}
              className={`grid grid-cols-[2.1rem_1fr] gap-x-3 border-2 border-ink p-2.5 transition-colors duration-300 ${
                step === i + 1 && step < parts.length ? 'bg-sheet' : 'bg-paper'
              }`}
            >
              <span className={`tl-mono flex h-8 w-8 items-center justify-center border-2 border-ink text-[12px] font-bold ${p.fill}`}>
                {i + 1}
              </span>
              <div>
                <p className="tl-mono text-[10.5px] font-semibold text-ink-2">
                  {clock(startOf(i))} · {p.label}
                </p>
                <p className="mt-0.5 text-[14px] leading-snug text-ink" style={printStyle(step > i, 0)}>
                  {p.line}
                </p>
                <p className={`mt-1 text-[12.5px] leading-snug text-ink-2 transition-opacity duration-500 ${step > i ? 'opacity-100' : 'opacity-0'}`}>
                  {p.why}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <span className="tl-stamp mt-5 text-stamp-green" style={stampStyle(step >= parts.length, 0.7, '-3deg')}>
          {stamp}
        </span>
      </div>
    </Figure>
  )
}
