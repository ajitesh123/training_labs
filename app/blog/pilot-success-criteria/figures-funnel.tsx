'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// MIT NANDA's pilot funnel: share of organizations at each stage
// ------------------------------------------------------------------------------
type Kind = 'task' | 'general'

const FUNNELS: Record<Kind, { label: string; stages: { name: string; value: number }[] }> = {
  task: {
    label: 'Task-specific or enterprise tools',
    stages: [
      { name: 'Investigated', value: 60 },
      { name: 'Piloted', value: 20 },
      { name: 'Successfully implemented', value: 5 },
    ],
  },
  general: {
    label: 'General-purpose chat tools',
    stages: [
      { name: 'Investigated', value: 80 },
      { name: 'Piloted', value: 50 },
      { name: 'Successfully implemented', value: 40 },
    ],
  },
}

const FILLS = ['bg-sky', 'bg-butter', 'bg-mint'] as const

export function PilotFunnel() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [kind, setKind] = useState<Kind>('task')
  const f = FUNNELS[kind]
  const piloted = f.stages[1].value
  const done = f.stages[2].value
  const conversion = (done / piloted) * 100

  return (
    <Figure
      title="From evaluation to production: where AI tools stall, by share of organizations"
      caption="Shares of organizations, not of pilots, from interviews and conference surveys between January and June 2025. The authors call the figures directionally accurate and self-reported. “Successfully implemented” means users or executives described a marked and sustained productivity or P&L effect."
      source="MIT NANDA, The GenAI Divide: State of AI in Business 2025 (July 2025, preliminary findings)."
    >
      <div ref={ref}>
        <div className="mb-5">
          <Segmented<Kind>
            label="Type of tool"
            value={kind}
            onChange={setKind}
            options={[
              { value: 'task', label: 'Task-specific tools' },
              { value: 'general', label: 'General chat tools' },
            ]}
          />
        </div>
        <div className="grid gap-5 sm:grid-cols-[1.4fr_1fr] sm:items-end">
          <div>
          <div className="flex h-56 items-end gap-3 border-b-2 border-ink sm:gap-5">
            {f.stages.map((s, i) => (
              <div key={s.name} className="flex h-full flex-1 flex-col justify-end">
                <span className="mb-1 text-center font-mono text-sm font-bold text-ink">
                  <CountUp value={s.value} start={inView} format={(n) => `${Math.round(n)}%`} />
                </span>
                <div
                  className={`border-2 border-b-0 border-ink transition-all duration-1000 ease-out motion-reduce:transition-none ${FILLS[i]}`}
                  style={{ height: inView ? `${s.value * 0.85}%` : "0%", transitionDelay: `${i * 200}ms` }}
                />
              </div>
            ))}
          </div>
          <div className="mt-2 flex gap-3 sm:gap-5">
            {f.stages.map((s) => (
              <p key={s.name} className="tl-mono flex-1 text-center text-[9.5px] leading-tight text-ink-2 sm:text-[10.5px]">
                {s.name}
              </p>
            ))}
          </div>
          </div>
          <div className="border-2 border-ink bg-paper p-4 shadow-[5px_5px_0_var(--color-ink)]">
            <p className="tl-mono mb-1 text-[10px] text-ink-2">Of organizations that piloted</p>
            <CountUp value={conversion} start={inView} format={(n) => `${Math.round(n)}%`} className="block font-mono text-4xl font-bold text-ink" />
            <p className="text-[13px] leading-snug text-ink-2">reached production with a lasting effect ({f.label.toLowerCase()}).</p>
          </div>
        </div>
      </div>
    </Figure>
  )
}
