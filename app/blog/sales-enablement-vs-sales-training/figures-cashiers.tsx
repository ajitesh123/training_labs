'use client'

import { useEffect, useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { useReplay } from './fx'

// ------------------------------------------------------------------------------
// ten cashiers: rank on a timed test on the left, rank on ordinary shifts on the right
// ------------------------------------------------------------------------------
type Crew = 'perfect' | 'experienced' | 'new'

// shift[i] is the everyday rank (0 is fastest) of the cashier ranked i on the test.
const CREWS: Record<Crew, { tab: string; r: string; shift: number[]; read: string }> = {
  perfect: {
    tab: 'What we assume',
    r: '1.00',
    shift: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    read: 'If being able to do it meant doing it, every line would be flat. The fastest on the test would be the fastest on Tuesday.',
  },
  experienced: {
    tab: 'Experienced cashiers',
    r: '.32',
    shift: [1, 4, 5, 3, 2, 7, 6, 9, 8, 0],
    read: 'A link, but a loose one. Follow the red line: near the bottom when the clock is running, and at the top on an ordinary shift.',
  },
  new: {
    tab: 'New hires',
    r: '.14',
    shift: [2, 4, 1, 8, 6, 5, 7, 3, 9, 0],
    read: 'Barely a link. A test score in week one tells you very little about what a new person will do when nobody is timing them.',
  },
}
const N = 10
const PLAY: Crew[] = ['perfect', 'experienced', 'new']
const PLAY_MS = 2400
const LEFT = 150
const RIGHT = 450
const yOf = (rank: number) => 62 + rank * 25

export function CashierRanks() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [crew, setCrew] = useState<Crew>('perfect')
  const [touched, setTouched] = useState(false)
  const live = useReplay(inView, 'ranks')
  const { r, shift, read } = CREWS[crew]

  // Plays through the three groups once, then waits for the reader.
  useEffect(() => {
    const next = PLAY[PLAY.indexOf(crew) + 1]
    if (!inView || touched || !next) return
    const id = window.setTimeout(() => setCrew(next), PLAY_MS)
    return () => window.clearTimeout(id)
  }, [inView, touched, crew])

  const choose = (c: Crew) => {
    setTouched(true)
    setCrew(c)
  }

  return (
    <Figure
      title="The same people, timed and then not timed"
      caption="Ten imaginary cashiers, ranked so that their two ranks are correlated at about the figure shown. The correlations are real, for scanning speed, from 1,370 cashiers at 12 supermarket chains."
      source="Sackett, Zedeck and Fogli, Journal of Applied Psychology, 1988. The split by experience is as reported in a 2008 review of performance over time."
    >
      <div ref={ref}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Segmented<Crew>
            label="Group"
            value={crew}
            onChange={choose}
            options={(Object.keys(CREWS) as Crew[]).map((k) => ({ value: k, label: CREWS[k].tab }))}
          />
          <p className="border-2 border-ink bg-butter px-3 py-1.5 font-mono text-[20px] font-bold leading-none text-ink">r = {r}</p>
        </div>
        <svg viewBox="0 0 600 322" className="mt-4 block w-full border-2 border-ink bg-paper" role="img" aria-label={`Rank on the test against rank on ordinary shifts, correlation ${r}`}>
          <text x={LEFT} y="33" textAnchor="middle" fontSize="25" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--color-ink)">
            On the test
          </text>
          <text x={RIGHT} y="33" textAnchor="middle" fontSize="25" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--color-ink)">
            On shift
          </text>
          {shift.map((rank, i) => (
            <Line key={i} from={i} to={live ? rank : i} slow={i === N - 1} drawn={live} delay={i * 45} />
          ))}
          <text x="66" y="74" textAnchor="middle" fontSize="25" fontFamily="var(--font-mono)" fill="var(--color-ink)">
            Fast
          </text>
          <text x="66" y="298" textAnchor="middle" fontSize="25" fontFamily="var(--font-mono)" fill="var(--color-ink)">
            Slow
          </text>
        </svg>
        <p key={crew} className="blog-fade-up mt-3 min-h-[66px] text-[15.5px] leading-snug text-ink">
          {read}
        </p>
      </div>
    </Figure>
  )
}

type LineProps = { from: number; to: number; slow: boolean; drawn: boolean; delay: number }

/** One cashier. The line is a unit-height path, so moving its right end is a pure transform. */
function Line({ from, to, slow, drawn, delay }: LineProps) {
  const color = slow ? 'var(--color-stamp-red)' : 'var(--color-ink)'
  const drop = yOf(to) - yOf(from)
  const motion = 'transition-transform duration-1000 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none'
  return (
    <g>
      <line
        x1="0"
        y1="0"
        x2={RIGHT - LEFT}
        y2="0"
        stroke={color}
        strokeWidth={slow ? 8 : 4}
        className={motion}
        style={{ transform: `translate(${LEFT}px, ${yOf(from)}px) skewY(${angle(drop)}deg) scaleX(${drawn ? 1 : 0})`, transitionDelay: `${delay}ms` }}
      />
      <circle cx={LEFT} cy={yOf(from)} r="10" fill={slow ? 'var(--color-peach)' : 'var(--color-sky)'} stroke="var(--color-ink)" strokeWidth="3" />
      <g className={motion} style={{ transform: `translate(${RIGHT}px, ${yOf(to)}px)`, transitionDelay: `${delay}ms` }}>
        <circle r="10" fill={slow ? 'var(--color-peach)' : 'var(--color-mint)'} stroke="var(--color-ink)" strokeWidth="3" />
      </g>
    </g>
  )
}

// Server and browser must print the same digits, so the angle is rounded.
const angle = (drop: number) => Math.round(((Math.atan(drop / (RIGHT - LEFT)) * 180) / Math.PI) * 100) / 100
