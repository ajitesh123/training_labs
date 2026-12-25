'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// score this call: the same patient, a report and an SBAR call
// ------------------------------------------------------------------------------
type Version = 'weak' | 'strong'

const MARKS = [
  'First sentence: caller, unit, patient, problem',
  'A baseline to compare against',
  'Assessment said aloud',
  'Request with an action and a time',
  'Order read back',
]

const CALLS: Record<Version, { lines: { who: string; text: string }[]; pass: boolean[]; firstWords: number }> = {
  weak: {
    lines: [
      {
        who: 'Nurse',
        text: 'Hi, it’s Jo from 6 West, about Mr. Diaz. He came in Tuesday with a urine infection, he’s on IV antibiotics, his daughter’s here tonight, and his temp is 38.9.',
      },
      { who: 'Nurse', text: 'His heart rate is 118. I just wanted to let you know.' },
      { who: 'Dr', text: 'His vitals were fine at four. Recheck him in an hour.' },
      { who: 'Nurse', text: 'Okay, thanks.' },
    ],
    pass: [false, false, false, false, false],
    firstWords: 30,
  },
  strong: {
    lines: [
      { who: 'Nurse', text: 'This is Jo on 6 West about Mr. Diaz in bed 4. He’s spiking a fever and his pressure is dropping.' },
      { who: 'Nurse', text: 'He’s 70, in with a urine infection. At four he was 37.4, heart rate 84, pressure 124 over 76.' },
      { who: 'Nurse', text: 'Now he’s 38.9, 118, and 96 over 58, and his daughter says he’s not himself. I’m worried about sepsis.' },
      { who: 'Nurse', text: 'I’d like you to see him now, and I’d like to start our sepsis pathway. Is that okay?' },
      { who: 'Dr', text: 'Yes. Start it, cultures first. I’ll be there in 15.' },
      { who: 'Nurse', text: 'Starting the pathway, cultures first, you’re here in 15 minutes.' },
    ],
    pass: [true, true, true, true, true],
    firstWords: 14,
  },
}

const WORDS_PER_SECOND = 2.5

export function ScoreThisCall() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [version, setVersion] = useState<Version>('strong')
  const call = CALLS[version]
  const lineSteps = call.lines.length
  const step = useStepper(inView, lineSteps + MARKS.length, 420, version)
  const score = call.pass.filter(Boolean).length

  return (
    <Figure
      title="Score this call: the same patient, reported two ways"
      caption="Example calls written for this post, using scenario 9. “Seconds to the problem” counts the words spoken before the problem is named, at about 150 words a minute."
    >
      <div ref={ref}>
        <div className="mb-4">
          <Segmented<Version>
            label="Call version"
            value={version}
            onChange={setVersion}
            options={[
              { value: 'weak', label: 'A report' },
              { value: 'strong', label: 'An SBAR call' },
            ]}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-[1.4fr_1fr]">
          <div className="space-y-2 border-2 border-ink bg-paper p-3">
            {call.lines.map((l, i) => (
              <p key={l.text} className="text-[13px] leading-snug text-ink" style={printStyle(step >= i + 1, 0)}>
                <span className={`tl-mono mr-1.5 border border-ink px-1 text-[9.5px] font-bold ${l.who === 'Dr' ? 'bg-sky-soft' : 'bg-butter'}`}>
                  {l.who}
                </span>
                {l.text}
              </p>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <div className="border-2 border-ink bg-sheet p-3">
              <p className="tl-mono mb-2 text-[10px] font-bold text-ink-2">Observer’s five marks</p>
              <ul className="space-y-1.5">
                {MARKS.map((m, i) => {
                  const shown = step >= lineSteps + i + 1
                  const ok = call.pass[i]
                  return (
                    <li key={m} className="flex items-start gap-2 text-[12.5px] leading-snug text-ink">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 border-ink font-mono text-[11px] font-bold transition-all duration-300 ${
                          shown ? (ok ? 'scale-100 bg-mint text-stamp-green' : 'scale-100 bg-peach text-stamp-red') : 'scale-75 bg-sheet text-transparent'
                        }`}
                      >
                        {ok ? '✓' : '✗'}
                      </span>
                      {m}
                    </li>
                  )
                })}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="border-2 border-ink bg-paper p-2.5">
                <p className="tl-mono text-[9.5px] font-bold text-ink-2">Score</p>
                <p className="font-mono text-2xl font-bold text-ink">
                  <CountUp value={step >= lineSteps + MARKS.length ? score : 0} start={inView} />
                  <span className="text-sm text-ink-2"> / 5</span>
                </p>
              </div>
              <div className="border-2 border-ink bg-paper p-2.5">
                <p className="tl-mono text-[9.5px] font-bold text-ink-2">Seconds to the problem</p>
                <p className="font-mono text-2xl font-bold text-ink">
                  <CountUp value={call.firstWords / WORDS_PER_SECOND} start={inView} format={(n) => n.toFixed(0)} />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Figure>
  )
}
