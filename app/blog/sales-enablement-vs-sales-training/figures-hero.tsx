'use client'

import { useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: two teams with the same score on calls and different scores in the room
// ------------------------------------------------------------------------------
type Team = { name: string; calls: boolean[]; room: boolean[]; stamp: string; tone: string; need: string }

const TEAMS: Team[] = [
  {
    name: 'Team North',
    calls: [false, false, true, false, false],
    room: [true, true, true, true, true],
    stamp: 'Fix the job',
    tone: 'text-stamp-red',
    need: 'They can do it. Something at work stops them.',
  },
  {
    name: 'Team South',
    calls: [false, true, false, false, false],
    room: [false, false, false, true, false],
    stamp: 'Train it',
    tone: 'text-stamp-green',
    need: 'They cannot do it yet. Teach it and practice.',
  },
]
const TILES = 5
// Five call tiles, a beat, five role play tiles, a beat, two stamps.
const ROOM_AT = TILES + 2
const STAMP_AT = ROOM_AT + TILES + 1
const LAST = STAMP_AT + 1

export function TwoTeamsHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const step = useStepper(inView, LAST, 420, 'hero')

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-4 pt-4 shadow-[7px_7px_0_var(--color-ink)] sm:px-6 sm:pb-6 sm:pt-5"
    >
      <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ One question: did the rep ask about budget? ]</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 sm:gap-5">
        {TEAMS.map((t, i) => (
          <section key={t.name} className="relative border-2 border-ink bg-paper p-3 sm:p-4">
            <h3 className="font-mono text-[19px] font-bold uppercase leading-none text-ink sm:text-[22px]">{t.name}</h3>
            <Row label="On five real calls" marks={t.calls} shown={step} />
            <Row label="In five role plays" marks={t.room} shown={step - ROOM_AT + 1} />
            <div className="mt-3 flex min-h-[112px] flex-col items-start justify-between gap-2 border-t-2 border-ink pt-3 sm:min-h-[126px]">
              <p
                className={`text-[16px] font-semibold leading-snug text-ink transition-opacity duration-500 sm:text-[17px] ${
                  step >= STAMP_AT + i ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {t.need}
              </p>
              <span
                className={`tl-stamp ml-1 bg-sheet text-[17px] sm:text-[20px] ${t.tone}`}
                style={{ ...stampStyle(step >= STAMP_AT + i, 0.15, i === 0 ? '-4deg' : '3deg'), mixBlendMode: 'normal' }}
              >
                {t.stamp}
              </span>
            </div>
          </section>
        ))}
      </div>
      <p className="mt-4 text-[11px] leading-snug text-ink-2">Two invented teams. From the call reports alone, both look like they need the same course.</p>
    </div>
  )
}

type RowProps = { label: string; marks: boolean[]; shown: number }

function Row({ label, marks, shown }: RowProps) {
  const done = shown >= marks.length
  return (
    <div className="mt-3">
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-[14.5px] font-semibold text-ink">{label}</p>
        <p className={`font-mono text-[15px] font-bold text-ink transition-opacity duration-300 ${done ? 'opacity-100' : 'opacity-0'}`}>
          {marks.filter(Boolean).length} of {marks.length}
        </p>
      </div>
      <ol className="mt-1.5 grid grid-cols-5 gap-1.5 sm:gap-2">
        {marks.map((yes, i) => (
          <li key={i}>
            <Tile yes={yes} open={shown > i} />
          </li>
        ))}
      </ol>
    </div>
  )
}

const FACE = 'absolute inset-0 flex items-center justify-center border-2 border-ink [backface-visibility:hidden]'

/** A card that flips from a blank back to a tick or a cross. */
function Tile({ yes, open }: { yes: boolean; open: boolean }) {
  return (
    <div className="[perspective:500px]">
      <div
        className="relative h-[52px] transition-transform duration-500 ease-out [transform-style:preserve-3d] motion-reduce:transition-none sm:h-[58px]"
        style={{ transform: `rotateY(${open ? 180 : 0}deg)` }}
      >
        <div className={`${FACE} bg-sky`}>
          <span className="h-3 w-3 border-2 border-ink bg-sheet" />
        </div>
        <div className={`${FACE} [transform:rotateY(180deg)] ${yes ? 'bg-mint' : 'bg-peach'}`}>
          <svg viewBox="0 0 24 24" className="h-7 w-7" role="img" aria-label={yes ? 'Yes' : 'No'}>
            <path d={yes ? 'M4 13 L10 19 L20 5' : 'M5 5 L19 19 M19 5 L5 19'} fill="none" stroke="var(--color-ink)" strokeWidth="4" />
          </svg>
        </div>
      </div>
    </div>
  )
}
