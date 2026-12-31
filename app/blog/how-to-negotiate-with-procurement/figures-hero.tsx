'use client'

import { useState } from 'react'
import { CountUp, Segmented, useInView } from '@/components/blog/figures'
import { DEAL } from './content'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: the same four asks, answered by a rep who gives and a rep who trades
// ------------------------------------------------------------------------------
type Mode = 'give' | 'trade'
type Row = { ask: string; reply: string; stamp: string; good: boolean; pct: number; got?: string }

const ASKS = [
  '“We need 15% off to approve any new supplier.”',
  '“Our standard payment terms are net 90.”',
  '“Hold this price for year two.”',
  '“Send us your best and final offer.”',
]

const ROWS: Record<Mode, Row[]> = {
  give: [
    { ask: ASKS[0], reply: '“I can probably get you to 10%.”', stamp: 'Gave 10%', good: false, pct: 10 },
    { ask: ASKS[1], reply: '“Sure, net 90 is fine.”', stamp: 'Gave 60 days', good: false, pct: 0 },
    { ask: ASKS[2], reply: '“Okay, we’ll lock it.”', stamp: 'Gave a lock', good: false, pct: 0 },
    { ask: ASKS[3], reply: '“We can take off another 3%.”', stamp: 'Gave 3%', good: false, pct: 3 },
  ],
  trade: [
    { ask: ASKS[0], reply: '“If you sign for two years, I can do 6%.”', stamp: 'Traded', good: true, pct: 6, got: 'Two-year term' },
    { ask: ASKS[1], reply: '“Net 60 works if the PO is issued by the 20th.”', stamp: 'Traded', good: true, pct: 0, got: 'PO by the 20th' },
    { ask: ASKS[2], reply: '“I can cap year two at 3% once the second site goes live.”', stamp: 'Traded', good: true, pct: 0, got: 'Second site' },
    { ask: ASKS[3], reply: '“This is our best offer. A lower number means taking out on-site training.”', stamp: 'Held', good: true, pct: 0 },
  ],
}

const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`

export function ProcurementCallHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const [mode, setMode] = useState<Mode>('give')
  const [run, setRun] = useState(0)
  const rows = ROWS[mode]
  const step = useStepper(inView, rows.length, 1500, `${mode}-${run}`)
  const shown = rows.slice(0, step)
  const pct = shown.reduce((s, r) => s + r.pct, 0)
  const got = shown.flatMap((r) => (r.got ? [r.got] : []))
  const done = step >= rows.length

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ Example call: four asks from procurement, two ways to answer ]</p>
        <button type="button" onClick={() => setRun((r) => r + 1)} className="tl-btn tl-btn-sm">
          Replay
        </button>
      </div>
      <div className="mt-3">
        <Segmented<Mode>
          label="Which rep answers"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'give', label: 'Rep who gives' },
            { value: 'trade', label: 'Rep who trades' },
          ]}
        />
      </div>

      <div className="mt-4 space-y-2.5">
        {rows.map((r, i) => {
          const on = step > i
          return (
            <div
              key={`${mode}-${run}-${i}`}
              className={`grid gap-2 border-2 border-ink p-2.5 transition-colors duration-300 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_104px] sm:items-center ${
                on ? 'bg-sheet' : 'bg-paper'
              }`}
            >
              <p className={`text-[13px] leading-snug text-ink transition-opacity duration-300 ${on ? 'opacity-100' : 'opacity-25'}`}>
                <span className="tl-mono mr-1.5 bg-peach px-1 text-[9.5px] font-bold">Buyer</span>
                {r.ask}
              </p>
              <p className="tl-line text-[13px] font-semibold leading-snug text-ink" style={printStyle(on, 0.35)}>
                <span className="tl-mono mr-1.5 bg-sky px-1 text-[9.5px] font-bold">You</span>
                {r.reply}
              </p>
              <span
                className={`tl-stamp justify-self-start ${r.good ? 'text-stamp-green' : 'text-stamp-red'}`}
                style={stampStyle(on, 1.05, i % 2 ? '4deg' : '-5deg')}
              >
                {r.stamp}
              </span>
            </div>
          )
        })}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="border-2 border-ink bg-butter p-3">
          <p className="tl-mono text-[10.5px] font-semibold text-ink-2">Saving they report, per year</p>
          <p className="font-mono text-2xl font-bold text-ink">
            <CountUp value={(pct / 100) * DEAL.firstQuote} start={inView} format={usd} durationMs={700} />
          </p>
          <p className="text-[12px] text-ink-2">
            {pct}% off a {usd(DEAL.firstQuote)} first quote
            {mode === 'trade' && step > 2 ? ', plus a year-two cap' : ''}
          </p>
        </div>
        <div className="border-2 border-ink bg-sheet p-3">
          <p className="tl-mono text-[10.5px] font-semibold text-ink-2">What you got back</p>
          <div className="mt-1.5 flex min-h-[32px] flex-wrap gap-1.5">
            {got.map((g) => (
              <span key={`${run}-${g}`} className="blog-fade-up border-2 border-ink bg-mint px-2 py-0.5 text-[12px] font-semibold text-ink">
                {g}
              </span>
            ))}
            {done && got.length === 0 && <span className="text-[13px] font-semibold text-stamp-red">Nothing</span>}
          </div>
        </div>
      </div>
      <div className="mt-4">
        <span
          key={`${mode}-${run}-end`}
          className={`tl-stamp ${mode === 'trade' ? 'text-stamp-green' : 'text-stamp-red'}`}
          style={stampStyle(done, 0.4, '-4deg')}
        >
          {mode === 'trade' ? 'Saving booked, margin kept' : 'Margin gone, nothing back'}
        </span>
      </div>
    </div>
  )
}
