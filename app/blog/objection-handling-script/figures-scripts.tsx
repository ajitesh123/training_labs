'use client'

import { type ReactNode, useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'
import { type ObjectionId, SCRIPTS } from './scripts'

// ------------------------------------------------------------------------------
// six scripts, played turn by turn, with both endings
// ------------------------------------------------------------------------------
type Branch = 'open' | 'again'

const TICK_MS = 950
const STEPS = 5

const MOVE_TAGS = [
  { key: 'agree', label: 'Agree', fill: 'bg-butter' },
  { key: 'reason', label: 'Reason', fill: 'bg-sky' },
  { key: 'question', label: 'Question', fill: 'bg-mint' },
] as const

export function ScriptPlayer() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [id, setId] = useState<ObjectionId>('not-interested')
  const [branch, setBranch] = useState<Branch>('open')
  const [run, setRun] = useState(0)
  const script = SCRIPTS.find((s) => s.id === id) ?? SCRIPTS[0]
  const step = useStepper(inView, STEPS, TICK_MS, `${id}-${branch}-${run}`)
  const end = branch === 'open' ? script.open : script.again
  const done = step >= STEPS

  return (
    <Figure
      title="Six objection handling scripts: pick an objection, then pick how the buyer answers"
      caption="Example scripts written for this post for one running example: a rep selling shift-scheduling software to operations managers at restaurant groups. Swap in your own buyer, problem and question. The six objections come from the dismissive, situational and existing-solution groups in Gong’s cold call study."
      source="Gong, We found the top objections across 300M cold calls (July 2024, updated November 2026)."
    >
      <div ref={ref}>
        <div className="mb-3">
          <Segmented<ObjectionId>
            label="Objection"
            value={id}
            onChange={setId}
            options={SCRIPTS.map((s) => ({ value: s.id, label: s.label }))}
          />
        </div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Branch>
            label="Buyer's second answer"
            value={branch}
            onChange={setBranch}
            options={[
              { value: 'open', label: 'They open up' },
              { value: 'again', label: 'They say no again' },
            ]}
          />
          <button type="button" className="tl-btn tl-btn-sm" onClick={() => setRun((r) => r + 1)}>
            Replay ↺
          </button>
        </div>

        <p className="tl-mono mb-3 border-2 border-dashed border-ink bg-paper px-3 py-2 text-[10.5px] text-ink">
          Usually means: <span className="normal-case tracking-normal">{script.meaning}</span>
        </p>

        <ol className="min-h-[380px] space-y-3 border-2 border-ink bg-paper p-3 sm:min-h-[330px] sm:p-4">
          <Turn on={step >= 1} who="Buyer" k={`${id}-${branch}-${run}-1`}>
            <p className="text-[15px] font-semibold text-ink">{script.objection}</p>
          </Turn>
          <Turn on={step >= 2} who="Rep" k={`${id}-${branch}-${run}-2`}>
            <div className="mb-1.5 flex flex-wrap justify-end gap-1">
              {MOVE_TAGS.map((t) => (
                <span key={t.key} className={`tl-mono border-[1.5px] border-ink px-1 text-[9px] font-semibold text-ink ${t.fill}`}>
                  {t.label}
                </span>
              ))}
            </div>
            <p className="text-[14.5px] leading-relaxed text-ink">
              <span className="box-decoration-clone bg-butter px-0.5">{script.agree}</span>{' '}
              <span className="box-decoration-clone bg-sky px-0.5">{script.reason}</span>{' '}
              <span className="box-decoration-clone bg-mint px-0.5">{script.question}</span>
            </p>
          </Turn>
          <Turn on={step >= 3} who="Buyer" k={`${id}-${branch}-${run}-3`}>
            <p className="text-[14.5px] text-ink">{end.buyer}</p>
          </Turn>
          <Turn on={step >= 4} who="Rep" k={`${id}-${branch}-${run}-4`}>
            <p className="text-[14.5px] leading-snug text-ink">{end.rep}</p>
          </Turn>
          <li className="flex justify-center pt-1">
            {done && (
              <span
                key={`${id}-${branch}-${run}-stamp`}
                className={`tl-stamp text-[12px] ${branch === 'open' ? 'text-stamp-green' : 'text-ink'}`}
                style={stampStyle(done, 0.1, branch === 'open' ? '-5deg' : '4deg')}
              >
                {branch === 'open' ? 'Next step asked for' : 'Ended politely, logged'}
              </span>
            )}
          </li>
        </ol>
      </div>
    </Figure>
  )
}

function Turn({ on, who, k, children }: { on: boolean; who: 'Buyer' | 'Rep'; k: string; children: ReactNode }) {
  const rep = who === 'Rep'
  if (!on) return null
  return (
    <li key={k} className={`blog-fade-up flex flex-col gap-1 ${rep ? 'items-end' : 'items-start'}`}>
      <span className="tl-mono text-[9.5px] text-ink-2">{who}</span>
      <div className={`max-w-[94%] border-2 border-ink px-3 py-2 sm:max-w-[86%] ${rep ? 'bg-sheet' : 'bg-paper'}`}>{children}</div>
    </li>
  )
}
