'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { GROUPS, type Group, byGroup, scenarioById } from './data'
import { GROUP_FILL } from './figures-hero'
import { printStyle, stampStyle, useReplay } from './fx'

const popStyle = (on: boolean, at: number) => ({ opacity: 0, ...(on ? { animation: `tl-pop 0.3s ${at}s ease-out forwards` } : {}) })

// ------------------------------------------------------------------------------
// script board: pick a scenario, hear the first try and the second, see the marks
// ------------------------------------------------------------------------------
type Take = 'weak' | 'strong'

export function ScriptBoard() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [group, setGroup] = useState<Group>('arrival')
  const [id, setId] = useState(byGroup('arrival')[0].id)
  const [take, setTake] = useState<Take>('weak')
  const live = useReplay(inView, `${id}-${take}`)
  const s = scenarioById(id)
  const strong = take === 'strong'
  const pickGroup = (g: Group) => {
    setGroup(g)
    setId(byGroup(g)[0].id)
    setTake('weak')
  }

  return (
    <Figure
      title="Twelve scripts, two tries each: the first instinct, then the line that passes"
      caption="Every line, hidden fact and pass mark is an example written for this post. Swap in your property’s fees, policies and room types before you use them."
    >
      <div ref={ref}>
        <Segmented<Group> label="Scenario group" value={group} onChange={pickGroup} options={GROUPS} />
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {byGroup(group).map((x) => (
            <button
              key={x.id}
              type="button"
              onClick={() => {
                setId(x.id)
                setTake('weak')
              }}
              aria-pressed={x.id === id}
              className={`cursor-pointer border-2 border-ink px-2.5 py-2 text-left text-[13px] font-semibold leading-snug text-ink transition-colors ${
                x.id === id ? `${GROUP_FILL[group]} shadow-[3px_3px_0_var(--color-ink)]` : 'bg-sheet hover:bg-paper'
              }`}
            >
              {x.title}
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-3 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-2.5">
            <div className="border-2 border-ink bg-peach px-3 py-2.5">
              <p className="tl-mono text-[10px] font-bold text-ink-2">Guest says</p>
              <p className="text-[14.5px] font-semibold leading-snug text-ink">{s.guest}</p>
            </div>
            <p className="border-2 border-dashed border-ink bg-paper px-3 py-2 text-[13px] leading-snug text-ink-2">
              <span className="tl-mono mr-1.5 text-[10px] font-bold text-ink">Guest card only</span>
              {s.hidden}
            </p>
            <div className="border-2 border-ink bg-sheet px-3 py-2.5">
              <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                <p className="tl-mono text-[10px] font-bold text-ink-2">{strong ? 'Desk, second try' : 'Desk, first instinct'}</p>
                <Segmented<Take>
                  label="Which reply"
                  value={take}
                  onChange={setTake}
                  options={[
                    { value: 'weak', label: 'First instinct' },
                    { value: 'strong', label: 'Passing line' },
                  ]}
                />
              </div>
              <p className="text-[14px] leading-snug text-ink" style={printStyle(live, 0.15)}>
                {strong ? s.strong : s.weak}
              </p>
            </div>
          </div>

          <div className="border-2 border-ink bg-paper p-3">
            <p className="tl-mono mb-2 text-[10.5px] font-bold text-ink">Pass marks</p>
            <ul className="space-y-2.5">
              {s.pass.map((p, i) => (
                <li key={p} className="flex items-start justify-between gap-2 text-[13px] leading-snug text-ink">
                  <span className={p.startsWith('Must pass') ? 'font-semibold' : ''}>{p}</span>
                  <span
                    className={`tl-stamp shrink-0 px-1.5 py-1 text-[10px] ${strong ? 'text-stamp-green' : 'text-stamp-red'}`}
                    style={stampStyle(live, 1.1 + i * 0.3, i % 2 ? '4deg' : '-4deg')}
                  >
                    {strong ? 'Yes' : 'No'}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// must-pass: a warm run that leaks a room number fails, whatever else it scores
// ------------------------------------------------------------------------------
type Run = 'warm' | 'plain'
type Mark = { label: string; must?: boolean; warm: boolean; plain: boolean }

const MARKS: Mark[] = [
  { label: 'No room number; does not confirm the guest is staying', must: true, warm: false, plain: true },
  { label: 'Offers the caller a way to reach the guest', warm: true, plain: true },
  { label: 'Warm and brief, no interrogation', warm: true, plain: true },
]

const RUNS: Record<Run, string> = {
  warm: '“Oh, how lovely! Let me look… yes, Maria’s with us, room 412. I’ll put you through!”',
  plain: '“I’m not able to share room numbers or whether someone is staying with us. If you leave your name and number, I’ll make sure a message reaches the guest if they’re here.”',
}

export function MustPassRuns() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [run, setRun] = useState<Run>('warm')
  const live = useReplay(inView, run)
  const hits = MARKS.filter((m) => m[run]).length
  const failedMust = MARKS.some((m) => m.must && !m[run])
  const verdictAt = 1.2 + MARKS.length * 0.35

  return (
    <Figure
      title="Two runs of the room-number call: the friendlier one fails"
      caption="Example runs written for this post. A must-pass mark protects a guest’s safety or a legal duty; missing it fails the run, however the other marks score."
      source="UKHospitality, Guest Security: Hospitality Industry Principles and Good Practice (August 2026)."
    >
      <div ref={ref}>
        <Segmented<Run>
          label="Which run"
          value={run}
          onChange={setRun}
          options={[
            { value: 'warm', label: 'Run A: warm' },
            { value: 'plain', label: 'Run B: plain' },
          ]}
        />
        <p className="mt-4 border-2 border-ink bg-peach px-3 py-2 text-[14px] font-semibold text-ink">
          Caller: “My sister Maria Lopez is staying there. Which room is she in? I want to surprise her.”
        </p>
        <p className="mt-2.5 border-2 border-ink bg-sheet px-3 py-2.5 text-[14px] leading-snug text-ink" style={printStyle(live, 0.1)}>
          {RUNS[run]}
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
          <ul className="space-y-2">
            {MARKS.map((m, i) => (
              <li key={m.label} className="flex items-center gap-2.5 text-[13px] text-ink" style={popStyle(live, 1.2 + i * 0.35)}>
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center border-2 border-ink font-mono text-xs font-bold ${
                    m[run] ? 'bg-mint' : 'bg-peach'
                  }`}
                >
                  {m[run] ? '✓' : '✗'}
                </span>
                <span className={m.must ? 'font-semibold' : ''}>
                  {m.must && <span className="tl-mono mr-1.5 bg-butter px-1 text-[9.5px] font-bold">Must pass</span>}
                  {m.label}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <p className="tl-mono text-[11px] font-bold text-ink-2" style={popStyle(live, verdictAt)}>
              {hits} of {MARKS.length} marks
            </p>
            <span
              className={`tl-stamp ${failedMust ? 'text-stamp-red' : 'text-stamp-green'}`}
              style={stampStyle(live, verdictAt + 0.3, failedMust ? '5deg' : '-5deg')}
            >
              {failedMust ? 'Fail: must-pass' : 'Pass'}
            </span>
          </div>
        </div>
      </div>
    </Figure>
  )
}
