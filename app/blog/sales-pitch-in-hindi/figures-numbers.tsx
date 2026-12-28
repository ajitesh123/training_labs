'use client'

import { useState } from 'react'
import { CountUp, Figure, SliderField, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// the rate you say vs the APR on the KFS
// ------------------------------------------------------------------------------
type Loan = { amount: number; rate: number; feePct: number; months: number }

const DEFAULTS: Loan = { amount: 500000, rate: 11, feePct: 2, months: 36 }

const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`
const pct = (n: number) => `${n.toFixed(2)}%`

/** EMI on the sanctioned amount, then APR as 12 x the monthly IRR on the net amount disbursed (RBI's KFS method). */
function quote({ amount, rate, feePct, months }: Loan) {
  const r = rate / 1200
  const emi = (amount * r * (1 + r) ** months) / ((1 + r) ** months - 1)
  const fee = (amount * feePct) / 100
  const net = amount - fee
  let lo = 1e-9
  let hi = 0.2
  for (let k = 0; k < 80; k++) {
    const m = (lo + hi) / 2
    const pv = (emi * (1 - (1 + m) ** -months)) / m
    if (pv > net) lo = m
    else hi = m
  }
  return { emi, fee, net, total: emi * months, apr: ((lo + hi) / 2) * 1200 }
}


export function AprCalculator() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [loan, setLoan] = useState<Loan>(DEFAULTS)
  const set = (key: keyof Loan) => (v: number) => setLoan((prev) => ({ ...prev, [key]: v }))
  const q = quote(loan)
  // both bars share one scale, so the gap reads honestly
  const scale = Math.max(q.apr, loan.rate) * 1.15
  const bars = [
    { label: 'Rate you say on the call', value: loan.rate, fill: 'bg-sky' },
    { label: 'APR on the Key Facts Statement', value: q.apr, fill: 'bg-butter' },
  ]

  return (
    <Figure
      title="“Interest 11% hai” is not the whole cost: move the fees and watch the APR"
      caption="Example inputs, not an offer. EMI is computed on the sanctioned amount; APR is 12 times the monthly internal rate of return on the amount actually disbursed, the method in RBI’s KFS illustration. With RBI’s own example (₹20,000 at 15% for 24 months, ₹400 of fees) this method gives the 17.07% RBI shows."
      source="RBI, Key Facts Statement for Loans and Advances (15 April 2024) and its Annex B, read December 2026."
    >
      <div ref={ref} className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
        <div className="space-y-4">
          <SliderField label="Loan amount" value={loan.amount} min={50000} max={1000000} step={10000} onChange={set('amount')} format={inr} />
          <SliderField label="Interest rate" value={loan.rate} min={9} max={24} step={0.25} onChange={set('rate')} format={(n) => `${n.toFixed(2)}%`} />
          <SliderField
            label="Processing fee and charges"
            value={loan.feePct}
            min={0}
            max={4}
            step={0.25}
            onChange={set('feePct')}
            format={(n) => `${n.toFixed(2)}% of loan`}
          />
          <SliderField label="Tenure" value={loan.months} min={12} max={60} step={6} onChange={set('months')} format={(n) => `${n} months`} />
        </div>

        <div className="border-2 border-ink bg-paper p-4 sm:p-5">
          <div className="space-y-3.5">
            {bars.map((b) => (
              <div key={b.label}>
                <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
                  <span className="text-ink-2">{b.label}</span>
                  <CountUp value={b.value} start={inView} format={pct} className="shrink-0 font-mono font-bold text-ink" />
                </div>
                <div className="h-5 border-2 border-ink bg-sheet">
                  <div
                    className={`h-full border-r-2 border-ink transition-[width] duration-700 ease-out motion-reduce:transition-none ${b.fill}`}
                    style={{ width: inView ? `${(b.value / scale) * 100}%` : '0%' }}
                  />
                </div>
              </div>
            ))}
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-2 text-sm">
            {[
              ['EMI', q.emi],
              ['Fees', q.fee],
              ['Reaches the customer', q.net],
              ['Total of EMIs', q.total],
            ].map(([k, v]) => (
              <div key={k as string} className="border-2 border-ink bg-sheet px-2.5 py-2">
                <dt className="tl-mono text-[10px] font-semibold text-ink-2">{k}</dt>
                <dd>
                  <CountUp value={v as number} start={inView} format={inr} className="font-mono text-[15px] font-bold text-ink" />
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-4 border-2 border-dashed border-ink bg-sheet p-3">
            <p className="tl-mono mb-1 text-[10px] font-bold text-ink-2">Say it like this</p>
            <p className="text-[14px] font-semibold leading-snug text-ink">
              “Interest {loan.rate.toFixed(2).replace(/\.00$/, '')}% hai, lekin fees milakar APR {q.apr.toFixed(1)}% banta hai. KFS mein yahi likha hoga.”
            </p>
            <p className="mt-1 text-[12px] text-ink-2">
              Interest is {loan.rate.toFixed(2).replace(/\.00$/, '')}%, but with fees the APR comes to {q.apr.toFixed(1)}%. That is what the KFS will show.
            </p>
          </div>
        </div>
      </div>
    </Figure>
  )
}
