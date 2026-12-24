'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, SliderField, useInView } from '@/components/blog/figures'

const min1 = (n: number) => `${n.toFixed(1)} min`

// ------------------------------------------------------------------------------
// airtime: how many reps actually sell in the drill block, by format
// ------------------------------------------------------------------------------
type Block = '10' | '15' | '20'
type Format = { title: string; note: string; tag?: string; best?: boolean; sellers: number; avg: number }

// Example timing assumptions, stated in the caption.
function formats(reps: number, m: number): Format[] {
  const hotSeat = Math.min(reps, Math.floor(m / 2))
  return [
    { title: 'One volunteer at the front', note: 'Half the block is set-up and comments', sellers: 1, avg: m / 2 / reps },
    { title: 'Hot seat, one rep at a time', note: '1 minute to reply, 1 minute of comments', sellers: hotSeat, avg: hotSeat / reps },
    { title: 'Pairs, swap halfway', note: '2 minutes kept for the swap and comments', tag: 'No observer', sellers: reps, avg: (m - 2) / 2 },
    { title: 'Threes, rotate seats', note: 'Seller, buyer, observer; 1 minute of scoring a round', tag: 'Observer scores', best: true, sellers: reps, avg: (m - 3) / 3 },
  ]
}

export function AirtimeCalculator() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [reps, setReps] = useState(9)
  const [block, setBlock] = useState<Block>('15')
  const rows = formats(reps, Number(block))

  return (
    <Figure
      title="Same drill block, four formats: how many reps actually sell?"
      caption="Example timing assumptions: a volunteer sells for half the block; a hot-seat turn is one minute of selling and one of comments; pairs keep two minutes for the swap; threes keep one minute a round for the observer to score. Odd team sizes need one group of three in the pairs format."
    >
      <div ref={ref}>
        <div className="mb-6 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
          <SliderField label="Reps in the meeting" value={reps} min={4} max={20} step={1} onChange={setReps} format={(n) => `${n}`} />
          <Segmented<Block>
            label="Drill block length"
            value={block}
            onChange={setBlock}
            options={[
              { value: '10', label: '10 min' },
              { value: '15', label: '15 min' },
              { value: '20', label: '20 min' },
            ]}
          />
        </div>
        <div className="space-y-3">
          {rows.map((r) => (
            <div
              key={r.title}
              className={`border-2 border-ink p-3 ${r.best ? 'bg-sheet shadow-[5px_5px_0_var(--color-ink)]' : 'bg-paper'}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                <div>
                  <p className="text-sm font-semibold text-ink">
                    {r.title}
                    {r.tag && <span className="tl-mono ml-2 bg-butter px-1.5 text-[9.5px] font-bold">{r.tag}</span>}
                  </p>
                  <p className="text-xs text-ink-2">{r.note}</p>
                </div>
                <div className="flex gap-4 text-right">
                  <p className="text-xs text-ink-2">
                    <CountUp value={r.sellers} start={inView} className="block font-mono text-xl font-bold text-ink" />
                    of {reps} sell
                  </p>
                  <p className="text-xs text-ink-2">
                    <CountUp value={r.avg} start={inView} format={min1} className="block font-mono text-xl font-bold text-ink" />
                    selling, per rep
                  </p>
                </div>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1" aria-hidden>
                {Array.from({ length: reps }, (_, i) => (
                  <span
                    key={i}
                    className={`h-3.5 w-3.5 border-2 border-ink transition-colors duration-500 ${inView && i < r.sellers ? 'bg-mint' : 'bg-sheet'}`}
                    style={{ transitionDelay: `${i * 40}ms` }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// spacing: the same 120 minutes as one workshop or as eight weekly drills
// ------------------------------------------------------------------------------
type Plan = 'workshop' | 'weekly'
const WEEKS = 8
const TOTAL_MIN = 120

const PLANS: Record<Plan, { minutes: number[]; days: number; empty: number; span: number }> = {
  workshop: { minutes: [TOTAL_MIN, 0, 0, 0, 0, 0, 0, 0], days: 1, empty: 7, span: 0 },
  weekly: { minutes: Array.from({ length: WEEKS }, () => TOTAL_MIN / WEEKS), days: 8, empty: 0, span: 49 },
}

export function SpacingCalendar() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [plan, setPlan] = useState<Plan>('weekly')
  const p = PLANS[plan]
  const stats = [
    { label: 'Practice minutes', value: TOTAL_MIN, fmt: (n: number) => `${Math.round(n)}` },
    { label: 'Days with practice', value: p.days, fmt: (n: number) => `${Math.round(n)}` },
    { label: 'Weeks with none', value: p.empty, fmt: (n: number) => `${Math.round(n)}` },
    { label: 'First to last session', value: p.span, fmt: (n: number) => `${Math.round(n)} days` },
  ]

  return (
    <Figure
      title="The same 120 minutes, two calendars: one workshop or eight weekly drills"
      caption="Example plan, not data: 120 minutes of practice either way. The research cited in this section compared spaced and massed practice; it did not test this exact schedule."
      source="Kauffeld and Lehmann-Willenbrock, Journal of European Industrial Training (2010); Cepeda and others, Psychological Bulletin (2006)."
    >
      <div ref={ref}>
        <Segmented<Plan>
          label="Training plan"
          value={plan}
          onChange={setPlan}
          options={[
            { value: 'workshop', label: 'One 2-hour workshop' },
            { value: 'weekly', label: 'Eight 15-minute drills' },
          ]}
        />
        <div className="relative mt-5 flex h-40 items-end gap-1.5 border-b-2 border-ink sm:gap-3">
          <div className="pointer-events-none absolute inset-x-0 top-[12%] border-t-2 border-dashed border-ink/30" aria-hidden>
            <span className="tl-mono absolute -top-4 right-0 text-[9.5px] text-ink-2">120 min</span>
          </div>
          {p.minutes.map((m, i) => (
            <div key={i} className="flex h-full flex-1 flex-col justify-end">
              <div
                className={`relative border-2 border-b-0 border-ink transition-[height] duration-700 ease-out motion-reduce:transition-none ${
                  plan === 'workshop' ? 'bg-peach' : 'bg-sky'
                }`}
                style={{ height: inView && m > 0 ? `${(m / TOTAL_MIN) * 88}%` : '0%', transitionDelay: `${i * 60}ms` }}
              >
                {m > 0 && (
                  <span className="absolute inset-x-0 bottom-full mb-1 text-center font-mono text-[10.5px] font-bold text-ink sm:text-xs">
                    {m}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-1.5 flex gap-1.5 sm:gap-3">
          {p.minutes.map((_, i) => (
            <p key={i} className="tl-mono flex-1 text-center text-[9.5px] text-ink-2 sm:text-[10.5px]">
              Wk {i + 1}
            </p>
          ))}
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="border-2 border-ink bg-paper p-2.5">
              <p className="tl-mono text-[9.5px] text-ink-2">{s.label}</p>
              <CountUp value={s.value} start={inView} format={s.fmt} className="font-mono text-lg font-bold text-ink" />
            </div>
          ))}
        </div>
      </div>
    </Figure>
  )
}
