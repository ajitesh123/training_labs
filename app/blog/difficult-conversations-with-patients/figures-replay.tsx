'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// an angry patient, two ways: the conversation plays turn by turn
// ------------------------------------------------------------------------------
type Turn = { who: 'patient' | 'clinician'; text: string; heat: number; tag?: string; good?: boolean }
type Path = 'defend' | 'acknowledge'

// Example dialogue written for this post. Heat is an illustration, not a measure.
const PATHS: Record<Path, Turn[]> = {
  defend: [
    { who: 'patient', text: 'Two hours! Does anyone here care that I have a job?', heat: 60 },
    { who: 'clinician', text: 'We’re running behind. Everyone has to wait today.', heat: 75, tag: 'Defends', good: false },
    { who: 'patient', text: 'So my time doesn’t matter. Great.', heat: 82 },
    { who: 'clinician', text: 'Let’s just focus on your knee, okay?', heat: 88, tag: 'Skips the feeling', good: false },
    { who: 'patient', text: 'No. I want to speak to a manager.', heat: 96 },
  ],
  acknowledge: [
    { who: 'patient', text: 'Two hours! Does anyone here care that I have a job?', heat: 60 },
    { who: 'clinician', text: 'You’ve waited two hours and nobody told you why. That’s frustrating, and I’m sorry.', heat: 42, tag: 'Names it', good: true },
    { who: 'patient', text: 'I had to leave work early for this.', heat: 34 },
    { who: 'clinician', text: 'Then let’s make the time count. What do you most need from today?', heat: 24, tag: 'Asks', good: true },
    { who: 'patient', text: 'Honestly, I need to know if I can keep running.', heat: 15 },
    { who: 'clinician', text: 'Let’s answer that. And next time, would a text when we run late help?', heat: 10, tag: 'Plans', good: true },
  ],
}

const TICK_MS = 1300

export function AngryPatientReplay() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [path, setPath] = useState<Path>('acknowledge')
  const [run, setRun] = useState(0)
  const turns = PATHS[path]
  const step = useStepper(inView, turns.length, TICK_MS, `${path}-${run}`)
  const shown = turns.slice(0, step)
  const heat = shown.length ? shown[shown.length - 1].heat : 0
  const prev = shown.length > 1 ? shown[shown.length - 2].heat : heat
  const hot = heat >= 70
  const trend = step === 0 ? '...' : heat > prev ? 'Rising' : heat < prev ? 'Cooling' : 'Tense'

  return (
    <Figure
      title="One angry patient, two replies: watch the temperature"
      caption="Example dialogue written for this post. The temperature line is an illustration of how the exchange tends to go, not a measured score. The moves on the right follow American Family Physician’s Table 5: listen, name the emotion, explore options, agree a plan."
      source="Bailey, Martin and Bangs, American Family Physician (November 2023)."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Path>
            label="Clinician reply style"
            value={path}
            onChange={setPath}
            options={[
              { value: 'defend', label: 'Defend first' },
              { value: 'acknowledge', label: 'Acknowledge first' },
            ]}
          />
          <button type="button" className="tl-btn tl-btn-sm" onClick={() => setRun((r) => r + 1)}>
            Replay ↺
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-[1fr_88px]">
          <ol className="min-h-[300px] space-y-2.5 border-2 border-ink bg-paper p-3 sm:p-4">
            <li className="tl-mono text-[10px] text-ink-2">Clinic, 4:40 PM. Appointment booked for 2:30.</li>
            {shown.map((t, i) => (
              <li
                key={`${path}-${run}-${i}`}
                className={`blog-fade-up flex flex-col gap-1 ${t.who === 'clinician' ? 'items-end text-right' : 'items-start'}`}
              >
                <span className="tl-mono text-[9.5px] text-ink-2">{t.who === 'patient' ? 'Patient' : 'Clinician'}</span>
                <p
                  className={`max-w-[92%] border-2 border-ink px-3 py-2 text-left text-[14px] leading-snug text-ink ${
                    t.who === 'patient' ? 'bg-sheet' : t.good ? 'bg-mint' : 'bg-peach'
                  }`}
                >
                  {t.text}
                </p>
                {t.tag && (
                  <span
                    className={`tl-stamp px-1.5 py-0.5 text-[9px] ${t.good ? 'text-stamp-green' : 'text-stamp-red'}`}
                    style={stampStyle(true, 0.35, t.good ? '-4deg' : '4deg')}
                  >
                    {t.tag}
                  </span>
                )}
              </li>
            ))}
          </ol>

          <div className="flex items-center gap-3 sm:flex-col sm:items-stretch">
            <p className="tl-mono text-[10px] font-semibold text-ink sm:text-center">Temp</p>
            <div className="relative h-6 flex-1 border-2 border-ink bg-sheet sm:h-auto sm:min-h-[240px]">
              <span className="sr-only">Temperature {heat} out of 100</span>
              <div
                aria-hidden
                className={`absolute bottom-0 left-0 h-full border-r-2 border-ink transition-all duration-700 ease-out motion-reduce:transition-none sm:hidden ${
                  hot ? 'bg-peach' : 'bg-sky'
                }`}
                style={{ width: `${heat}%` }}
              />
              <div
                aria-hidden
                className={`absolute bottom-0 left-0 hidden w-full border-t-2 border-ink transition-all duration-700 ease-out motion-reduce:transition-none sm:block ${hot ? 'bg-peach' : 'bg-sky'}`}
                style={{ height: `${heat}%` }}
              />
            </div>
            <p
              className={`tl-mono text-[10px] font-bold sm:text-center ${
                trend === 'Rising' ? 'text-stamp-red' : trend === 'Cooling' ? 'text-stamp-green' : 'text-ink-2'
              }`}
            >
              {trend}
            </p>
          </div>
        </div>
      </div>
    </Figure>
  )
}
