'use client'

import { type CSSProperties, useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { printStyle } from './fx'

// ------------------------------------------------------------------------------
// red pen: six things agents say under pressure, struck through, with the rule
// ------------------------------------------------------------------------------
type Line = { line: 'Life' | 'Home' | 'Medicare'; said: string; rule: string; fix: string }

const LINES: Line[] = [
  {
    line: 'Life',
    said: '“You’ll be approved at this rate.”',
    rule: 'Misrepresents terms or premium · NAIC Model 880, §4A(1) and (6)',
    fix: '“This is the quoted rate. The final rate depends on underwriting.”',
  },
  {
    line: 'Life',
    said: '“Cancel your old policy, this one is better.”',
    rule: 'Replacement notice first, signed, by the application · NAIC Model 613, §3B',
    fix: '“Before we compare, I need to go through a short notice about replacing a policy with you.”',
  },
  {
    line: 'Life',
    said: '“Your work coverage disappears when you leave, so it’s worthless.”',
    rule: 'States another policy’s terms as fact · NAIC Model 880, §4A(1)',
    fix: '“Some group policies end when you leave a job. Let’s check what yours says.”',
  },
  {
    line: 'Home',
    said: '“That storm damage will definitely be covered.”',
    rule: 'Promises a claim outcome · NAIC Model 880, §4A(1)',
    fix: '“Let’s read what your policy says about wind and hail. The adjuster decides the claim.”',
  },
  {
    line: 'Medicare',
    said: '“This plan is free.”',
    rule: '“Free” for a $0 premium is banned · 42 CFR 422.2262(a)(1)(xi)',
    fix: '“This plan has a $0 monthly premium. You may still pay your Part B premium and copays.”',
  },
  {
    line: 'Medicare',
    said: '“Medicare recommends this plan.”',
    rule: 'Claims Medicare endorsement · 42 CFR 422.2262(a)(1)(ix)',
    fix: '“This plan has a contract with Medicare. Medicare doesn’t recommend plans.”',
  },
]

const FILL: Record<Line['line'], string> = { Life: 'bg-sky', Home: 'bg-butter', Medicare: 'bg-mint' }

// A red stroke drawn through the text, left to right, across wrapped lines.
const strike = (on: boolean, i: number): CSSProperties => ({
  backgroundImage: 'linear-gradient(transparent 46%, var(--color-stamp-red) 46% 58%, transparent 58%)',
  backgroundRepeat: 'no-repeat',
  backgroundSize: on ? '100% 100%' : '0% 100%',
  transition: `background-size 0.6s ease-out ${0.3 + i * 0.45}s`,
})

export function RedPenSheet() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [open, setOpen] = useState<Record<number, boolean>>({})
  const allOpen = LINES.every((_, i) => open[i])
  const toggleAll = () => setOpen(allOpen ? {} : Object.fromEntries(LINES.map((_, i) => [i, true])))

  return (
    <Figure
      title="Red pen: six things agents say when an objection stings, and the rule each one breaks"
      caption="Model laws are templates; each state adopts its own version, and carriers can be stricter. The Medicare rules apply to Medicare Advantage organizations and the agents who sell for them. The fixes are example wording, not legal advice."
      source="NAIC Unfair Trade Practices Act (Model 880) and Life Insurance and Annuities Replacement Model Regulation (Model 613); 42 CFR 422.2262, current as of December 5, 2026."
    >
      <div ref={ref}>
        <div className="mb-4 flex justify-end">
          <button type="button" onClick={toggleAll} className="tl-btn tl-btn-sm">
            {allOpen ? 'Hide fixes' : 'Show all fixes'}
          </button>
        </div>
        <ol className="divide-y-2 divide-dashed divide-ink/30 border-2 border-ink bg-paper">
          {LINES.map((l, i) => (
            <li key={l.said} className="grid gap-2 p-3 sm:grid-cols-[5.5rem_1fr_auto] sm:items-start sm:gap-3">
              <span className={`tl-mono h-fit w-fit border-2 border-ink px-1.5 py-0.5 text-[10px] font-bold text-ink ${FILL[l.line]}`}>
                {l.line}
              </span>
              <div>
                <p className="text-[15px] leading-snug text-ink">
                  <span style={strike(inView, i)}>{l.said}</span>
                </p>
                <p className="tl-mono mt-1 text-[10.5px] text-stamp-red">{l.rule}</p>
                {open[i] && (
                  <p className="mt-2 border-2 border-ink bg-mint px-2.5 py-1.5 text-[14px] font-medium leading-snug text-ink" style={printStyle(true, 0)}>
                    {l.fix}
                  </p>
                )}
              </div>
              <button
                type="button"
                aria-pressed={!!open[i]}
                onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}
                className="tl-btn tl-btn-sm w-fit bg-sheet"
              >
                {open[i] ? 'Hide' : 'Fix it'}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </Figure>
  )
}
