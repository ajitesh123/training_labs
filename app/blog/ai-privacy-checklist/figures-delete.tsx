'use client'

import { useEffect, useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { useReplay } from './fx'

// ------------------------------------------------------------------------------
// you press delete on day 0: who still has a copy, and for how long?
// ------------------------------------------------------------------------------
type Mode = 'before' | 'after'
// days: a known limit. null: no number published, so the bar runs off the edge.
type Copy = { days: number | null; text: string }
type Holder = { name: string } & Record<Mode, Copy>

const HOLDERS: Holder[] = [
  { name: 'The training app', before: { days: null, text: '“As long as necessary”' }, after: { days: 0, text: 'Gone the same day' } },
  { name: 'The AI model supplier', before: { days: 30, text: 'Up to 30 days' }, after: { days: 0, text: 'Zero retention, if approved' } },
  { name: 'The speech-to-text supplier', before: { days: null, text: 'Kept to improve its models' }, after: { days: 0, text: 'Opted out' } },
  { name: 'The voice supplier', before: { days: null, text: 'Kept, no number given' }, after: { days: 0, text: 'Zero retention, on some plans' } },
  { name: 'Backups', before: { days: null, text: 'Ask' }, after: { days: 30, text: '30 days, in the contract' } },
  { name: 'The file your manager saved', before: { days: null, text: 'On a laptop' }, after: { days: 0, text: 'Downloads switched off' } },
]
const AXIS_DAYS = 90
const WAIT_MS = 4600

export function AfterDelete() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [mode, setMode] = useState<Mode>('before')
  const [touched, setTouched] = useState(false)
  const live = useReplay(inView, mode)
  const left = HOLDERS.filter((h) => h[mode].days !== 0).length

  // Shows the default answers first, then what changes when somebody asks.
  useEffect(() => {
    if (!inView || touched || mode === 'after') return
    const id = window.setTimeout(() => setMode('after'), WAIT_MS)
    return () => window.clearTimeout(id)
  }, [inView, touched, mode])

  const choose = (m: Mode) => {
    setTouched(true)
    setMode(m)
  }

  return (
    <Figure
      title="You press delete on day zero. Who still has a copy?"
      caption="An example chain, not any one product. The three supplier rows follow the published defaults in the table below. Striped bars have no end date we could find, so they run off the page."
      source="OpenAI, Anthropic, Deepgram and ElevenLabs documentation, read December 2026."
    >
      <div ref={ref}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Segmented<Mode>
            label="Which answers"
            value={mode}
            onChange={choose}
            options={[
              { value: 'before', label: 'Nobody asked' },
              { value: 'after', label: 'You asked' },
            ]}
          />
          <p className={`border-2 border-ink px-3 py-1.5 font-mono text-[17px] font-bold leading-none text-ink transition-colors duration-500 ${mode === 'after' ? 'bg-mint' : 'bg-peach'}`}>
            {left} {left === 1 ? 'copy' : 'copies'} left
          </p>
        </div>
        <ol className="mt-4 space-y-3 border-2 border-ink bg-paper px-3 pb-2.5 pt-3 sm:px-4">
          {HOLDERS.map((h, i) => (
            <Row key={h.name} name={h.name} copy={h[mode]} live={live} delay={i * 90} />
          ))}
          <li aria-hidden className="relative h-5 font-mono text-[12.5px] font-semibold text-ink">
            <span className="absolute left-0">Delete</span>
            <span className="absolute left-1/3 -translate-x-1/2">30 days</span>
            <span className="absolute left-2/3 -translate-x-1/2">60</span>
            <span className="absolute right-0">90+</span>
          </li>
        </ol>
      </div>
    </Figure>
  )
}

type RowProps = { name: string; copy: Copy; live: boolean; delay: number }

function Row({ name, copy, live, delay }: RowProps) {
  const open = copy.days === null
  const pct = open ? 100 : ((copy.days ?? 0) / AXIS_DAYS) * 100
  return (
    <li>
      <p className="flex flex-wrap items-baseline justify-between gap-x-3 text-[15px] leading-snug">
        <span className="font-semibold text-ink">{name}</span>
        <span className={`text-[14px] ${copy.days === 0 ? 'text-stamp-green' : 'text-ink-2'}`}>{copy.text}</span>
      </p>
      <div className="relative mt-1 h-5 border-2 border-ink bg-sheet">
        <div
          className="absolute inset-y-0 left-0 overflow-hidden transition-[width] duration-[900ms] ease-out motion-reduce:transition-none"
          style={{ width: live ? `${pct}%` : '0%', transitionDelay: `${delay}ms` }}
        >
          {open ? (
            <svg className="h-full w-full" aria-hidden>
              <defs>
                <pattern id="no-end-date" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <rect width="12" height="12" fill="var(--color-peach)" />
                  <rect width="5" height="12" fill="var(--color-stamp-red)" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#no-end-date)" />
            </svg>
          ) : (
            <div className="h-full border-r-2 border-ink bg-butter" />
          )}
        </div>
      </div>
    </li>
  )
}
