'use client'

import { useEffect, useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { printStyle } from './fx'

// ------------------------------------------------------------------------------
// line check: would you let an agent say this? pick, then see the repair
// ------------------------------------------------------------------------------
type Pick = 'fine' | 'risky'

const LINES: { text: string; verdict: Pick; after: string }[] = [
  {
    text: '“If your drug isn’t on the list, your doctor can ask and the plan will just add it.”',
    verdict: 'risky',
    after: 'Say: “That drug isn’t on this plan’s list, so you may have to pay full price. Let’s check another plan.”',
  },
  {
    text: '“Your doctor is in this plan’s directory today. Networks change, so let’s call the office to confirm.”',
    verdict: 'fine',
    after: 'Good: it gives the source, the date and the next check.',
  },
  {
    text: '“Don’t worry, nothing will change with the coverage you have now.”',
    verdict: 'risky',
    after: 'Say: “Joining this plan can end coverage you have now. Tell me what you have before we go further.”',
  },
  {
    text: '“This is Dana, calling from Medicare about your benefits.”',
    verdict: 'risky',
    after: 'Say: “This is Dana, a licensed agent with Oak Street Insurance. I don’t work for Medicare.”',
  },
  {
    text: '“Benefits can change every January, so let’s review this together next fall.”',
    verdict: 'fine',
    after: 'Good: CMS wants callers told that plans run on a calendar year.',
  },
]

export function LineCheck() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [picks, setPicks] = useState<Record<number, Pick>>({})
  // The first line answers itself once as a demonstration; it never counts as the reader's pick.
  const [demo, setDemo] = useState(false)
  const [touched, setTouched] = useState(false)
  const answered = Object.keys(picks).length
  const right = LINES.filter((l, i) => picks[i] === l.verdict).length

  useEffect(() => {
    if (!inView || touched) return
    const id = window.setTimeout(() => setDemo(true), 3400)
    return () => window.clearTimeout(id)
  }, [inView, touched])

  const judge = (i: number, v: Pick) => {
    setTouched(true)
    setPicks((p) => ({ ...p, [i]: v }))
  }
  const restart = () => {
    setTouched(true)
    setDemo(false)
    setPicks({})
  }

  return (
    <Figure
      title="Line check: would you let an agent say this?"
      caption="Lines 1 and 3 are close to statements CMS reported hearing on real calls, and CMS also described agents who let callers think they had reached Medicare. The agency name and the repairs are examples; use your carrier’s approved wording."
      source="CMS findings as quoted in MedPAC, Report to the Congress, chapter 2 (June 2026)."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <p className="tl-mono text-[11px] font-semibold text-ink-2">
            {answered} of {LINES.length} judged · {right} right
          </p>
          <button type="button" onClick={restart} className="tl-btn tl-btn-sm">
            Start over
          </button>
        </div>
        <ol className="space-y-3">
          {LINES.map((l, i) => {
            const shownAsDemo = demo && i === 0 && !picks[0]
            const pick = picks[i] ?? (shownAsDemo ? l.verdict : undefined)
            const ok = pick === l.verdict
            const risky = l.verdict === 'risky'
            return (
              <li
                key={l.text}
                className={`border-2 border-ink p-3 transition-colors duration-300 ${
                  pick ? (risky ? 'bg-peach' : 'bg-mint') : 'bg-paper'
                } ${inView ? 'blog-fade-up' : 'opacity-0'}`}
                style={{ animationDelay: `${i * 160}ms` }}
              >
                <p className="text-[14.5px] leading-snug text-ink">
                  <span className={pick && risky ? 'line-through decoration-stamp-red decoration-2' : ''}>{l.text}</span>
                </p>
                {pick ? (
                  <div className="mt-2 border-t-2 border-dashed border-ink/40 pt-2">
                    <p className="tl-mono text-[10.5px] font-bold text-ink">
                      {shownAsDemo ? 'Example' : ok ? 'You called it' : 'Look again'} · {risky ? 'Risky' : 'Fine'}
                    </p>
                    <p className="mt-1 text-[14px] font-medium leading-snug text-ink" style={printStyle(true, 0.15)}>
                      {l.after}
                    </p>
                  </div>
                ) : (
                  <div className="mt-3 flex gap-2.5">
                    <button type="button" onClick={() => judge(i, 'fine')} className="tl-btn tl-btn-sm bg-mint">
                      Fine
                    </button>
                    <button type="button" onClick={() => judge(i, 'risky')} className="tl-btn tl-btn-sm bg-peach">
                      Risky
                    </button>
                  </div>
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </Figure>
  )
}
