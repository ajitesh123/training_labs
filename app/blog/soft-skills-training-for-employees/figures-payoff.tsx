'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, StackedBar, formatNumber, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// the garment factory trial: the same program, judged on two dates
// ------------------------------------------------------------------------------
type When = 'end' | 'later'

const COST = 95407
const RESULTS: Record<When, { tab: string; attendance: number; output: number; net: number; read: string }> = {
  end: {
    tab: 'The month it ends',
    attendance: 51804,
    output: 112785,
    net: 73,
    read: 'Ahead on paper, but the gain in output was not yet statistically clear. Judge the program here and you miss most of what it did.',
  },
  later: {
    tab: 'Eight months later',
    attendance: 68390,
    output: 272767,
    net: 258,
    read: 'The output gain arrived after the lessons stopped, and it was still there when the researchers stopped counting.',
  },
}
const MAX = RESULTS.later.attendance + RESULTS.later.output
const usd = (n: number) => formatNumber(n, 'usd')

export function PayoffDates() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [when, setWhen] = useState<When>('end')
  const r = RESULTS[when]

  return (
    <Figure
      title="One program, judged on two dates"
      caption="1,087 trained workers in five factories in Bengaluru, two hours a week for a year. Figures are in present-value US dollars from the 2019 version of the paper. The version published in 2023 puts the final net return at 256%."
      source="Adhvaryu, Kala and Nyshadham, Returns to On-the-job Soft Skills Training."
    >
      <div ref={ref}>
        <Segmented<When>
          label="When you judge it"
          value={when}
          onChange={setWhen}
          options={(Object.keys(RESULTS) as When[]).map((k) => ({ value: k, label: RESULTS[k].tab }))}
        />
        <div className="mt-5 grid gap-5 sm:grid-cols-[1fr_190px]">
          <div className="space-y-5">
            <div>
              <p className="mb-1.5 text-[14px] font-semibold text-ink">What it cost</p>
              <StackedBar
                start={inView}
                format={usd}
                scaleMax={MAX}
                legendCols={1}
                segments={[{ label: 'Trainers, materials, lost sewing time', value: COST, colorClass: 'bg-peach' }]}
              />
            </div>
            <div>
              <p className="mb-1.5 text-[14px] font-semibold text-ink">What came back</p>
              <StackedBar
                start={inView}
                format={usd}
                scaleMax={MAX}
                legendCols={1}
                segments={[
                  { label: 'People at work more often', value: r.attendance, colorClass: 'bg-sky' },
                  { label: 'More sewn in the same hours', value: r.output, colorClass: 'bg-mint' },
                ]}
              />
            </div>
          </div>
          <div className="flex flex-col justify-center border-2 border-ink bg-butter p-4 shadow-[5px_5px_0_var(--color-ink)]">
            <p className="tl-mono text-[10.5px] font-semibold text-ink">Net return</p>
            <p className="mt-1 font-mono text-[46px] font-bold leading-none text-ink">
              <CountUp value={r.net} start={inView} durationMs={900} format={(n) => `${Math.round(n)}%`} />
            </p>
            <p className="mt-2 text-[13px] leading-snug text-ink">on every dollar the employer spent</p>
          </div>
        </div>
        <p key={when} className="blog-fade-up mt-4 text-[14.5px] leading-snug text-ink">
          {r.read}
        </p>
      </div>
    </Figure>
  )
}
