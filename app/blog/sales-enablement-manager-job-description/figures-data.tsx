'use client'

import { useState } from 'react'
import { AnimatedBars, CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// which measures teams use to judge enablement (SBI, 2025)
// ------------------------------------------------------------------------------
type Sector = 'all' | 'software' | 'bps'

// [all, software, business products and services], share of teams using each measure.
const MEASURES: { label: string; v: [number, number, number]; pick?: boolean }[] = [
  { label: 'Quota attainment', v: [78, 75, 88] },
  { label: 'Sales activity KPIs', v: [77, 72, 88] },
  { label: 'Training completion rate', v: [74, 77, 65] },
  { label: 'Win rate', v: [73, 68, 76] },
  { label: 'Certification pass rate', v: [58, 67, 35], pick: true },
  { label: 'Time to first sale', v: [54, 51, 47], pick: true },
  { label: 'Time to productivity', v: [54, 57, 35] },
  { label: 'New hire retention', v: [48, 48, 47] },
]

const COL: Record<Sector, 0 | 1 | 2> = { all: 0, software: 1, bps: 2 }

export function MeasuresUsed() {
  const [sector, setSector] = useState<Sector>('all')
  return (
    <Figure
      title="Share of companies using each measure to judge enablement"
      caption="Eight of the fifteen measures SBI asked about. Yellow bars are the pair we suggest writing into the posting: one leading measure and one outcome for new hires."
      source="SBI with the Revenue Enablement Society, Modern Enablement Benchmarks Report (February 2025): 134 US sales organizations, of which 75 software and 17 business products and services."
    >
      <div className="mb-5">
        <Segmented<Sector>
          label="Industry"
          value={sector}
          onChange={setSector}
          options={[
            { value: 'all', label: 'All 134' },
            { value: 'software', label: 'Software' },
            { value: 'bps', label: 'Business products' },
          ]}
        />
      </div>
      <AnimatedBars
        format="pct"
        max={100}
        items={MEASURES.map((m) => ({
          label: m.label,
          value: m.v[COL[sector]],
          highlight: m.pick,
          note: m.pick ? 'our pick' : undefined,
        }))}
      />
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// what the role pays: three sources, one axis
// ------------------------------------------------------------------------------
type PayView = 'source' | 'size'
type Band = { label: string; note: string; lo: number; hi: number; mid: number }

const AX0 = 80000
const AX1 = 180000
const pct = (n: number) => `${((n - AX0) / (AX1 - AX0)) * 100}%`
const k = (n: number) => `$${Math.round(n / 1000)}k`

const BANDS: Band[] = [
  { label: 'Salary.com, base', note: '10th to 90th percentile, median marked', lo: 103501, hi: 139255, mid: 120292 },
  { label: 'Glassdoor, base', note: 'Base pay range, average marked, 259 salaries', lo: 98000, hi: 157000, mid: 124258 },
  { label: 'Sales Enablement Collective', note: 'Manager base, average to median, median marked', lo: 116800, hi: 122000, mid: 122000 },
]

const BY_SIZE = [
  { label: 'Startup, 1 to 50 staff', value: 113711 },
  { label: 'Growth stage, 51 to 500', value: 120204 },
  { label: 'Established, 501 to 5,000', value: 129597 },
  { label: 'Enterprise, 5,000+', value: 134221, highlight: true },
]

function SourceBands({ inView }: { inView: boolean }) {
  return (
    <div>
      <div className="space-y-4">
        {BANDS.map((b, i) => (
          <div key={b.label}>
            <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-3 text-sm">
              <span className="font-semibold text-ink">{b.label}</span>
              <span className="font-mono text-[12.5px] font-semibold text-ink">{`${k(b.lo)} to ${k(b.hi)}`}</span>
            </div>
            <div className="relative h-5 border-2 border-ink bg-paper">
              <div
                className="absolute inset-y-0 border-x-2 border-ink bg-butter transition-all duration-1000 ease-out"
                style={{
                  left: inView ? pct(b.lo) : pct(b.mid),
                  right: inView ? `calc(100% - ${pct(b.hi)})` : `calc(100% - ${pct(b.mid)})`,
                  transitionDelay: `${i * 150}ms`,
                }}
              />
              <div className="absolute inset-y-[-5px] w-[3px] -translate-x-1/2 bg-ink" style={{ left: pct(b.mid) }} />
            </div>
            <p className="mt-1 text-[11.5px] text-ink-2">{b.note}</p>
          </div>
        ))}
      </div>
      <div className="tl-mono mt-3 flex justify-between border-t-2 border-ink pt-1 text-[10px] text-ink-2">
        <span>{k(AX0)}</span>
        <span>{k((AX0 + AX1) / 2)}</span>
        <span>{k(AX1)}</span>
      </div>
    </div>
  )
}

export function PayBands() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [view, setView] = useState<PayView>('source')
  return (
    <Figure
      title="What a sales enablement manager earns in the US, by source and by company size"
      caption="Base pay only. Glassdoor’s median total pay with bonus is $160,000. The Collective surveys enablement practitioners, so it leans toward software companies. The company-size view uses Salary.com averages."
      source="Salary.com (updated 1 December 2026); Glassdoor (259 salaries, 8 October 2026); Sales Enablement Collective (May 2026)."
    >
      <div ref={ref}>
        <div className="mb-5">
          <Segmented<PayView>
            label="Compare by"
            value={view}
            onChange={setView}
            options={[
              { value: 'source', label: 'By source' },
              { value: 'size', label: 'By company size' },
            ]}
          />
        </div>
        {view === 'source' ? <SourceBands inView={inView} /> : <AnimatedBars format="usd" items={BY_SIZE} />}
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// what predicts performance: Sackett and colleagues, 2022
// ------------------------------------------------------------------------------
const VALIDITY = [
  { label: 'Structured interview', v: 0.42 },
  { label: 'Job knowledge test', v: 0.4 },
  { label: 'Work sample test', v: 0.33, ours: true },
  { label: 'Unstructured interview', v: 0.19 },
  { label: 'Years of job experience', v: 0.07, weak: true },
]

export function PredictorBars() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <Figure
      title="How well each hiring method predicts job performance"
      caption="Mean operational validity, a correlation between the method and later job performance on a 0 to 1 scale. It is not a hit rate. The structured interview and the work sample are the two we build into the interview loop below."
      source="Sackett, Zhang, Berry and Lievens, Journal of Applied Psychology (2022), revised estimates."
    >
      <div ref={ref} className="space-y-3">
        {VALIDITY.map((r, i) => (
          <div key={r.label}>
            <div className="mb-1 flex items-baseline justify-between gap-3 text-sm">
              <span className={r.ours || i === 0 ? 'font-semibold text-ink' : 'text-ink-2'}>{r.label}</span>
              <CountUp value={r.v} start={inView} format={(n) => n.toFixed(2)} className="font-mono font-semibold text-ink" />
            </div>
            <div className="h-4 border-2 border-ink bg-paper">
              <div
                className={`h-full border-r-2 border-ink transition-[width] duration-1000 ease-out ${r.weak ? 'bg-peach' : r.ours || i === 0 ? 'bg-butter' : 'bg-sky'}`}
                style={{ width: inView ? `${(r.v / 0.5) * 100}%` : '0%', transitionDelay: `${i * 120}ms` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Figure>
  )
}
