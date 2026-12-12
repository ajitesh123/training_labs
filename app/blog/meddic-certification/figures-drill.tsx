'use client'

import { useEffect, useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { LETTERS } from './content'
import { printStyle, stampStyle, useReplay, useStepper } from './fx'

// ------------------------------------------------------------------------------
// eight letters, eight questions: weak, stronger, proof
// ------------------------------------------------------------------------------
export function LetterDrill() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [active, setActive] = useState(0)
  const live = useReplay(inView, String(active))
  const l = LETTERS[active]

  return (
    <Figure
      title="Pick a letter: the question most reps ask, and the one that gets an answer"
      caption="Example questions for a made-up freight software deal. P and the second C, marked with a dashed edge, are the two letters MEDDPICC adds to MEDDIC."
    >
      <div ref={ref}>
        <div role="group" aria-label="MEDDPICC letter" className="mb-5 grid grid-cols-8 gap-1 sm:gap-2">
          {LETTERS.map((x, i) => (
            <button
              key={x.name}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              aria-label={x.name}
              className={`flex aspect-square cursor-pointer items-center justify-center border-2 border-ink font-mono text-[18px] font-bold transition-[transform,background-color,box-shadow] duration-200 motion-reduce:transition-none sm:text-[26px] ${
                x.extra ? 'border-dashed' : ''
              } ${active === i ? '-translate-y-1 bg-butter text-ink shadow-[4px_4px_0_var(--color-ink)]' : 'bg-paper text-ink hover:bg-sky-soft'}`}
            >
              {x.letter}
            </button>
          ))}
        </div>

        <div className="mb-3 flex items-baseline justify-between gap-3">
          <p className="font-mono text-[18px] font-bold uppercase text-ink">{l.name}</p>
          <p className="tl-mono text-[10.5px] text-ink-2">
            {active + 1} of {LETTERS.length}
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-[1fr_1.35fr]">
          <div className="border-2 border-ink bg-paper p-3.5">
            <p className="tl-mono mb-1.5 text-[10px] font-semibold text-stamp-red">Gets a polite yes</p>
            <p className="text-[15px] leading-snug text-ink-2 motion-reduce:![clip-path:none]" style={printStyle(live, 0.05)}>
              {l.weak}
            </p>
          </div>
          <div className="border-2 border-ink bg-mint p-3.5 shadow-[5px_5px_0_var(--color-ink)]">
            <p className="tl-mono mb-1.5 text-[10px] font-semibold text-stamp-green">Gets a fact</p>
            <p
              className="text-[16px] font-semibold leading-snug text-ink motion-reduce:![clip-path:none]"
              style={printStyle(live, 0.5)}
            >
              {l.strong}
            </p>
          </div>
        </div>
        <p className="mt-4 border-2 border-dashed border-ink bg-sheet p-3 text-sm text-ink">
          <span className="tl-mono mr-2 text-[10.5px] font-semibold">Counts as proof</span>
          {l.proof}
        </p>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// fact or hope: flip eight green boxes by asking who said it
// ------------------------------------------------------------------------------
type Claim = { crm: string; real: string; fact: boolean }

// A made-up deal, in LETTERS order.
const CLAIMS: Claim[] = [
  { crm: 'Saves them time', real: 'Nobody has given a number', fact: false },
  { crm: 'VP Operations, very senior', real: 'The CFO signs above $50,000. Never met', fact: false },
  { crm: 'They like our reporting', real: 'Ops lead sent a ranked list on December 4', fact: true },
  { crm: 'Demo, then signature', real: 'Security review first, then CFO. Ops lead, December 9', fact: true },
  { crm: 'Legal is fast', real: 'Nobody has spoken to procurement', fact: false },
  { crm: 'Late loads are painful', real: '“40 late loads a month.” Ops lead, first call', fact: true },
  { crm: 'Ops lead loves us', real: 'Has not raised it with anyone above her yet', fact: false },
  { crm: 'None', real: 'The current vendor’s renewal is on the same desk', fact: false },
]
const FACTS = CLAIMS.filter((c) => c.fact).length

type View = 'crm' | 'asked'
const REVEAL_MS = 3200

export function FactOrHope() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const [view, setView] = useState<View>('crm')
  const [touched, setTouched] = useState(false)
  const step = useStepper(inView, CLAIMS.length, view === 'crm' ? 120 : 480, view)
  const flipped = (i: number) => view === 'asked' && step > i
  const lost = view === 'asked' ? CLAIMS.slice(0, step).filter((c) => !c.fact).length : 0
  const done = step >= CLAIMS.length

  // Plays the reveal once on its own; a click or reduced motion leaves it to the reader.
  useEffect(() => {
    if (!inView || touched || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setTimeout(() => setView('asked'), REVEAL_MS)
    return () => window.clearTimeout(id)
  }, [inView, touched])

  const pick = (v: View) => {
    setTouched(true)
    setView(v)
  }

  return (
    <Figure
      title="An $84,000 deal, all eight boxes green. Now ask one question of each: who said so, and when?"
      caption="A made-up deal. A box stays green only if someone on the buyer’s side said it, and the rep can name who and when."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<View>
            label="Deal view"
            value={view}
            onChange={pick}
            options={[
              { value: 'crm', label: 'What the CRM says' },
              { value: 'asked', label: 'Ask who said so' },
            ]}
          />
          <p className="text-sm text-ink-2">
            <CountUp value={CLAIMS.length - lost} start={inView} durationMs={250} className="font-mono text-2xl font-bold text-ink" /> of{' '}
            {CLAIMS.length} green
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5">
          {CLAIMS.map((c, i) => {
            const on = flipped(i)
            const l = LETTERS[i]
            return (
              <li
                key={l.name}
                className={`flex min-h-[132px] flex-col border-2 border-ink p-2.5 transition-[background-color,transform] duration-300 ease-out motion-reduce:transition-none ${
                  on && !c.fact ? 'bg-peach' : 'bg-mint'
                } ${on && step === i + 1 ? 'motion-safe:-translate-y-1' : ''}`}
              >
                <p className="tl-mono flex items-center gap-1.5 text-[10px] font-bold text-ink">
                  <span className="flex h-5 w-5 items-center justify-center border-2 border-ink bg-sheet font-mono text-[11px]">{l.letter}</span>
                  {l.name}
                </p>
                <p className="mt-2 text-[13px] leading-snug text-ink">{on ? c.real : c.crm}</p>
                <p className={`tl-mono mt-auto pt-2 text-[10px] font-bold ${on ? (c.fact ? 'text-stamp-green' : 'text-stamp-red') : 'text-ink-2'}`}>
                  {on ? (c.fact ? 'Fact' : 'Hope') : 'Green in CRM'}
                </p>
              </li>
            )
          })}
        </ul>
        <div className="mt-4 flex min-h-[46px] flex-wrap items-center gap-3">
          <span className="tl-mono text-[11px] font-semibold text-ink">Forecast</span>
          {done && (
            <span
              key={view}
              className={`tl-stamp whitespace-normal ${view === 'crm' ? 'text-stamp-green' : 'text-stamp-red'}`}
              style={stampStyle(true, 0.15, view === 'crm' ? '-3deg' : '3deg')}
            >
              {view === 'crm' ? 'Commit: closes this month' : `${FACTS} facts, ${CLAIMS.length - FACTS} hopes: not this month`}
            </span>
          )}
        </div>
      </div>
    </Figure>
  )
}
