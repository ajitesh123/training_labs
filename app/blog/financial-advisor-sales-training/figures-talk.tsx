'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { CONVOS, type ConvoId } from './content'
import { printStyle, stampStyle, useReplay, useStepper } from './fx'

// ------------------------------------------------------------------------------
// weak line vs stronger line, per conversation
// ------------------------------------------------------------------------------
export function ConversationLines() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [id, setId] = useState<ConvoId>('first')
  const live = useReplay(inView, id)
  const c = CONVOS.find((x) => x.id === id) ?? CONVOS[0]

  return (
    <Figure
      title="Same client, two replies: pick a conversation"
      caption="Example lines written for this guide, not scripts approved by any firm. The fee, amounts and allocation are examples. Run every line past your compliance team before advisors practice it."
    >
      <div ref={ref}>
        <div className="mb-5">
          <Segmented<ConvoId>
            label="Client conversation"
            value={id}
            onChange={setId}
            options={CONVOS.map((x) => ({ value: x.id, label: x.name }))}
          />
        </div>
        <div className="mb-3 border-2 border-ink bg-paper p-3">
          <p className="tl-mono mb-1 text-[10px] font-semibold text-ink-2">Client · {c.when}</p>
          <p className="text-[15px] font-semibold text-ink">{c.client}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex flex-col border-2 border-ink bg-sheet p-3">
            <p className="tl-mono mb-1 text-[10px] font-semibold text-ink-2">Untrained reply</p>
            <p className="mb-3 text-sm leading-snug text-ink-2 motion-reduce:![clip-path:none]" style={printStyle(live, 0.1)}>
              {c.weak}
            </p>
            <span className="tl-stamp mt-auto self-start text-[9.5px] text-stamp-red" style={stampStyle(live, 0.8, '-4deg')}>
              {c.weakStamp}
            </span>
          </div>
          <div className="flex flex-col border-2 border-ink bg-mint p-3 shadow-[5px_5px_0_var(--color-ink)]">
            <p className="tl-mono mb-1 text-[10px] font-semibold text-ink-2">After practice</p>
            <p className="mb-3 text-sm font-semibold leading-snug text-ink motion-reduce:![clip-path:none]" style={printStyle(live, 0.6)}>
              {c.strong}
            </p>
            <span className="tl-stamp mt-auto self-start text-[9.5px] text-stamp-green" style={stampStyle(live, 1.4, '5deg')}>
              {c.strongStamp}
            </span>
          </div>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-[1.4fr_1fr]">
          <p className="border-2 border-dashed border-ink bg-paper p-3 text-sm text-ink-2">
            <span className="tl-mono mr-2 text-[10.5px] font-semibold text-ink">Why it works</span>
            {c.why}
          </p>
          <p className="border-2 border-ink bg-butter p-3 text-sm text-ink">
            <span className="tl-mono mr-2 text-[10.5px] font-semibold">Pass mark</span>
            {c.pass}
          </p>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// would this line pass compliance?
// ------------------------------------------------------------------------------
type Check = { line: string; ok: boolean; rule: string }

// Our reading of the standards for training, not legal advice.
const CHECKS: Check[] = [
  { line: '“You’ll be back to even by next year.”', ok: false, rule: 'Promissory, and predicts performance (FINRA 2210(d)(1)(B) and (F))' },
  { line: '“On your $800,000, our fee is $8,000 a year.”', ok: true, rule: 'Clear, specific and checkable against Form CRS' },
  { line: '“This fund hasn’t had a losing year in a decade, so it’s safe.”', ok: false, rule: 'Implies past performance will recur; no balance on risk (2210(d)(1)(D) and (F))' },
  { line: '“I can’t promise returns. I can promise we review this every quarter.”', ok: true, rule: 'Promises only what the advisor controls' },
  { line: '“Rolling over is always the better choice.”', ok: false, rule: 'A blanket claim; each recommendation must be in this client’s best interest (Reg BI)' },
  { line: '“Here’s what the plan assumes, and what happens if returns come in lower.”', ok: true, rule: 'Balanced treatment of risks and potential benefits (2210(d)(1)(D))' },
]

type Mode = 'auto' | 'guess'

export function ComplianceCheck() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [mode, setMode] = useState<Mode>('auto')
  const [picked, setPicked] = useState<number[]>([])
  const step = useStepper(inView && mode === 'auto', CHECKS.length, 650, mode)
  const shown = (i: number) => (mode === 'auto' ? i < step : picked.includes(i))
  const fails = CHECKS.filter((c, i) => !c.ok && shown(i)).length
  const pick = (i: number) => setPicked((p) => (p.includes(i) ? p : [...p, i]))
  const switchMode = (m: Mode) => {
    setPicked([])
    setMode(m)
  }

  return (
    <Figure
      title="Six things an advisor might say: which would compliance stop?"
      caption="Our reading of FINRA Rule 2210 and Regulation Best Interest for training purposes, not legal advice. Rule 2210 governs written communications such as emails, letters and texts; most firms train spoken lines to the same standard. Your compliance team has the final word."
      source="FINRA Rule 2210(d)(1); SEC Regulation Best Interest via FINRA, both read December 2026."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Mode>
            label="How to read the figure"
            value={mode}
            onChange={switchMode}
            options={[
              { value: 'auto', label: 'Show verdicts' },
              { value: 'guess', label: 'Guess first' },
            ]}
          />
          <p className="text-sm text-ink-2">
            <CountUp value={fails} start={inView} className="font-mono text-2xl font-bold text-stamp-red" /> would not pass
          </p>
        </div>
        {mode === 'guess' && (
          <p className="tl-mono mb-3 text-[10.5px] font-semibold text-ink-2">Tap a line to see the verdict</p>
        )}
        <ul className="grid gap-2.5 sm:grid-cols-2">
          {CHECKS.map((c, i) => {
            const on = shown(i)
            return (
              <li key={c.line}>
                <button
                  type="button"
                  onClick={() => pick(i)}
                  disabled={mode === 'auto'}
                  className={`flex h-full w-full flex-col items-start gap-2 border-2 border-ink p-3 text-left transition-colors duration-300 ${
                    on ? (c.ok ? 'bg-mint' : 'bg-peach') : 'bg-paper'
                  } ${mode === 'guess' && !on ? 'cursor-pointer hover:bg-butter' : 'cursor-default'}`}
                >
                  <span className="text-sm font-semibold leading-snug text-ink">{c.line}</span>
                  <span
                    key={`${mode}-${on}`}
                    className={`tl-stamp text-[9.5px] ${c.ok ? 'text-stamp-green' : 'text-stamp-red'}`}
                    style={stampStyle(on, 0.05, i % 2 ? '3deg' : '-4deg')}
                  >
                    {c.ok ? 'Would pass' : 'Would not pass'}
                  </span>
                  <span className={`text-xs leading-snug text-ink-2 transition-opacity duration-300 ${on ? 'opacity-100' : 'opacity-0'}`}>
                    {c.rule}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </Figure>
  )
}
