'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// what people say about a skill against how they do: one cloud per correlation
// ------------------------------------------------------------------------------
type Area = 'sport' | 'people' | 'managing'

const AREAS: Record<Area, { tab: string; r: number; read: string }> = {
  sport: {
    tab: 'Sport',
    r: 0.47,
    read: 'People get a score, a time or a missed shot every few minutes, so their view of themselves is roughly right.',
  },
  people: {
    tab: 'Dealing with people',
    r: 0.17,
    read: 'Almost nobody tells you that you interrupted them. The cloud has nearly lost its slope.',
  },
  managing: {
    tab: 'Managing',
    r: 0.04,
    read: 'What managers say about their own managing tells you next to nothing about it.',
  },
}
const N = 60
const PLOT = { x: 62, y: 20, w: 508, h: 270 }
const POINTS = buildPoints()

export function SelfRatingCloud() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [area, setArea] = useState<Area>('sport')
  const { r, read } = AREAS[area]
  const shown = inView ? r : 1

  return (
    <Figure
      title="If self-ratings worked, the dots would form a line"
      caption="The dots are generated to show each correlation. They are not real people. An r of 1 would be a straight line, and 0 would be no link at all."
      source="Correlations from Mabe and West’s 1982 review, as reported in Dunning, Heath and Suls, Flawed Self-Assessment, 2004."
    >
      <div ref={ref}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Segmented<Area>
            label="Skill"
            value={area}
            onChange={setArea}
            options={(Object.keys(AREAS) as Area[]).map((k) => ({ value: k, label: AREAS[k].tab }))}
          />
          <p className="border-2 border-ink bg-butter px-3 py-1.5 font-mono text-[20px] font-bold leading-none text-ink">
            r = <CountUp value={r} start={inView} durationMs={900} format={(n) => n.toFixed(2)} />
          </p>
        </div>
        <div className="mt-4 border-2 border-ink bg-paper">
          <svg viewBox="0 0 600 340" className="block w-full" role="img" aria-label={`Scatter of self-rating against performance with a correlation of ${r}`}>
            <path d={`M${PLOT.x} ${PLOT.y} V${PLOT.y + PLOT.h} H${PLOT.x + PLOT.w}`} fill="none" stroke="var(--color-ink)" strokeWidth="4" />
            <line
              x1={px(-2)}
              x2={px(2)}
              y1={0}
              y2={0}
              stroke="var(--color-signal)"
              strokeWidth="6"
              strokeDasharray="12 8"
              className="transition-transform duration-1000 ease-out motion-reduce:transition-none"
              style={{
                transformOrigin: `${px(0)}px 0px`,
                transform: `translateY(${py(0)}px) rotate(${slopeDeg(shown)}deg)`,
              }}
            />
            {POINTS.map((p, i) => (
              <circle
                key={i}
                r="7.5"
                fill="var(--color-butter)"
                stroke="var(--color-ink)"
                strokeWidth="3"
                className="transition-transform duration-1000 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none"
                style={{
                  transform: `translate(${px(p.x)}px, ${py(shown * p.x + Math.sqrt(1 - shown * shown) * p.e)}px)`,
                  transitionDelay: `${(i % 12) * 18}ms`,
                }}
              />
            ))}
            <text x={PLOT.x + PLOT.w / 2} y="328" textAnchor="middle" fontSize="25" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--color-ink)">
              How good they say they are
            </text>
            <text x="-155" y="36" textAnchor="middle" transform="rotate(-90)" fontSize="25" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--color-ink)">
              How good they are
            </text>
          </svg>
        </div>
        <p key={area} className="blog-fade-up mt-3 text-[14.5px] leading-snug text-ink">
          {read}
        </p>
      </div>
    </Figure>
  )
}

// plot helpers -----------------------------------------------------------------
const SPAN = 2.7
const px = (v: number) => round(PLOT.x + ((v + SPAN) / (2 * SPAN)) * PLOT.w)
const py = (v: number) => round(PLOT.y + ((SPAN - v) / (2 * SPAN)) * PLOT.h)
const slopeDeg = (r: number) => round((-Math.atan((r * PLOT.h) / PLOT.w) * 180) / Math.PI)

// Server and browser must print the same digits, so every coordinate is rounded.
function round(n: number) {
  return Math.round(n * 100) / 100
}

type Point = { x: number; e: number }

/** Two repeatable, standardized and uncorrelated columns, so any r can be drawn exactly. */
function buildPoints(): Point[] {
  const rand = (seed: number) => {
    const s = Math.sin(seed * 127.1) * 43758.5453
    return s - Math.floor(s)
  }
  // Sum of three uniforms: bell-shaped enough, and it cannot stray off the plot.
  const bell = (seed: number) => rand(seed) + rand(seed + 301) + rand(seed + 733) - 1.5
  const xs = standardize(Array.from({ length: N }, (_, i) => bell(i + 1)))
  const raw = standardize(Array.from({ length: N }, (_, i) => bell(i + 1501)))
  const overlap = xs.reduce((sum, x, i) => sum + x * raw[i], 0) / N
  const es = standardize(raw.map((e, i) => e - overlap * xs[i]))
  return xs.map((x, i) => ({ x: round(x), e: round(es[i]) }))
}

function standardize(values: number[]) {
  const mean = values.reduce((a, b) => a + b, 0) / values.length
  const sd = Math.sqrt(values.reduce((a, b) => a + (b - mean) ** 2, 0) / values.length)
  return values.map((v) => (v - mean) / sd)
}
