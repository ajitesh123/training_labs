'use client'

import { useInView } from '@/components/blog/figures'
import { hlStyle, printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: the same worry said twice, once as a hint and once with CUS
// ------------------------------------------------------------------------------
type Line = { who: 'rn' | 'dr'; chip?: string; fill?: string; text: string; mark?: string }
type Panel = { key: string; title: string; lines: Line[]; stamp: string; good: boolean; note: string }

const PANELS: Panel[] = [
  {
    key: 'hint',
    title: 'Said as a hint',
    lines: [
      { who: 'rn', text: 'Hi, just checking. Did you want the 50 units of insulin for Mr. Ruiz tonight?' },
      { who: 'dr', text: 'Whatever’s on the order. I’m in a code.' },
      { who: 'rn', text: 'Okay, no problem. Sorry to bother you.' },
    ],
    stamp: 'Not heard',
    good: false,
    note: 'One question, no fact, no ask. Easy to answer without looking.',
  },
  {
    key: 'cus',
    title: 'Said with CUS',
    lines: [
      { who: 'rn', chip: 'C', fill: 'bg-butter', text: 'I’m concerned. Mr. Ruiz’s order says 50 units of insulin. ', mark: 'He’s had 5 every night.' },
      { who: 'dr', text: 'Whatever’s on the order. I’m in a code.' },
      { who: 'rn', chip: 'U', fill: 'bg-peach', text: 'I’m uncomfortable giving ten times his usual dose. ', mark: 'His sugar is 140.' },
      { who: 'dr', text: 'It’s probably right. Just give it.' },
      { who: 'rn', chip: 'S', fill: 'bg-mint', text: 'This is a safety issue. ', mark: 'I’m holding it until you can look.' },
      { who: 'dr', text: 'Okay. Hold it. I’ll check it in five minutes.' },
    ],
    stamp: 'Dose held',
    good: true,
    note: 'Each step adds a fact. The third names an action.',
  },
]

const STEP_MS = 900

function CallPanel({ panel }: { panel: Panel }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const last = panel.lines.length + 2
  const step = useStepper(inView, last, STEP_MS, panel.key)
  const at = (n: number) => step >= n

  return (
    <div
      ref={ref}
      className={`flex flex-col border-2 border-ink bg-paper p-3 ${panel.good ? 'shadow-[5px_5px_0_var(--color-ink)]' : ''}`}
    >
      <p className="tl-mono mb-2 border-b-2 border-ink pb-1.5 text-[11px] font-bold text-ink">{panel.title}</p>
      {/* reserve the panel's full height so the page does not jump while lines arrive */}
      <div className="min-h-[300px] space-y-2 sm:min-h-[330px]">
        {panel.lines.map((l, i) => {
          const shown = at(i + 1)
          return (
            <div key={l.text} className={`flex ${l.who === 'dr' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`flex max-w-[94%] items-start gap-2 border-2 border-ink px-2 py-1.5 transition-all duration-300 ${
                  l.who === 'dr' ? 'bg-sky-soft' : 'bg-sheet'
                } ${shown ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}
              >
                {l.chip && (
                  <span className={`tl-mono mt-0.5 shrink-0 border-2 border-ink px-1 text-[10px] font-bold leading-tight text-ink ${l.fill}`}>
                    {l.chip}
                  </span>
                )}
                <span className="text-[12.5px] leading-snug text-ink" style={printStyle(shown, 0.1)}>
                  <span className="tl-mono mr-1 text-[9.5px] font-bold text-ink-2">{l.who === 'dr' ? 'Dr:' : 'RN:'}</span>
                  {l.text}
                  {l.mark && (
                    <span className="tl-mark font-semibold" style={hlStyle(at(i + 2), 0)}>
                      {l.mark}
                    </span>
                  )}
                </span>
              </div>
            </div>
          )
        })}
      </div>
      <div className="mt-3 flex items-center justify-between gap-3 border-t-2 border-dashed border-ink pt-3">
        <p className="text-[11.5px] leading-snug text-ink-2">{panel.note}</p>
        <span
          className={`tl-stamp shrink-0 ${panel.good ? 'text-stamp-green' : 'text-stamp-red'}`}
          style={stampStyle(at(last), 0.1, panel.good ? '-4deg' : '5deg')}
        >
          {panel.stamp}
        </span>
      </div>
    </div>
  )
}

export function SameWorryHero() {
  return (
    <div className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7">
      <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ The same worry about an insulin order, said two ways ]</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {PANELS.map((p) => (
          <CallPanel key={p.key} panel={p} />
        ))}
      </div>
      <p className="mt-3 text-[11px] leading-snug text-ink-2">
        Example calls written for this post, not clinical guidance. C, U and S are the three signal phrases in AHRQ’s TeamSTEPPS CUS tool.
      </p>
    </div>
  )
}
