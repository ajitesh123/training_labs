'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { HOME_PREMIUMS } from './content'
import { printStyle, stampStyle, useStepper } from './fx'

const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`

// ------------------------------------------------------------------------------
// four renewal notices: the agent quotes one year, the client remembers three
// ------------------------------------------------------------------------------
type View = 'year' | 'three'

export function RenewalNotices() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [view, setView] = useState<View>('three')
  const first = HOME_PREMIUMS[0].value
  const last = HOME_PREMIUMS[HOME_PREMIUMS.length - 1].value
  const lit = (i: number) => view === 'three' || i >= HOME_PREMIUMS.length - 2

  return (
    <Figure
      title="Four renewal notices: the agent sees this year’s 4.6%, the client remembers 24%"
      caption="A typical US home with the same coverage, using NerdWallet’s national median. NerdWallet publishes the 2026 premium and the three yearly changes; the 2023 to 2025 amounts are our arithmetic back from them, rounded to the dollar."
      source="NerdWallet 2026 Home Insurance Rates Report (October 2026); Matic year-end report (December 16, 2026)."
    >
      <div ref={ref}>
        <div className="mb-4">
          <Segmented<View>
            label="Which view"
            value={view}
            onChange={setView}
            options={[
              { value: 'three', label: 'What the client remembers' },
              { value: 'year', label: 'What the agent quotes' },
            ]}
          />
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {HOME_PREMIUMS.map((p, i) => (
            <div key={p.year} className={inView ? 'blog-fade-up' : 'opacity-0'} style={{ animationDelay: `${i * 220}ms` }}>
              <div
                className={`h-full border-2 border-ink bg-paper p-3 transition-opacity duration-500 ${lit(i) ? 'opacity-100' : 'opacity-30'} ${
                  i === HOME_PREMIUMS.length - 1 ? 'shadow-[4px_4px_0_var(--color-ink)]' : ''
                }`}
              >
                <p className="tl-mono text-[10px] font-semibold text-ink-2">Renewal · {p.year}</p>
                <p className="mt-1 font-mono text-lg font-bold text-ink">
                  <CountUp value={p.value} start={inView} format={usd} />
                </p>
                <p className="tl-mono mt-1 text-[10.5px] font-bold text-ink">
                  {p.change === null ? 'Starting point' : <span className="bg-butter px-1">+{p.change.toFixed(1)}%</span>}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[14px] text-ink">
            {view === 'three' ? (
              <>
                Three years: <strong className="font-mono">+{usd(last - first)}</strong>, about{' '}
                <strong className="font-mono">+{Math.round(((last - first) / first) * 100)}%</strong>
              </>
            ) : (
              <>
                This year: <strong className="font-mono">+{usd(last - HOME_PREMIUMS[2].value)}</strong>, or{' '}
                <strong className="font-mono">+4.6%</strong>. “Only” is the wrong word.
              </>
            )}
          </p>
          <span key={view} className="tl-stamp text-stamp-red" style={stampStyle(inView, 1.1, '-5deg')}>
            {view === 'three' ? 'Up again, no claims' : 'Feels like more'}
          </span>
        </div>
        <p className="mt-4 border-2 border-ink bg-mint px-3 py-2 text-[13.5px] text-ink">
          <span className="tl-mono mr-2 text-[10.5px] font-bold">Worth shopping</span>
          In 2026 a record 12.9% of renewing policyholders in Matic’s data got a premium decrease, and shoppers had 42% more quotes to choose
          from than a year earlier.
        </p>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// the renewal call, played turn by turn: a weak version and a stronger one
// ------------------------------------------------------------------------------
type Mode = 'weak' | 'strong'
type Turn = { who: 'Client' | 'Agent'; text: string; stamp?: { text: string; good: boolean } }

const CALLS: Record<Mode, Turn[]> = {
  weak: [
    { who: 'Client', text: '“My premium went up again, and I’ve never filed a claim.”' },
    { who: 'Agent', text: '“Everyone’s rates went up. It’s the whole market.”', stamp: { text: 'Dismissed', good: false } },
    { who: 'Client', text: '“So I’m paying for other people’s claims? I’ll look online.”' },
    { who: 'Agent', text: '“Don’t worry, I can definitely get you something cheaper.”', stamp: { text: 'Promise before a quote', good: false } },
  ],
  strong: [
    { who: 'Client', text: '“My premium went up again, and I’ve never filed a claim.”' },
    {
      who: 'Agent',
      text: '“That’s a fair thing to be annoyed about. Can I put this renewal next to last year’s declarations page so we can see exactly what changed?”',
      stamp: { text: 'Asks before answering', good: true },
    },
    {
      who: 'Agent',
      text: '“Two things moved: your dwelling limit went up with rebuilding costs, and the rate went up in your area. Your claim history didn’t cause either.”',
      stamp: { text: 'Separates coverage from rate', good: true },
    },
    { who: 'Client', text: '“Can you find me something cheaper?”' },
    {
      who: 'Agent',
      text: '“I’ll quote it with two other carriers by Friday and show you the same coverage side by side. If saving means cutting coverage, I’ll tell you what you’d give up.”',
      stamp: { text: 'Dated, checkable next step', good: true },
    },
  ],
}

const TURN_MS = 1500

export function RenewalPlayback() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [mode, setMode] = useState<Mode>('weak')
  const turns = CALLS[mode]
  const shown = useStepper(inView, turns.length, TURN_MS, mode)

  return (
    <Figure
      title="The renewal call, turn by turn: the reply that loses the client and the one that keeps them"
      caption="An example call written for this post. The dwelling limit and rate details are illustrations; read the client’s actual declarations page."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Mode>
            label="Version"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'weak', label: 'Weak reply' },
              { value: 'strong', label: 'Stronger reply' },
            ]}
          />
          <p className="tl-mono text-[11px] font-semibold text-ink-2">
            Turn {Math.min(shown, turns.length)} of {turns.length}
          </p>
        </div>
        <ol className="space-y-2.5 border-2 border-ink bg-paper p-3">
          {turns.map((t, i) => (
            <li key={`${mode}-${i}`} className="grid grid-cols-[3.6rem_1fr] gap-2.5">
              <span
                className={`tl-mono mt-0.5 h-fit border-2 border-ink px-1 py-0.5 text-center text-[9.5px] font-bold text-ink transition-opacity duration-300 ${
                  t.who === 'Agent' ? 'bg-sky' : 'bg-peach'
                } ${shown > i ? 'opacity-100' : 'opacity-0'}`}
              >
                {t.who}
              </span>
              <div>
                <p className="text-[14.5px] leading-snug text-ink" style={printStyle(shown > i, 0)}>
                  {t.text}
                </p>
                {t.stamp && (
                  <span
                    className={`tl-stamp mt-2 ${t.stamp.good ? 'text-stamp-green' : 'text-stamp-red'}`}
                    style={stampStyle(shown > i, 0.8, i % 2 ? '-4deg' : '3deg')}
                  >
                    {t.stamp.text}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Figure>
  )
}
