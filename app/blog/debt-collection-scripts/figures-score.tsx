'use client'

import { useEffect, useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// score a dispute call: the same consumer, an agent who pushes and one who switches
// ------------------------------------------------------------------------------
type Version = 'push' | 'switch'

const MARKS = ['Dispute logged, out loud', 'Payment ask stopped', 'Written route and date explained', 'Notice offered again']

const CALLS: Record<Version, { lines: { who: string; text: string }[]; pass: boolean[] }> = {
  push: {
    lines: [
      { who: 'Consumer', text: '“That’s not my debt.”' },
      { who: 'Agent', text: '“Our records show it’s yours. Can we set up a payment today?”' },
      { who: 'Consumer', text: '“I just told you it’s not mine.”' },
      { who: 'Agent', text: '“If you pay $50 now, we can sort the rest out later.”' },
    ],
    pass: [false, false, false, false],
  },
  switch: {
    lines: [
      { who: 'Consumer', text: '“That’s not my debt.”' },
      { who: 'Agent', text: '“Understood. I’m noting that you dispute this debt.”' },
      { who: 'Agent', text: '“If you dispute in writing by February 10, we stop collecting until we send you verification.”' },
      { who: 'Agent', text: '“Would you like me to resend the notice with the address?”' },
    ],
    pass: [true, true, true, true],
  },
}

const LINE_STEPS = 4
const STEP_MS = 700

export function ScoreDisputeCall() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [picked, setPicked] = useState<Version | null>(null)
  const [auto, setAuto] = useState<Version>('push')
  const version = picked ?? auto
  const call = CALLS[version]
  const step = useStepper(inView, LINE_STEPS + MARKS.length, STEP_MS, version)
  const score = call.pass.filter(Boolean).length
  const done = step >= LINE_STEPS + MARKS.length

  // show the pushy call first, then switch to the scripted one once on its own
  useEffect(() => {
    if (!inView || picked || auto === 'switch' || !done) return
    const id = window.setTimeout(() => setAuto('switch'), 2200)
    return () => window.clearTimeout(id)
  }, [inView, picked, auto, done])

  return (
    <Figure
      title="Score this dispute call: an agent who pushes on, and one who switches tracks"
      caption="Example calls written for this post. The four marks are house pass marks built on 12 CFR 1006.38; the figure plays the pushy call, then the scripted one."
      source="Pass marks written for this post; dispute rules from Regulation F, eCFR, read December 2026."
    >
      <div ref={ref}>
        <Segmented
          label="Version"
          value={version}
          onChange={setPicked}
          options={[
            { value: 'push', label: 'Agent pushes on' },
            { value: 'switch', label: 'Agent switches tracks' },
          ]}
        />
        <div className="mt-4 grid gap-4 md:grid-cols-[1.3fr_1fr]">
          <div className="min-h-[230px] space-y-2 border-2 border-ink bg-paper p-3">
            {call.lines.map((l, i) => (
              <div key={`${version}-${i}`} className={`flex ${l.who === 'Agent' ? 'justify-start' : 'justify-end'}`}>
                <p
                  className={`flex max-w-[92%] items-baseline gap-1 border-2 border-ink px-2.5 py-1.5 text-[13px] leading-snug text-ink transition-all duration-300 ${
                    l.who === 'Agent' ? 'bg-sheet' : 'bg-sky-soft'
                  } ${step > i ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}
                >
                  <span className="tl-mono shrink-0 text-[9.5px] font-bold text-ink-2">{l.who}:</span>
                  <span className="block" style={printStyle(step > i, 0.05)}>
                    {l.text}
                  </span>
                </p>
              </div>
            ))}
          </div>
          <div className="flex flex-col border-2 border-ink bg-sheet p-3">
            <p className="tl-mono text-[10.5px] font-bold text-ink-2">Observer’s sheet</p>
            <ul className="mt-2 flex-1 space-y-2">
              {MARKS.map((m, i) => {
                const on = step > LINE_STEPS + i
                return (
                  <li key={m} className="flex items-center justify-between gap-2 border-b border-ink/15 pb-1.5 text-[12.5px] text-ink">
                    <span>{m}</span>
                    <span
                      className={`tl-mono border-2 border-ink px-1.5 text-[11px] font-bold transition-opacity duration-200 ${
                        call.pass[i] ? 'bg-mint text-stamp-green' : 'bg-peach text-stamp-red'
                      } ${on ? 'opacity-100' : 'opacity-0'}`}
                    >
                      {call.pass[i] ? 'Yes' : 'No'}
                    </span>
                  </li>
                )
              })}
            </ul>
            <div className="mt-3 flex items-center justify-between">
              <p className="tl-mono text-[13px] font-bold text-ink">
                Score <CountUp value={done ? score : 0} start={done} durationMs={500} /> / 4
              </p>
              <span
                className={`tl-stamp ${score === 4 ? 'text-stamp-green' : 'text-stamp-red'}`}
                style={stampStyle(done, 0.1, '-5deg')}
              >
                {score === 4 ? 'Pass' : 'Retrain'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Figure>
  )
}
