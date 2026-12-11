'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { OBJECTIONS, type ObjectionId, REGISTERS, type RegisterId } from './data'
import { printStyle, stampStyle, useReplay } from './fx'

const LABEL = 'tl-mono mb-1 text-[10px] font-semibold text-ink-2'

// ------------------------------------------------------------------------------
// one reply, three registers
// ------------------------------------------------------------------------------
export function RegisterSwitcher() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [id, setId] = useState<RegisterId>('fee')
  const live = useReplay(inView, id)
  const r = REGISTERS.find((x) => x.id === id) ?? REGISTERS[0]

  return (
    <Figure
      title="Same reply, three registers: which one sounds like a person on the phone?"
      caption="Example lines written for this guide, for a Hindi-led caller. The fee and EMI are examples. Formal Hindi is shown in Devanagari and Hinglish in Roman script, the way most counsellors read and text them."
    >
      <div ref={ref}>
        <div className="mb-5">
          <Segmented<RegisterId>
            label="Situation on the call"
            value={id}
            onChange={setId}
            options={REGISTERS.map((x) => ({ value: x.id, label: x.name }))}
          />
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          <div className="flex flex-col border-2 border-ink bg-paper p-3">
            <p className={LABEL}>Formal (shuddh) Hindi</p>
            <p lang="hi" className="mb-1 text-[15px] leading-snug text-ink-2 motion-reduce:![clip-path:none]" style={printStyle(live, 0.1)}>
              {r.shuddh}
            </p>
            <p className="mb-3 text-[11px] leading-snug text-ink-2">{r.meaning}</p>
            <span className="tl-stamp mt-auto self-start whitespace-normal text-[9px] text-stamp-red" style={stampStyle(live, 0.9, '-4deg')}>
              Sounds like an announcement
            </span>
          </div>
          <div className="flex flex-col border-2 border-ink bg-mint p-3 shadow-[5px_5px_0_var(--color-ink)]">
            <p className={LABEL}>Hinglish</p>
            <p className="mb-3 text-[15px] font-semibold leading-snug text-ink motion-reduce:![clip-path:none]" style={printStyle(live, 0.5)}>
              {r.hinglish}
            </p>
            <span className="tl-stamp mt-auto self-start whitespace-normal text-[9px] text-stamp-green" style={stampStyle(live, 1.3, '4deg')}>
              Sounds like a person
            </span>
          </div>
          <div className="flex flex-col border-2 border-ink bg-sheet p-3">
            <p className={LABEL}>English</p>
            <p className="mb-3 text-[15px] leading-snug text-ink motion-reduce:![clip-path:none]" style={printStyle(live, 0.9)}>
              {r.english}
            </p>
            <span className="tl-stamp mt-auto self-start whitespace-normal text-[9px] text-ink-2" style={stampStyle(live, 1.7, '-3deg')}>
              If they lead in English
            </span>
          </div>
        </div>
        <p className="mt-4 border-2 border-dashed border-ink bg-paper p-3 text-sm text-ink-2">
          <span className="tl-mono mr-2 text-[10.5px] font-semibold text-ink">Why it matters</span>
          {r.note}
        </p>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// weak reply vs stronger reply, per objection
// ------------------------------------------------------------------------------
export function ObjectionLines() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [id, setId] = useState<ObjectionId>('costly')
  const live = useReplay(inView, id)
  const o = OBJECTIONS.find((x) => x.id === id) ?? OBJECTIONS[0]

  return (
    <Figure
      title="Same objection, two replies in Hinglish: pick one"
      caption="Example lines written for this guide across admissions, retail and insurance calls. English meanings are ours. Swap in your own products, fees and policies before anyone practices them."
    >
      <div ref={ref}>
        <div className="mb-5">
          <Segmented<ObjectionId>
            label="Objection"
            value={id}
            onChange={setId}
            options={OBJECTIONS.map((x) => ({ value: x.id, label: x.name }))}
          />
        </div>
        <div className="mb-3 border-2 border-ink bg-paper p-3">
          <p className={LABEL}>Customer</p>
          <p className="text-[15px] font-semibold text-ink">{o.customer}</p>
          <p className="text-xs text-ink-2">{o.customerMeaning}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex flex-col border-2 border-ink bg-sheet p-3">
            <p className={LABEL}>New rep, week one</p>
            <p className="text-sm leading-snug text-ink-2 motion-reduce:![clip-path:none]" style={printStyle(live, 0.1)}>
              {o.weak}
            </p>
            <p className="mb-3 mt-1 text-[11px] leading-snug text-ink-2">{o.weakMeaning}</p>
            <span className="tl-stamp mt-auto self-start text-[9.5px] text-stamp-red" style={stampStyle(live, 0.8, '-4deg')}>
              {o.weakStamp}
            </span>
          </div>
          <div className="flex flex-col border-2 border-ink bg-mint p-3 shadow-[5px_5px_0_var(--color-ink)]">
            <p className={LABEL}>After practice</p>
            <p className="text-sm font-semibold leading-snug text-ink motion-reduce:![clip-path:none]" style={printStyle(live, 0.6)}>
              {o.strong}
            </p>
            <p className="mb-3 mt-1 text-[11px] leading-snug text-ink-2">{o.strongMeaning}</p>
            <span className="tl-stamp mt-auto self-start text-[9.5px] text-stamp-green" style={stampStyle(live, 1.4, '5deg')}>
              {o.strongStamp}
            </span>
          </div>
        </div>
        <p className="mt-4 border-2 border-dashed border-ink bg-paper p-3 text-sm text-ink-2">
          <span className="tl-mono mr-2 text-[10.5px] font-semibold text-ink">Why it works</span>
          {o.why}
        </p>
      </div>
    </Figure>
  )
}
