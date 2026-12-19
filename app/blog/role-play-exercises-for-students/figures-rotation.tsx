'use client'

import { useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { ROUND } from './content'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// the trio rotation: three students, three seats, three rounds
// ------------------------------------------------------------------------------
const SEATS = [
  { label: 'Speaker', fill: 'bg-butter', note: 'Plays card A' },
  { label: 'Partner', fill: 'bg-sky', note: 'Plays card B' },
  { label: 'Observer', fill: 'bg-mint', note: 'Ticks the pass mark' },
] as const

const STUDENTS = ['Ana', 'Ben', 'Chi'] as const
const ROUNDS = 3
const LAST = ROUNDS * 2

/** Seat index for each student in round r (0-based): everyone moves one seat left each round. */
const seatOf = (student: number, r: number) => (student - r + ROUNDS) % ROUNDS

export function TrioRotation() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [run, setRun] = useState(0)
  const step = useStepper(inView, LAST + 1, 1000, `trio-${run}`)
  const round = Math.min(Math.floor(Math.max(step - 1, 0) / 2), ROUNDS - 1)
  const debrief = step > 0 && step <= LAST && step % 2 === 0
  const roundMin = ROUND.play + ROUND.debrief

  return (
    <Figure
      title="Three students, three seats, three rounds: everyone plays every part"
      caption={`Each round is ${ROUND.play} minutes of play and ${ROUND.debrief} of debrief, so the full rotation takes ${roundMin * ROUNDS} minutes. Names are invented. In a class of 30, ten trios run at once.`}
    >
      <div ref={ref}>
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="tl-mono text-[11px] font-semibold text-ink">
            {step === 0 ? 'Ready' : step > LAST ? 'Rotation done' : `Round ${round + 1} · ${debrief ? 'debrief' : 'play'}`}
          </p>
          <button type="button" className="tl-btn tl-btn-sm" onClick={() => setRun((n) => n + 1)}>
            Replay
          </button>
        </div>
        <div className="relative h-[132px] border-2 border-ink bg-paper">
          {SEATS.map((s, i) => (
            <div key={s.label} className="absolute inset-y-0 w-1/3 border-ink" style={{ left: `${(i * 100) / 3}%`, borderLeftWidth: i ? 2 : 0 }}>
              <p className={`tl-mono border-b-2 border-ink py-1 text-center text-[10.5px] font-semibold text-ink ${s.fill}`}>{s.label}</p>
              <p className="mt-1 px-1 text-center text-[11px] leading-tight text-ink-2">{s.note}</p>
            </div>
          ))}
          {STUDENTS.map((name, i) => {
            const seat = seatOf(i, round)
            return (
              <span
                key={name}
                className={`absolute bottom-3 flex h-10 w-14 items-center justify-center border-2 border-ink font-mono text-[12px] font-bold text-ink transition-[left] duration-700 ease-[cubic-bezier(0.3,1.25,0.5,1)] motion-reduce:transition-none ${
                  SEATS[seat].fill
                } ${step > 0 ? 'opacity-100' : 'opacity-0'} ${debrief ? 'shadow-[3px_3px_0_var(--color-ink)]' : ''}`}
                style={{ left: `calc(${(seat * 100) / 3}% + (33.33% - 56px) / 2)` }}
              >
                {name}
              </span>
            )
          })}
        </div>
        <div className="mt-3 flex h-5 border-2 border-ink bg-sheet">
          {Array.from({ length: LAST }, (_, i) => {
            const isPlay = i % 2 === 0
            return (
              <div
                key={i}
                className={`h-full border-r-2 border-ink last:border-r-0 ${step > i ? (isPlay ? 'bg-butter' : 'bg-mint') : 'bg-sheet'} transition-colors duration-300`}
                style={{ width: `${((isPlay ? ROUND.play : ROUND.debrief) / (roundMin * ROUNDS)) * 100}%` }}
              />
            )
          })}
        </div>
        <div className="tl-mono mt-1 flex justify-between text-[10px] text-ink-2">
          <span>0 min</span>
          <span>{roundMin * ROUNDS} min</span>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          {STUDENTS.map((name) => (
            <p key={name} className="border-2 border-ink bg-sheet px-2 py-1 text-[12px] text-ink">
              <span className="font-mono font-bold">{name}</span> spoke · partnered · observed
            </p>
          ))}
          <span className="tl-stamp text-stamp-green" style={stampStyle(step > LAST, 0, '-3deg')}>
            Three turns each
          </span>
        </div>
      </div>
    </Figure>
  )
}
