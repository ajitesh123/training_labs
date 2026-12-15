'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { useReplay } from './fx'

// ------------------------------------------------------------------------------
// six MRI sites, half of them trained: before and after
// ------------------------------------------------------------------------------
type Measure = 'used' | 'rank'
type Pair = [number, number]

const DATA: Record<Measure, { tab: string; trained: Pair; untrained: Pair; min: number; max: number; unit: string; read: string }> = {
  used: {
    tab: 'Scanner slots filled',
    trained: [83, 85],
    untrained: [77, 65],
    min: 58,
    max: 92,
    unit: '%',
    read: 'New scanners opened in the area that year. The untrained sites lost patients, and the trained sites did not.',
  },
  rank: {
    tab: 'Patient satisfaction rank',
    trained: [56, 70],
    untrained: [66, 44],
    min: 34,
    max: 80,
    unit: '',
    read: 'National percentile among 1,028 centers. The sites that started lower finished higher.',
  },
}
const X = [96, 504] as const
const TOP = 34
const H = 222

export function MriTrial() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [measure, setMeasure] = useState<Measure>('used')
  const live = useReplay(inView, measure)
  const d = DATA[measure]
  const y = (v: number) => TOP + ((d.max - v) / (d.max - d.min)) * H

  return (
    <Figure
      title="Six MRI sites. Staff at three of them got two days of training"
      caption="18 technologists and managers, two eight-hour days with role play, plus two days of on-site coaching after each. More than 27,000 exams. One hospital system, and the company behind the method ran the training."
      source="Ajam, Nguyen, Kelly, Ladapo and Lang, Journal of the American College of Radiology, 2017."
    >
      <div ref={ref}>
        <Segmented<Measure>
          label="Measure"
          value={measure}
          onChange={setMeasure}
          options={(Object.keys(DATA) as Measure[]).map((k) => ({ value: k, label: DATA[k].tab }))}
        />
        <div className="mt-5 border-2 border-ink bg-paper">
          <svg viewBox="0 0 600 300" className="block w-full" role="img" aria-label={`${d.tab}. Trained sites went from ${d.trained[0]} to ${d.trained[1]}. Untrained sites went from ${d.untrained[0]} to ${d.untrained[1]}.`}>
            {X.map((x, i) => (
              <g key={x}>
                <path d={`M${x} ${TOP - 14} V${TOP + H + 10}`} stroke="var(--color-ink)" strokeWidth="2" strokeDasharray="4 6" />
                <text x={i === 0 ? x : 592} y={TOP + H + 36} textAnchor={i === 0 ? 'middle' : 'end'} fontSize="25" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--color-ink)">
                  {i === 0 ? 'Before' : 'Nine months on'}
                </text>
              </g>
            ))}
            <Slope pair={d.untrained} y={y} live={live} color="var(--color-peach)" />
            <Slope pair={d.trained} y={y} live={live} color="var(--color-mint)" />
          </svg>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <Result name="Trained" fill="bg-mint" pair={d.trained} unit={d.unit} start={inView} />
          <Result name="Untrained" fill="bg-peach" pair={d.untrained} unit={d.unit} start={inView} />
        </div>
        <p className="mt-3 text-[14px] leading-snug text-ink-2">{d.read}</p>
      </div>
    </Figure>
  )
}

type SlopeProps = { pair: Pair; y: (v: number) => number; live: boolean; color: string }

function Slope({ pair, y, live, color }: SlopeProps) {
  const d = `M${X[0]} ${y(pair[0])} L${X[1]} ${y(pair[1])}`
  const dash = { strokeDasharray: 1, strokeDashoffset: live ? 0 : 1 }
  const ease = live ? 'transition-[stroke-dashoffset] duration-1000 ease-out motion-reduce:transition-none' : ''
  return (
    <g>
      <path d={d} pathLength={1} stroke="var(--color-ink)" strokeWidth="18" className={ease} style={dash} />
      <path d={d} pathLength={1} stroke={color} strokeWidth="11" className={ease} style={dash} />
      {pair.map((v, i) => (
        <g
          key={i}
          className={live ? `transition-opacity duration-300 ${i === 1 ? 'delay-700' : ''}` : ''}
          style={{ opacity: live || i === 0 ? 1 : 0 }}
        >
          <circle cx={X[i]} cy={y(v)} r="13" fill={color} stroke="var(--color-ink)" strokeWidth="4" />
          <text
            x={X[i] + (i === 0 ? -24 : 24)}
            y={y(v) + 9}
            textAnchor={i === 0 ? 'end' : 'start'}
            fontSize="31"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--color-ink)"
          >
            {v}
          </text>
        </g>
      ))}
    </g>
  )
}

type ResultProps = { name: string; fill: string; pair: Pair; unit: string; start: boolean }

function Result({ name, fill, pair, unit, start }: ResultProps) {
  const change = pair[1] - pair[0]
  return (
    <div className={`border-2 border-ink p-3 ${fill}`}>
      <p className="tl-mono text-[10.5px] font-semibold text-ink">{name} sites</p>
      <p className="mt-1 font-mono text-[26px] font-bold leading-none text-ink">
        {change > 0 ? 'Up ' : 'Down '}
        <CountUp value={Math.abs(change)} start={start} durationMs={900} />
      </p>
      <p className="mt-1 text-[12.5px] text-ink">
        {pair[0]}
        {unit} to {pair[1]}
        {unit}
      </p>
    </div>
  )
}
