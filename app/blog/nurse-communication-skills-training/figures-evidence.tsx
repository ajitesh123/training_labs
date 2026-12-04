'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// before and after training: two studies, same 0 to 100% scale
// ------------------------------------------------------------------------------
type When = 'before' | 'after'
type Row = { label: string; before: number; after: number; lowerIsBetter?: boolean }

const HANDOFF: Row[] = [
  { label: 'To-do list included', before: 35, after: 100 },
  { label: 'Receiving nurse could ask questions', before: 34, after: 73 },
  { label: 'How sick the patient is, said out loud', before: 37, after: 67 },
  { label: 'Interrupted handoffs', before: 67, after: 40, lowerIsBetter: true },
]
const SPEAK_UP: Row[] = [{ label: 'Times nurses spoke up about an error', before: 38, after: 78 }]

export function BeforeAfterTraining() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [when, setWhen] = useState<When>('after')

  return (
    <Figure
      title="Two kinds of nurse training, before and after"
      caption="The dashed line marks the starting point. Handoff figures are the share of observed nurse handoffs on one pediatric intensive care unit. The speaking-up figure pools several studies of assertive communication training, and its before value is uncertain (14% to 68%)."
      source="Starmer et al., BMJ Quality & Safety, 2017; assertive communication meta-analysis, Nurse Education Today, 2023."
    >
      <div ref={ref}>
        <div className="mb-6">
          <Segmented<When>
            label="Before or after training"
            value={when}
            onChange={setWhen}
            options={[
              { value: 'before', label: 'Before training' },
              { value: 'after', label: 'After training' },
            ]}
          />
        </div>
        <Group title="I-PASS handoff training" rows={HANDOFF} when={when} on={inView} />
        <div className="mt-6 border-t-2 border-ink pt-5">
          <Group title="Speaking-up training" rows={SPEAK_UP} when={when} on={inView} />
        </div>
      </div>
    </Figure>
  )
}

type GroupProps = { title: string; rows: Row[]; when: When; on: boolean }

function Group({ title, rows, when, on }: GroupProps) {
  return (
    <div>
      <p className="tl-mono mb-3 text-[10.5px] font-semibold text-ink-2">{title}</p>
      <div className="space-y-4">
        {rows.map((r, i) => (
          <div key={r.label}>
            <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
              <span className="text-ink">
                {r.label}
                {r.lowerIsBetter && <span className="tl-mono ml-2 text-[9.5px] text-ink-2">lower is better</span>}
              </span>
              <CountUp value={r[when]} start={on} format={(n) => `${Math.round(n)}%`} className="font-mono font-semibold text-ink" />
            </div>
            <div className="relative h-5 border-2 border-ink bg-paper">
              <div
                className={`h-full border-ink transition-[width] duration-1000 ease-out motion-reduce:transition-none ${
                  when === 'before' ? 'bg-peach' : 'bg-mint'
                } ${r[when] < 100 ? 'border-r-2' : ''}`}
                style={{ width: on ? `${r[when]}%` : '0%', transitionDelay: `${i * 90}ms` }}
              />
              <span className="absolute -bottom-1.5 -top-1.5 border-l-2 border-dashed border-ink" style={{ left: `${r.before}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
