'use client'

import { useState } from 'react'
import { AnimatedBars, CountUp, Figure, Segmented, SliderField, useInView } from '@/components/blog/figures'

const usd0 = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`
const pct2 = (n: number) => `${n.toFixed(2)}%`

// ------------------------------------------------------------------------------
// say the fee in dollars
// ------------------------------------------------------------------------------
const CELLS = Array.from({ length: 100 }, (_, i) => i)

export function FeeInDollars() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [assets, setAssets] = useState(800000)
  const [fee, setFee] = useState(1)
  const yearly = (assets * fee) / 100
  const quarter = yearly / 4

  return (
    <Figure
      title="“Just 1%” vs the number the client will see: say the fee in dollars"
      caption="Example inputs, not a benchmark or a recommended fee. The ten-year figure is the yearly fee times ten on today’s balance, before any growth, withdrawals or fee breakpoints, so the real figure will differ."
    >
      <div ref={ref} className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
        <div className="space-y-4">
          <SliderField label="Client’s assets" value={assets} min={100000} max={3000000} step={25000} onChange={setAssets} format={usd0} />
          <SliderField label="Annual advisory fee" value={fee} min={0.25} max={2} step={0.05} onChange={setFee} format={pct2} />
          <div>
            <p className="tl-mono mb-2 text-[10.5px] font-semibold text-ink-2">How {pct2(fee)} looks: one square is 1%</p>
            <div className="grid w-fit grid-cols-10 gap-[3px] border-2 border-ink bg-paper p-1.5">
              {CELLS.map((i) => {
                const fill = Math.min(Math.max(fee - i, 0), 1)
                return (
                  <span key={i} className="relative h-3 w-3 border border-ink/30 bg-sheet sm:h-3.5 sm:w-3.5">
                    <span
                      className="absolute inset-y-0 left-0 bg-ink transition-[width] duration-500 ease-out motion-reduce:transition-none"
                      style={{ width: inView ? `${fill * 100}%` : '0%' }}
                    />
                  </span>
                )
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="border-2 border-ink bg-butter p-4 shadow-[5px_5px_0_var(--color-ink)]">
            <p className="tl-mono text-[10.5px] font-semibold text-ink-2">The client pays each year</p>
            <CountUp value={yearly} start={inView} format={usd0} className="block font-mono text-4xl font-bold text-ink" />
            <p className="mt-1 text-sm text-ink-2">
              About <CountUp value={quarter} start={inView} format={usd0} className="font-mono font-semibold text-ink" /> a
              quarter · <CountUp value={yearly * 10} start={inView} format={usd0} className="font-mono font-semibold text-ink" />{' '}
              over ten years at today’s balance
            </p>
          </div>
          <div className="border-2 border-ink bg-sheet p-3">
            <p className="tl-mono mb-1 text-[10px] font-semibold text-ink-2">Untrained</p>
            <p className="text-sm text-ink-2">“It’s just {pct2(fee)}, and that covers pretty much everything.”</p>
          </div>
          <div className="border-2 border-ink bg-mint p-3">
            <p className="tl-mono mb-1 text-[10px] font-semibold text-ink-2">After practice</p>
            <p className="text-sm font-semibold text-ink">
              “On your {usd0(assets)}, our fee is {pct2(fee)}, so {usd0(yearly)} a year, about {usd0(quarter)} a quarter.
              Here’s what that pays for.”
            </p>
          </div>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// asking for referrals more often does not mean more referrals
// ------------------------------------------------------------------------------
type Metric = 'growth' | 'rac'

const ASK_ROWS = [
  { label: 'Never asked', growth: 5.4, rac: 0.05, highlight: true },
  { label: 'Asked once in the relationship', growth: 4.9, rac: 0.12 },
  { label: 'A few times, less than yearly', growth: 4.2, rac: 0.07 },
  { label: 'Asked every year', growth: 4.8, rac: 0.28 },
  { label: 'More than once a year', growth: 3.0, rac: 0.43 },
]

export function ReferralAskChart() {
  const [metric, setMetric] = useState<Metric>('growth')
  const items = ASK_ROWS.map((r) => ({ label: r.label, value: r[metric], highlight: r.highlight }))

  return (
    <Figure
      title="Advisory practices by how often they ask clients for referrals"
      caption="Medians across practices in the Kitces Research 2026 marketing study. Growth is the referral-driven client growth rate; cost is marketing spent on client referrals per $1 of new annual revenue they brought in. A survey shows association, not cause."
      source="Kitces Research, How Financial Planners Actually Market Their Services, 2026, Figure 5.7."
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Segmented<Metric>
          label="Metric"
          value={metric}
          onChange={setMetric}
          options={[
            { value: 'growth', label: 'Referral growth' },
            { value: 'rac', label: 'Cost per $1 of revenue' },
          ]}
        />
        <p className="text-xs text-ink-2">{metric === 'growth' ? 'Higher is better' : 'Lower is better'}</p>
      </div>
      <AnimatedBars key={metric} items={items} format={metric === 'growth' ? 'pct1' : 'usd2'} />
    </Figure>
  )
}
