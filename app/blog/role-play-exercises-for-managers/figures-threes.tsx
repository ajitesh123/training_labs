'use client'

import { useEffect, useState } from 'react'
import { CountUp, Figure, Segmented, SliderField, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// the table of three: seats stay put, people move, everyone is the manager once
// ------------------------------------------------------------------------------
const SEATS = [
  { name: 'Manager', x: 300, y: 74, fill: 'var(--color-butter)' },
  { name: 'Employee', x: 486, y: 254, fill: 'var(--color-sky)' },
  { name: 'Observer', x: 114, y: 254, fill: 'var(--color-mint)' },
]
const PEOPLE = ['Ana', 'Ben', 'Chi']
const MINUTES = [
  { label: 'Read', min: 1, fill: 'bg-paper' },
  { label: 'Write', min: 1, fill: 'bg-butter' },
  { label: 'Play', min: 3, fill: 'bg-sky' },
  { label: 'Slip', min: 1, fill: 'bg-peach' },
  { label: 'Again', min: 1, fill: 'bg-mint' },
]
const ROUNDS = 3
const ROUND_MS = 2300

export function TableOfThree() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [round, setRound] = useState(0)
  const [auto, setAuto] = useState(true)
  const [managers, setManagers] = useState(12)

  useEffect(() => {
    if (!inView || !auto || round >= ROUNDS - 1) return
    const id = window.setTimeout(() => setRound((r) => r + 1), ROUND_MS)
    return () => window.clearTimeout(id)
  }, [inView, auto, round])

  const choose = (next: string) => {
    setAuto(false)
    setRound(Number(next))
  }

  return (
    <Figure
      title="21 minutes, three seats, everyone is the manager once"
      caption="Our run sheet. The comparison counts seven-minute turns: one at a time in front of the room, or in groups of three at once. Anyone left over joins a group as a second observer and takes a turn next time."
    >
      <div ref={ref}>
        <Segmented<string>
          label="Round"
          value={String(round)}
          onChange={choose}
          options={[0, 1, 2].map((r) => ({ value: String(r), label: `Round ${r + 1}` }))}
        />
        <svg viewBox="0 0 600 330" className="mt-4 block w-full border-2 border-ink bg-paper" role="img" aria-label={`Round ${round + 1}: ${PEOPLE[managerIn(round)]} is the manager`}>
          <path d="M300 74 L486 254 L114 254 Z" fill="var(--color-sheet)" stroke="var(--color-ink)" strokeWidth="4" strokeDasharray="12 9" />
          {SEATS.map((s) => (
            <g key={s.name}>
              <rect x={s.x - 78} y={s.y - 58} width="156" height="116" fill={s.fill} stroke="var(--color-ink)" strokeWidth="4" />
              <text x={s.x} y={s.y + 46} textAnchor="middle" fontSize="25" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--color-ink)">
                {s.name}
              </text>
            </g>
          ))}
          {PEOPLE.map((p, i) => {
            const seat = SEATS[(i + round) % SEATS.length]
            return (
              <g
                key={p}
                className="transition-transform duration-1000 ease-[cubic-bezier(0.5,0,0.2,1)] motion-reduce:transition-none"
                style={{ transform: `translate(${seat.x}px, ${seat.y - 15}px)` }}
              >
                <circle r="33" fill="var(--color-ink)" />
                <text y="9" textAnchor="middle" fontSize="26" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--color-sheet)">
                  {p}
                </text>
              </g>
            )
          })}
        </svg>
        <div key={round} className="mt-3 flex border-2 border-ink">
          {MINUTES.map((m, i) => (
            <div
              key={m.label}
              className={`blog-fade-up overflow-hidden border-r-2 border-ink py-2 text-center last:border-r-0 ${m.fill}`}
              style={{ flex: m.min, animationDelay: `${i * 160}ms` }}
            >
              <p className="font-mono text-[11.5px] font-semibold leading-tight text-ink sm:text-[15px]">{m.label}</p>
              <p className="font-mono text-[11px] text-ink-2 sm:text-[12px]">{m.min} min</p>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <SliderField label="Managers in the room" value={managers} min={3} max={30} step={1} onChange={setManagers} format={(n) => `${n}`} />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <Turns label="One pair at the front" value={ROUNDS} total={managers} on={inView} fill="bg-peach" />
          <Turns label="Groups of three" value={inThrees(managers)} total={managers} on={inView} fill="bg-mint" />
        </div>
      </div>
    </Figure>
  )
}

// Anyone left over joins a group as a second observer and does not get a turn.
const inThrees = (managers: number) => Math.floor(managers / 3) * 3

// Person i sits in seat (i + round) % 3, and seat 0 is the manager.
const managerIn = (round: number) => (PEOPLE.length - round) % PEOPLE.length

type TurnsProps = { label: string; value: number; total: number; on: boolean; fill: string }

function Turns({ label, value, total, on, fill }: TurnsProps) {
  return (
    <div className={`border-2 border-ink p-3 ${fill}`}>
      <p className="text-[14px] font-semibold leading-snug text-ink">{label}</p>
      <p className="mt-1 font-mono text-[24px] font-bold leading-none text-ink sm:text-[30px]">
        <CountUp value={value} start={on} durationMs={500} /> of {total}
      </p>
      <p className="mt-1 text-[13px] leading-snug text-ink">get to be the manager in 21 minutes</p>
    </div>
  )
}
