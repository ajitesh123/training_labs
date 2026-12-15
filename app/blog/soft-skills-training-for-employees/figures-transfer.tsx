'use client'

import { Figure, useInView } from '@/components/blog/figures'
import { useStepper } from './fx'

// ------------------------------------------------------------------------------
// four jars: how much of the training is left at each stage
// ------------------------------------------------------------------------------
const JARS = [
  { value: 1.2, label: 'Knows it', where: 'On the quiz' },
  { value: 1.18, label: 'Can do it', where: 'In the classroom' },
  { value: 0.27, label: 'Does it', where: 'Back at work' },
  { value: 0.13, label: 'Team improves', where: 'In the results' },
]
const FULL = 1.3
const BODY = { top: 46, height: 178 }

export function TransferJars() {
  const { ref, inView } = useInView<HTMLDivElement>(0.35)
  const step = useStepper(inView, JARS.length, 700, 'jars')

  return (
    <Figure
      title="Most of it stays in the room"
      caption="Average effects in standard deviations across 117 studies of training that shows a behavior, has people rehearse it and gives feedback. As a rough guide, 0.2 is small and 0.8 is large."
      source={
        <>
          Taylor, Russ-Eft and Chan, Journal of Applied Psychology, 2005, with the figures as tabulated by the CIPD in 2023.
        </>
      }
    >
      <div ref={ref} className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {JARS.map((j, i) => {
          const on = step > i
          const h = (j.value / FULL) * BODY.height
          return (
            <div key={j.label} className="border-2 border-ink bg-paper p-2.5 text-center">
              <p className="tl-mono text-[10px] font-semibold text-ink-2">{j.where}</p>
              <svg viewBox="0 0 160 250" className="mx-auto mt-1 block w-full max-w-[150px]" role="img" aria-label={`${j.label}: ${j.value}`}>
                <defs>
                  <clipPath id={`jar-${i}`}>
                    <path d="M28 46 H132 V224 H28 Z" />
                  </clipPath>
                </defs>
                <rect x="28" y="46" width="104" height="178" fill="var(--color-sheet)" />
                <g clipPath={`url(#jar-${i})`}>
                  <rect
                    x="28"
                    y={BODY.top + BODY.height - h}
                    width="104"
                    height={h + 4}
                    fill={i < 2 ? 'var(--color-sky)' : 'var(--color-butter)'}
                    stroke="var(--color-ink)"
                    strokeWidth="4"
                    className="transition-transform duration-700 ease-out motion-reduce:transition-none"
                    style={{ transform: `translateY(${on ? 0 : h + 8}px)` }}
                  />
                </g>
                <path d="M28 46 V224 H132 V46" fill="none" stroke="var(--color-ink)" strokeWidth="6" />
                <rect x="20" y="24" width="120" height="22" fill="var(--color-ink)" />
                <text
                  x="80"
                  y={i < 2 ? 142 : 116}
                  textAnchor="middle"
                  fontSize="36"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--color-ink)"
                  className="transition-opacity duration-300"
                  style={{ opacity: on ? 1 : 0 }}
                >
                  {j.value.toFixed(2)}
                </text>
              </svg>
              <p className="mt-1 text-[14.5px] font-semibold leading-tight text-ink">{j.label}</p>
            </div>
          )
        })}
      </div>
    </Figure>
  )
}
