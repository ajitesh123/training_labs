'use client'

import { useEffect, useState } from 'react'
import { CountUp, Figure, Segmented, StackedBar, useInView } from '@/components/blog/figures'
import { BEST_JOINT, ISSUES } from './content'
import { stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// job offer: pick a term on each issue and watch both scores and the joint total
// ------------------------------------------------------------------------------
type Pick = Record<string, string>

const SPLIT: Pick = { pay: '$16', weekends: '2', start: 'Jun 8', training: 'No' }
const TRADE: Pick = { pay: '$16', weekends: '0', start: 'Jun 1', training: 'Yes' }

const score = (pick: Pick) =>
  ISSUES.reduce(
    (acc, issue) => {
      const o = issue.options.find((x) => x.label === pick[issue.id]) ?? issue.options[0]
      return { cand: acc.cand + o.cand, mgr: acc.mgr + o.mgr }
    },
    { cand: 0, mgr: 0 }
  )

const pts = (n: number) => `${Math.round(n)} pts`

export function OfferCalculator() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [pick, setPick] = useState<Pick>(SPLIT)
  const [touched, setTouched] = useState(false)
  const key = Object.values(pick).join('|')
  const live = useReplay(inView, key)
  const s = score(pick)
  const joint = s.cand + s.mgr
  const loseLose = pick.training === 'No'

  // Shows the better deal once on its own, so a reader who only scrolls sees the contrast.
  useEffect(() => {
    if (!inView || touched) return
    const id = window.setTimeout(() => setPick(TRADE), 5000)
    return () => window.clearTimeout(id)
  }, [inView, touched])

  const set = (next: Pick) => {
    setTouched(true)
    setPick(next)
  }

  const verdict =
    joint === BEST_JOINT
      ? { text: 'Nothing left on the table', tone: 'text-stamp-green', rot: '-4deg' }
      : loseLose
        ? { text: 'Lose-lose on the course', tone: 'text-stamp-red', rot: '3deg' }
        : { text: `${BEST_JOINT - joint} points left on the table`, tone: 'text-stamp-red', rot: '3deg' }

  return (
    <Figure
      title="The summer job offer: set the four terms and watch both scores"
      caption="Point tables for exercise 2. In class, each student sees only their own column. The first deal shown is an example of splitting the difference on every issue; the second trades weekends for the start date and keeps the course."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap gap-2">
          <button type="button" onClick={() => set(SPLIT)} className="tl-btn tl-btn-sm">
            Split the difference
          </button>
          <button type="button" onClick={() => set(TRADE)} className="tl-btn tl-btn-sm bg-butter">
            Trade across issues
          </button>
        </div>
        <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-3">
            {ISSUES.map((issue) => (
              <div key={issue.id} className="border-2 border-ink bg-paper p-2.5">
                <p className="tl-mono mb-1.5 text-[10.5px] font-semibold text-ink-2">{issue.label}</p>
                <Segmented<string>
                  label={issue.label}
                  value={pick[issue.id]}
                  onChange={(v) => set({ ...pick, [issue.id]: v })}
                  options={issue.options.map((o) => ({ value: o.label, label: o.label }))}
                />
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-3 border-2 border-ink bg-sheet p-3">
            <div className="grid grid-cols-2 gap-2">
              <div className="border-2 border-ink bg-butter p-2">
                <p className="tl-mono text-[9.5px] font-semibold text-ink">Candidate</p>
                <CountUp value={s.cand} start={inView} className="font-mono text-2xl font-bold text-ink" />
              </div>
              <div className="border-2 border-ink bg-sky p-2">
                <p className="tl-mono text-[9.5px] font-semibold text-ink">Manager</p>
                <CountUp value={s.mgr} start={inView} className="font-mono text-2xl font-bold text-ink" />
              </div>
            </div>
            <p className="tl-mono text-[10.5px] font-semibold text-ink-2">Joint total, out of a possible {BEST_JOINT}</p>
            <StackedBar
              start={inView}
              scaleMax={BEST_JOINT}
              format={pts}
              legendCols={1}
              segments={[
                { label: 'Candidate', value: s.cand, colorClass: 'bg-butter' },
                { label: 'Manager', value: s.mgr, colorClass: 'bg-sky' },
              ]}
            />
            <p className="font-mono text-3xl font-bold text-ink">
              <CountUp value={joint} start={inView} /> <span className="text-base text-ink-2">/ {BEST_JOINT}</span>
            </p>
            <span className={`tl-stamp self-start ${verdict.tone}`} style={stampStyle(live, 0.5, verdict.rot)}>
              {verdict.text}
            </span>
          </div>
        </div>
      </div>
    </Figure>
  )
}
