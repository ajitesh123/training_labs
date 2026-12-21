'use client'

import { useEffect, useState } from 'react'
import { Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: one parent question travels through a school building, twice
// ------------------------------------------------------------------------------
type Run = 'untrained' | 'trained'
type RoomId = 'office' | 'teacher' | 'counselor' | 'principal'

const ROOMS: { id: RoomId; name: string; x: string; top: boolean }[] = [
  { id: 'office', name: 'Front office', x: '25%', top: true },
  { id: 'teacher', name: 'Room 12', x: '75%', top: true },
  { id: 'counselor', name: 'Counselor', x: '25%', top: false },
  { id: 'principal', name: 'Asst. principal', x: '75%', top: false },
]

// The slip leaves a room through its door, walks the hallway, then enters the next room.
type Stop = { room: RoomId; hall?: boolean }

const RUNS: Record<Run, { path: Stop[]; says: Partial<Record<RoomId, string>>; told: number; stamp: string }> = {
  untrained: {
    path: [
      { room: 'office' },
      { room: 'office', hall: true },
      { room: 'teacher', hall: true },
      { room: 'teacher' },
      { room: 'teacher', hall: true },
      { room: 'counselor', hall: true },
      { room: 'counselor' },
      { room: 'counselor', hall: true },
      { room: 'principal', hall: true },
      { room: 'principal' },
    ],
    says: {
      office: '“Not sure. Try his teacher.”',
      teacher: '“That’s an office question.”',
      counselor: '“You want the assistant principal.”',
      principal: '“Can you start from the beginning?”',
    },
    told: 4,
    stamp: 'Told four times',
  },
  trained: {
    path: [{ room: 'office' }, { room: 'office', hall: true }, { room: 'teacher', hall: true }, { room: 'teacher' }],
    says: {
      office: '“I’ve written it down. Ms. Ortiz will call you by 4 today.”',
      teacher: 'Reads the slip, then calls: “You asked if Eli can retake the quiz.”',
    },
    told: 1,
    stamp: 'Told once',
  },
}

const slipTop = (s: Stop) => {
  if (s.hall) return '9.55rem'
  return ROOMS.find((r) => r.id === s.room)?.top ? '6.6rem' : '12.6rem'
}

export function SchoolMapHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [run, setRun] = useState<Run>('untrained')
  const [touched, setTouched] = useState(false)
  const r = RUNS[run]
  const step = useStepper(inView, r.path.length, 560, run)
  const done = step >= r.path.length
  const at = r.path[Math.max(step - 1, 0)]
  const arrived = (id: RoomId) => {
    const i = r.path.findIndex((s) => s.room === id && !s.hall)
    return i >= 0 && step > i
  }
  const told = run === 'trained' ? (step > 0 ? 1 : 0) : ROOMS.filter((x) => arrived(x.id)).length

  // Plays the second trip once on its own, so a reader who only scrolls sees both.
  useEffect(() => {
    if (!done || touched || run === 'trained') return
    const id = window.setTimeout(() => setRun('trained'), 2600)
    return () => window.clearTimeout(id)
  }, [done, touched, run])

  const choose = (v: Run) => {
    setTouched(true)
    setRun(v)
  }

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ One parent, one question: “Can Eli retake the quiz?” ]</p>
      <div className="mt-3">
        <Segmented<Run>
          label="School"
          value={run}
          onChange={choose}
          options={[
            { value: 'untrained', label: 'Nobody practiced' },
            { value: 'trained', label: 'Everyone practiced' },
          ]}
        />
      </div>

      <div className="relative mt-4 h-[20.75rem] border-2 border-ink bg-paper">
        {ROOMS.map((room) => {
          const on = arrived(room.id)
          const line = r.says[room.id]
          return (
            <div
              key={room.id}
              className={`absolute flex h-[9rem] w-1/2 flex-col p-2.5 transition-colors duration-300 sm:p-3.5 ${
                room.top ? 'top-0 border-b-2' : 'bottom-0 justify-end border-t-2'
              } ${room.x === '25%' ? 'left-0 border-r' : 'right-0 border-l'} border-ink ${
                on ? (run === 'trained' ? 'bg-mint' : 'bg-peach') : 'bg-sheet'
              }`}
            >
              <p className="tl-mono text-[10px] font-semibold text-ink-2 sm:text-[11px]">{room.name}</p>
              <p
                className={`mt-1 min-h-[3.4rem] text-[12.5px] font-medium leading-snug text-ink transition-opacity duration-300 sm:text-[14px] ${
                  on && line ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {line}
              </p>
              {/* door: a gap in the wall that faces the hallway */}
              <span
                aria-hidden
                className={`absolute left-1/2 h-[4px] w-14 -translate-x-1/2 bg-paper ${room.top ? '-bottom-[3px]' : '-top-[3px]'}`}
              />
            </div>
          )
        })}
        <p className="tl-mono pointer-events-none absolute inset-x-0 top-[9.85rem] text-center text-[9.5px] font-semibold text-ink-2">
          Hallway
        </p>
        <span
          className={`tl-mono absolute z-10 -translate-x-1/2 whitespace-nowrap border-2 border-ink bg-butter px-2 py-0.5 text-[10px] font-bold text-ink shadow-[2px_2px_0_var(--color-ink)] transition-[left,top,opacity] duration-500 ease-in-out motion-reduce:transition-none ${
            step > 0 ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ left: ROOMS.find((x) => x.id === at.room)?.x, top: slipTop(at) }}
        >
          {run === 'trained' ? 'Slip + notes' : 'Question'}
        </span>
      </div>

      <div className="mt-4 flex min-h-[3.2rem] flex-wrap items-center gap-x-6 gap-y-3">
        <p className="flex items-center gap-3 text-[13px] text-ink">
          Times the parent tells the story
          <Tally count={told} />
        </p>
        <span className={`tl-stamp ${run === 'trained' ? 'text-stamp-green' : 'text-stamp-red'}`} style={stampStyle(done, 0.2, '-4deg')}>
          {r.stamp}
        </span>
      </div>
      <p className="mt-3 text-[11px] leading-snug text-ink-2">
        Example school and names. Nobody in the first trip is rude. Each person just never practiced what to do with a question that is not theirs.
      </p>
    </div>
  )
}

/** Pencil tally marks, drawn one stroke at a time. */
function Tally({ count }: { count: number }) {
  return (
    <span className="flex h-7 items-end gap-2" role="img" aria-label={`${count}`}>
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className="w-[3px] origin-top bg-ink transition-[height] duration-300 ease-out motion-reduce:transition-none"
          style={{ height: count > i ? '100%' : '0%', transform: 'rotate(5deg)' }}
        />
      ))}
    </span>
  )
}
