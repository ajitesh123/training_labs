'use client'

import { Figure, useInView } from '@/components/blog/figures'
import { useStepper } from './fx'

// ------------------------------------------------------------------------------
// two groups of supervisors: the gap opens, lasts a year, then closes
// ------------------------------------------------------------------------------
const CHECKS = [
  { x: 92, when: 'Nine weeks', what: 'One film a week, then role play' },
  { x: 210, when: '3 months on', what: 'Better in simulated conversations' },
  { x: 318, when: '6 months on', what: 'Better on a test of what to do' },
  { x: 426, when: '1 year on', what: 'Rated better at the job by their bosses' },
  { x: 536, when: 'After that', what: 'The waiting group is trained, and the gap is gone' },
]
const HIGH = 66
const LOW = 206
const FIRST = `M30 ${LOW} H62 C100 ${LOW} 96 ${HIGH} 150 ${HIGH} H572`
const WAITING = `M30 ${LOW + 10} H462 C506 ${LOW + 10} 496 ${HIGH + 10} 536 ${HIGH + 10} H572`
// Share of each line drawn after each step, in percent.
const FIRST_DRAWN = [0, 34, 52, 67, 83, 100]
const WAITING_DRAWN = [0, 15, 34, 51, 69, 100]

export function SupervisorTrial() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const step = useStepper(inView, CHECKS.length, 1100, 'trial')

  return (
    <Figure
      title="40 supervisors, split at random. What happened over the next year"
      caption="Drawn to show the order of events. The height of the lines is not to scale, because the summary we read gives the direction of each result and not its size."
      source="Latham and Saari, Journal of Applied Psychology, 1979, with the weekly format as described by Latham and Heslin, 2003."
    >
      <div ref={ref}>
        <svg viewBox="0 0 600 270" className="block w-full border-2 border-ink bg-paper" role="img" aria-label="The trained group rises after nine weeks and stays higher for a year. The waiting group rises to the same level once it is trained.">
          {CHECKS.map((c, i) => (
            <line
              key={c.when}
              x1={c.x}
              x2={c.x}
              y1="24"
              y2="244"
              stroke="var(--color-ink)"
              strokeWidth="2.5"
              strokeDasharray="5 8"
              className="transition-opacity duration-300"
              style={{ opacity: step > i ? 0.6 : 0.1 }}
            />
          ))}
          <Track d={WAITING} drawn={WAITING_DRAWN[step]} color="var(--color-signal)" />
          <Track d={FIRST} drawn={FIRST_DRAWN[step]} color="var(--color-stamp-green)" />
          <text x="168" y="50" fontSize="25" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--color-stamp-green)" stroke="var(--color-paper)" strokeWidth="10" paintOrder="stroke">
            Trained first
          </text>
          <text x="168" y="250" fontSize="25" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--color-signal)" stroke="var(--color-paper)" strokeWidth="10" paintOrder="stroke">
            Waiting
          </text>
          {CHECKS.map((c, i) => (
            <g key={c.when} className="transition-opacity duration-300" style={{ opacity: step > i ? 1 : 0 }}>
              <rect x={c.x - 16} y="122" width="32" height="32" fill="var(--color-butter)" stroke="var(--color-ink)" strokeWidth="3" />
              <text x={c.x} y="147" textAnchor="middle" fontSize="25" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--color-ink)">
                {i + 1}
              </text>
            </g>
          ))}
        </svg>
        <ol className="mt-3 grid gap-2 sm:grid-cols-5">
          {CHECKS.map((c, i) => (
            <li
              key={c.when}
              className={`flex gap-2.5 border-2 border-ink p-2.5 transition-colors duration-300 sm:block ${step > i ? 'bg-butter' : 'bg-sheet'}`}
            >
              <span className="font-mono text-[15px] font-bold text-ink">{i + 1}</span>
              <div>
                <p className="tl-mono text-[10.5px] font-semibold text-ink-2">{c.when}</p>
                <p className="mt-0.5 text-[14px] font-semibold leading-snug text-ink">{c.what}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Figure>
  )
}

function Track({ d, drawn, color }: { d: string; drawn: number; color: string }) {
  return (
    <path
      d={d}
      pathLength={100}
      fill="none"
      stroke={color}
      strokeWidth="9"
      strokeDasharray="100"
      className="transition-[stroke-dashoffset] duration-1000 ease-out motion-reduce:transition-none"
      style={{ strokeDashoffset: 100 - drawn }}
    />
  )
}
