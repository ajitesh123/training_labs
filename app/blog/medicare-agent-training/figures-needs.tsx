'use client'

import { useEffect, useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// deal-breaker finder: three callers, eight topics, one fact that sinks the plan
// ------------------------------------------------------------------------------
type Caller = 'ruth' | 'walt' | 'elena'
type Mode = 'three' | 'full'

const TOPICS = [
  'Doctors and specialists',
  'Prescriptions',
  'Premium and copays',
  'Pharmacy',
  'Hospital',
  'Dental, vision, hearing',
  'Care away from home',
  'Current coverage',
] as const

const CALLERS: Record<Caller, { name: string; says: string; at: number; fact: string }> = {
  ruth: {
    name: 'Ruth, 71',
    says: '“I just want to keep my heart doctor and pay nothing a month.”',
    at: 6,
    fact: 'Spends January to April in Arizona',
  },
  walt: {
    name: 'Walt, 66',
    says: '“The dental on TV sounds great. Sign me up.”',
    at: 7,
    fact: 'Has retiree coverage he could lose',
  },
  elena: {
    name: 'Elena, 78',
    says: '“My daughter says I pay too much for my pills.”',
    at: 3,
    fact: 'Her corner pharmacy is out of network',
  },
}

export function DealBreaker() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [caller, setCaller] = useState<Caller>('ruth')
  const [mode, setMode] = useState<Mode>('three')
  const [touched, setTouched] = useState(false)
  const c = CALLERS[caller]
  const asked = mode === 'three' ? 3 : TOPICS.length
  const step = useStepper(inView, asked + 1, 430, `${caller}-${mode}`)
  const done = step > asked

  // Runs the full list once after the short version finishes, unless the reader has taken over.
  useEffect(() => {
    if (!done || touched || mode === 'full') return
    const id = window.setTimeout(() => setMode('full'), 2600)
    return () => window.clearTimeout(id)
  }, [done, touched, mode])

  return (
    <Figure
      title="Three questions or the full list: when does the deal-breaker turn up?"
      caption="Invented callers. The eight topics are drawn from the CMS list that plans must make sure agents discuss before enrollment; the list also covers items such as filing a complaint and the right to cancel."
      source="CMS, 2027 Agent and Broker Training and Testing Guidelines (May 2026)."
    >
      <div ref={ref}>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <Segmented<Caller>
            label="Caller"
            value={caller}
            onChange={(v) => {
              setTouched(true)
              setCaller(v)
            }}
            options={(Object.keys(CALLERS) as Caller[]).map((k) => ({ value: k, label: CALLERS[k].name }))}
          />
          <Segmented<Mode>
            label="Questions asked"
            value={mode}
            onChange={(v) => {
              setTouched(true)
              setMode(v)
            }}
            options={[
              { value: 'three', label: 'Stops at three' },
              { value: 'full', label: 'Full list' },
            ]}
          />
        </div>
        <p className="mt-4 min-h-[2.9rem] border-l-4 border-ink pl-3 text-[15px] font-medium leading-snug text-ink">{c.says}</p>
        <ol className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {TOPICS.map((t, i) => {
            const on = step > i && i < asked
            const hit = on && i === c.at
            return (
              <li
                key={t}
                className={`flex min-h-[6.4rem] flex-col justify-between border-2 border-ink p-2.5 transition-[background-color,box-shadow,transform] duration-300 ${
                  hit ? '-translate-x-[2px] -translate-y-[2px] bg-peach shadow-[4px_4px_0_var(--color-ink)]' : on ? 'bg-mint' : 'bg-paper'
                }`}
              >
                <p className="text-[13px] font-semibold leading-snug text-ink">
                  {i + 1}. {t}
                </p>
                <p className="text-[12px] font-medium leading-snug text-ink">
                  {hit ? c.fact : on ? '✓ Checked' : done && i >= asked ? <span className="text-ink-2">Never asked</span> : ''}
                </p>
              </li>
            )
          })}
        </ol>
        <span
          className={`tl-stamp mt-5 ${mode === 'full' ? 'text-stamp-green' : 'text-stamp-red'}`}
          style={stampStyle(done, 0.2, mode === 'full' ? '-3deg' : '3deg')}
        >
          {mode === 'full' ? 'Found on the call' : 'Found out in January'}
        </span>
      </div>
    </Figure>
  )
}
