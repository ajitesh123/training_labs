'use client'

import { useEffect, useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { CASES } from './data'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// eight situations: C, pushback, U, pushback, S, then what is held and who is next
// ------------------------------------------------------------------------------
const STEP_MS = 800
const LAST = 6
const CYCLE_MS = 3200

export function CusCaseDeck() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [picked, setPicked] = useState<string | null>(null)
  const [auto, setAuto] = useState(0)
  const id = picked ?? CASES[auto % CASES.length].id
  const c = CASES.find((x) => x.id === id) ?? CASES[0]
  const step = useStepper(inView, LAST, STEP_MS, id)
  const at = (n: number) => step >= n

  // one pass through every case while nobody has clicked, then rest on the last
  useEffect(() => {
    if (!inView || picked || step < LAST || auto >= CASES.length - 1) return
    const t = window.setTimeout(() => setAuto((a) => a + 1), CYCLE_MS)
    return () => window.clearTimeout(t)
  }, [inView, picked, step, auto])

  const rows = [
    { chip: 'C', fill: 'bg-butter', text: c.c, n: 1, who: 'rn' },
    { chip: '', fill: '', text: c.pushback, n: 2, who: 'reply' },
    { chip: 'U', fill: 'bg-peach', text: c.u, n: 3, who: 'rn' },
    { chip: '', fill: '', text: '“It’s fine.”', n: 4, who: 'reply' },
    { chip: 'S', fill: 'bg-mint', text: c.s, n: 5, who: 'rn' },
  ]

  return (
    <Figure
      title="CUS in eight situations: the three lines, the pushback, and what gets held"
      caption="Practice cases written for this post, not clinical guidance; adapt drugs, numbers and escalation routes to your unit’s policies. The deck plays each case once; tap a tab to replay one."
      source={<>The three steps and the supervisor step follow AHRQ’s TeamSTEPPS CUS tool (page reviewed May 2023).</>}
    >
      <div ref={ref}>
        <Segmented
          label="Situation"
          value={id}
          onChange={(v) => setPicked(v)}
          options={CASES.map((x) => ({ value: x.id, label: x.tab }))}
        />
        <div className="mt-4 border-2 border-ink bg-paper p-3 sm:p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-ink pb-2">
            <p className="text-[15px] font-semibold text-ink">{c.title}</p>
            <p className="tl-mono text-[10.5px] font-bold text-ink-2">{c.to}</p>
          </div>
          <div className="mt-3 min-h-[260px] space-y-2 sm:min-h-[230px]">
            {rows.map((r) => (
              <div key={`${id}-${r.n}`} className={`flex ${r.who === 'reply' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`flex max-w-[94%] items-start gap-2 border-2 border-ink px-2.5 py-1.5 transition-all duration-300 ${
                    r.who === 'reply' ? 'bg-sky-soft' : 'bg-sheet'
                  } ${at(r.n) ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}
                >
                  {r.chip && (
                    <span className={`tl-mono mt-0.5 shrink-0 border-2 border-ink px-1 text-[10px] font-bold leading-tight text-ink ${r.fill}`}>
                      {r.chip}
                    </span>
                  )}
                  <span className="text-[13px] leading-snug text-ink" style={printStyle(at(r.n), 0.05)}>
                    {r.text}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 grid gap-3 border-t-2 border-dashed border-ink pt-3 sm:grid-cols-2">
            <div className="flex items-center gap-3">
              <span className="tl-mono text-[10px] font-bold text-ink-2">Hold</span>
              <span className="tl-stamp text-stamp-red" style={stampStyle(at(LAST), 0.05, '-4deg')}>
                {c.hold}
              </span>
            </div>
            <p className={`text-[12.5px] text-ink transition-opacity duration-300 ${at(LAST) ? 'opacity-100' : 'opacity-0'}`}>
              <span className="tl-mono mr-2 text-[10px] font-bold text-ink-2">If not acknowledged</span>
              {c.next}
            </p>
          </div>
        </div>
      </div>
    </Figure>
  )
}
