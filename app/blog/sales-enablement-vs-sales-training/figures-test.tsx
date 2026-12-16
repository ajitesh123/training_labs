'use client'

import { useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// the two-count test: calls across, role plays up, and a marker on the map
// ------------------------------------------------------------------------------
type Zone = 'fine' | 'job' | 'train' | 'unsure'

const ZONES: Record<Zone, { label: string; fill: string; title: string; body: string }> = {
  fine: {
    label: 'Leave it',
    fill: 'bg-mint',
    title: 'Leave it alone',
    body: 'It already happens on calls. Spend the money on the next behavior down your list.',
  },
  job: {
    label: 'Enable',
    fill: 'bg-butter',
    title: 'Enablement: they can, and they don’t',
    body: 'Another course will feel good and change nothing. Ask the three questions further down this page.',
  },
  train: {
    label: 'Train',
    fill: 'bg-sky',
    title: 'Training: they can’t do it yet',
    body: 'Show it, practice it, score it. Then count calls again in four weeks, because learning it is only half the job.',
  },
  unsure: {
    label: 'Retest',
    fill: 'bg-sheet',
    title: 'Too close to call',
    body: 'Run five more role plays with different reps. If the same people pass and fail each time, train only the ones who fail.',
  },
}
const MAX = 5

/** Our rule of thumb: four or five out of five counts as “yes”, two or fewer as “no”. */
function zoneOf(calls: number, room: number): Zone {
  if (calls >= 4) return 'fine'
  if (room >= 4) return 'job'
  if (room <= 2) return 'train'
  return 'unsure'
}

export function TwoCountTest() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [calls, setCalls] = useState(1)
  const [room, setRoom] = useState(5)
  const zone = ZONES[zoneOf(calls, room)]
  const at = inView ? { x: calls, y: room } : { x: 0, y: 0 }

  return (
    <Figure
      title="Enter your two counts. The marker shows which budget to use"
      caption="Our rule of thumb, for one behavior and one team at a time. Five is enough to choose a direction. It is not enough to judge a person."
    >
      <div ref={ref} className="grid gap-5 sm:grid-cols-[1fr_1.05fr]">
        <div className="space-y-4">
          <Counter label="Real calls that had it" value={calls} onChange={setCalls} />
          <Counter label="Role plays that had it" value={room} onChange={setRoom} />
          <div className="min-h-[150px] border-2 border-ink bg-paper p-3.5">
            <p key={zone.title} className={`blog-fade-up inline-block border-2 border-ink px-2 py-1 font-mono text-[16px] font-bold leading-tight text-ink ${zone.fill}`}>
              {zone.title}
            </p>
            <p className="mt-2 text-[15px] leading-snug text-ink">{zone.body}</p>
          </div>
        </div>
        <Map at={at} />
      </div>
    </Figure>
  )
}

type CounterProps = { label: string; value: number; onChange: (n: number) => void }

function Counter({ label, value, onChange }: CounterProps) {
  return (
    <div role="group" aria-label={label}>
      <p className="mb-1.5 flex items-baseline justify-between text-[15px] font-semibold text-ink">
        {label}
        <span className="font-mono text-[16px] font-bold">{value} of 5</span>
      </p>
      <div className="grid grid-cols-6 border-2 border-ink">
        {Array.from({ length: MAX + 1 }, (_, n) => (
          <button
            key={n}
            type="button"
            aria-pressed={value === n}
            onClick={() => onChange(n)}
            className={`cursor-pointer border-r-2 border-ink py-2 font-mono text-[16px] font-bold transition-colors last:border-r-0 ${
              value === n ? 'bg-ink text-sheet' : 'bg-sheet text-ink hover:bg-butter'
            }`}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  )
}

/** A six by six map. Rows run from five role plays at the top down to none. */
function Map({ at }: { at: { x: number; y: number } }) {
  const cells = Array.from({ length: (MAX + 1) ** 2 }, (_, i) => ({ calls: i % (MAX + 1), room: MAX - Math.floor(i / (MAX + 1)) }))
  return (
    <div>
      <p className="mb-1.5 text-[13.5px] font-semibold text-ink">↑ Passed in role play</p>
      <div className="relative border-2 border-ink">
        <div className="grid grid-cols-6">
          {cells.map((c) => (
            <div key={`${c.calls}-${c.room}`} className={`aspect-square border border-ink/20 ${ZONES[zoneOf(c.calls, c.room)].fill}`} />
          ))}
        </div>
        <ZoneName zone="job" className="left-[7%] top-[20.5%]" />
        <ZoneName zone="fine" className="right-[4%] top-[45%]" />
        <ZoneName zone="train" className="left-[7%] top-[72%]" />
        <ZoneName zone="unsure" className="left-[7%] top-[38.5%]" />
        <div
          className="absolute h-1/6 w-1/6 p-[3px] transition-[left,bottom] duration-700 ease-[cubic-bezier(0.3,1.3,0.5,1)] motion-reduce:transition-none"
          style={{ left: `${(at.x / (MAX + 1)) * 100}%`, bottom: `${(at.y / (MAX + 1)) * 100}%` }}
        >
          <div className="flex h-full w-full items-center justify-center border-2 border-sheet bg-ink">
            <span className="h-2.5 w-2.5 bg-sheet" />
          </div>
        </div>
      </div>
      <p className="mt-1.5 text-right text-[13.5px] font-semibold text-ink">Happened on calls →</p>
    </div>
  )
}

function ZoneName({ zone, className }: { zone: Zone; className: string }) {
  return (
    <span className={`absolute bg-sheet/85 px-1.5 py-0.5 font-mono text-[15px] font-bold uppercase leading-tight text-ink sm:text-[16px] ${className}`}>
      {ZONES[zone].label}
    </span>
  )
}
