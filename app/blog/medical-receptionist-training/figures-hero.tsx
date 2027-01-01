'use client'

import { useState } from 'react'
import { Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: five moments from one morning at the front desk, answered two ways
// ------------------------------------------------------------------------------
type Mode = 'new' | 'trained'
type Row = { time: string; who: string; line: string; reply: string; stamp: string; good: boolean }

const MOMENTS = [
  { time: '8:02', who: 'Caller', line: '“My dad’s had chest pain for twenty minutes. Can he come in today?”' },
  { time: '8:06', who: 'Caller', line: '“Are my blood results back? What was my cholesterol?”' },
  { time: '8:11', who: 'Caller', line: '“I’m Ana Ruiz’s husband. What was her appointment for?”' },
  { time: '8:15', who: 'Caller', line: '“I have bloods tomorrow. Do I need to fast?”' },
  { time: '8:21', who: 'Voicemail', line: 'Calling Maria back about Tuesday’s test.' },
]

const REPLIES: Record<Mode, Omit<Row, 'time' | 'who' | 'line'>[]> = {
  new: [
    { reply: '“Let me put you on hold and check the book.”', stamp: 'On hold', good: false },
    { reply: '“It says 262. That’s flagged high.”', stamp: 'Read a result', good: false },
    { reply: '“She saw Dr. Patel about her back.”', stamp: 'Shared her visit', good: false },
    { reply: '“Yes, just skip breakfast.”', stamp: 'Vague', good: false },
    { reply: '“Hi Maria, your pregnancy test came back. Call us.”', stamp: 'Too much', good: false },
  ],
  trained: [
    { reply: '“Please hang up and call 911 now. If you can’t, stay on and we’ll call.”', stamp: '911 now', good: true },
    { reply: '“They’re in and Dr. Lee has them. I can book her call at 2 or 4.”', stamp: 'Routed', good: true },
    { reply: '“I can’t discuss her visit, but I can pass her a message.”', stamp: 'Protected', good: true },
    { reply: '“I’ll read the lab sheet to you. What time will you stop eating?”', stamp: 'Teach-back', good: true },
    { reply: '“This is Cedar Lane Clinic for Maria. Please call us at 555-0142.”', stamp: 'Limited', good: true },
  ],
}

export function DeskMorningHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const [mode, setMode] = useState<Mode>('new')
  const [run, setRun] = useState(0)
  const replies = REPLIES[mode]
  const step = useStepper(inView, MOMENTS.length, 1500, `${mode}-${run}`)
  const shown = replies.slice(0, step)
  const safe = shown.filter((r) => r.good).length
  const slips = shown.length - safe
  const done = step >= MOMENTS.length

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ Example morning: five moments at a clinic front desk ]</p>
        <button type="button" onClick={() => setRun((r) => r + 1)} className="tl-btn tl-btn-sm">
          Replay
        </button>
      </div>
      <div className="mt-3">
        <Segmented<Mode>
          label="Who is at the desk"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'new', label: 'Untrained' },
            { value: 'trained', label: 'After two weeks of practice' },
          ]}
        />
      </div>

      <div className="mt-4 space-y-2.5">
        {MOMENTS.map((m, i) => {
          const r = replies[i]
          const on = step > i
          return (
            <div
              key={`${mode}-${run}-${i}`}
              className={`grid gap-2 border-2 border-ink p-2.5 transition-colors duration-300 sm:grid-cols-[52px_minmax(0,1fr)_minmax(0,1.1fr)_124px] sm:items-center ${
                on ? 'bg-sheet' : 'bg-paper'
              }`}
            >
              <span className="tl-mono text-[11px] font-bold text-ink-2">{m.time}</span>
              <p className={`text-[13px] leading-snug text-ink transition-opacity duration-300 ${on ? 'opacity-100' : 'opacity-25'}`}>
                <span className="tl-mono mr-1.5 bg-peach px-1 text-[9.5px] font-bold">{m.who}</span>
                {m.line}
              </p>
              <p className="tl-line text-[13px] font-semibold leading-snug text-ink" style={printStyle(on, 0.35)}>
                <span className="tl-mono mr-1.5 bg-sky px-1 text-[9.5px] font-bold">Desk</span>
                {r.reply}
              </p>
              <span
                className={`tl-stamp justify-self-start ${r.good ? 'text-stamp-green' : 'text-stamp-red'}`}
                style={stampStyle(on, 1.05, i % 2 ? '4deg' : '-5deg')}
              >
                {r.stamp}
              </span>
            </div>
          )
        })}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="border-2 border-ink bg-mint p-3">
          <p className="tl-mono text-[10.5px] font-semibold text-ink-2">Handled safely</p>
          <p className="font-mono text-2xl font-bold tabular-nums text-ink">
            {safe}
            <span className="text-base text-ink-2"> / 5</span>
          </p>
        </div>
        <div className="border-2 border-ink bg-peach p-3">
          <p className="tl-mono text-[10.5px] font-semibold text-ink-2">Slips before 8:30</p>
          <p className="font-mono text-2xl font-bold tabular-nums text-ink">{slips}</p>
        </div>
      </div>
      <div className="mt-4">
        <span
          key={`${mode}-${run}-end`}
          className={`tl-stamp ${mode === 'trained' ? 'text-stamp-green' : 'text-stamp-red'}`}
          style={stampStyle(done, 0.4, '-4deg')}
        >
          {mode === 'trained' ? 'Safe morning' : 'Five slips, one emergency'}
        </span>
      </div>
    </div>
  )
}
