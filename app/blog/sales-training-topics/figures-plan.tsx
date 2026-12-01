'use client'

import { useState } from 'react'
import { Figure, Segmented, type Segment, StackedBar, useInView } from '@/components/blog/figures'
import { type Role, TAG_FILL, TOPICS } from './content'
import { stampStyle, useReplay } from './fx'

const byN = (n: number) => TOPICS.find((t) => t.n === n)!

// ------------------------------------------------------------------------------
// symptom picker: from what you see in the data to the topic to train
// ------------------------------------------------------------------------------
type Symptom = 'noshow' | 'stall' | 'discount' | 'talk' | 'renewal' | 'managers'

const SYMPTOMS: Record<Symptom, { label: string; look: string; topics: number[]; drill: string }> = {
  noshow: {
    label: 'No-shows',
    look: 'Meetings booked vs meetings held, by rep',
    topics: [14, 16, 9],
    drill: 'Role play the last two minutes of a cold call: confirm the time, the agenda and who else joins.',
  },
  stall: {
    label: 'Stalls after demo',
    look: 'Days in stage after the demo, and deals with no next step dated',
    topics: [18, 19, 24],
    drill: 'Replay one stalled deal’s discovery call and rewrite the three questions that were never asked.',
  },
  discount: {
    label: 'Early discounts',
    look: 'Discount on closed deals, and the stage when it was first offered',
    topics: [21, 23, 20],
    drill: 'Say the price to an AI or peer buyer who pushes back three times, without offering anything.',
  },
  talk: {
    label: 'Reps talk too much',
    look: 'Talk time on recorded discovery calls',
    topics: [6, 7, 18],
    drill: 'Ten-minute discovery with one rule: summarize before every new question.',
  },
  renewal: {
    label: 'Renewal surprises',
    look: 'Churned accounts with no warning in the 90 days before renewal',
    topics: [32, 27, 31],
    drill: 'Run a renewal call with a customer whose usage halved, and open with what changed.',
  },
  managers: {
    label: 'Managers rescue deals',
    look: 'How often the manager speaks on late-stage calls',
    topics: [33, 34, 36],
    drill: 'Manager runs a 1:1 on one recording, and does not touch the deal.',
  },
}

export function SymptomPicker() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [s, setS] = useState<Symptom>('stall')
  const live = useReplay(inView, s)
  const d = SYMPTOMS[s]

  return (
    <Figure
      title="Start from the symptom: what you see, where to look, what to train"
      caption="Our suggestions, mapped to the numbered topics in this post. Swap in your own symptoms; the point is that each topic earns its slot from something you can see in calls or the CRM."
    >
      <div ref={ref}>
        <Segmented<Symptom>
          label="Symptom"
          value={s}
          onChange={setS}
          options={(Object.keys(SYMPTOMS) as Symptom[]).map((k) => ({ value: k, label: SYMPTOMS[k].label }))}
        />
        <div className="mt-5 grid gap-3 md:grid-cols-[1fr_1.3fr]">
          <div className="border-2 border-dashed border-ink bg-paper p-4">
            <p className="tl-mono mb-1.5 text-[10.5px] font-semibold text-ink-2">Look for it in</p>
            <p className="text-[14.5px] leading-snug text-ink">{d.look}</p>
            <p className="tl-mono mb-1.5 mt-4 text-[10.5px] font-semibold text-ink-2">First drill</p>
            <p className="text-[14px] leading-snug text-ink">{d.drill}</p>
          </div>
          <div className="border-2 border-ink bg-sheet p-4 shadow-[5px_5px_0_var(--color-ink)]">
            <p className="tl-mono mb-3 text-[10.5px] font-semibold text-ink-2">Train these topics</p>
            <ol className="space-y-2">
              {d.topics.map((n, i) => {
                const t = byN(n)
                return (
                  <li
                    key={`${s}-${n}`}
                    className={`flex items-center gap-3 border-2 border-ink bg-paper px-2.5 py-2 ${live ? 'blog-fade-up' : 'opacity-0'}`}
                    style={{ animationDelay: `${0.15 + i * 0.2}s` }}
                  >
                    <span className={`tl-mono shrink-0 border-2 border-ink px-1.5 text-[11px] font-bold ${TAG_FILL[t.tag]}`}>{t.n}</span>
                    <span className="min-w-0 flex-1 text-[14px] leading-snug text-ink">{t.name}</span>
                    {i === 0 && (
                      <span className="tl-stamp shrink-0 px-1.5 py-0.5 text-[9px] text-stamp-green" style={stampStyle(live, 0.9, '-5deg')}>
                        Start here
                      </span>
                    )}
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// meeting plan: one 30-minute slot a week, 12 weeks per team
// ------------------------------------------------------------------------------
type Team = Exclude<Role, 'base'>
const REPLAY = 0

// 0 marks a replay week: rerun the topic that scored lowest so far.
const PLANS: Record<Team, number[]> = {
  sdr: [7, 10, 11, 14, 12, REPLAY, 15, 5, 13, 16, 9, REPLAY],
  ae: [17, 18, 19, 22, 21, REPLAY, 20, 23, 5, 24, 6, REPLAY],
  am: [26, 27, 30, 29, 28, REPLAY, 6, 7, 32, 31, 25, REPLAY],
  mgr: [33, 34, 36, 35, 39, REPLAY, 38, 37, 40, 34, 36, REPLAY],
}

const SESSION: Segment[] = [
  { label: 'Why it matters, with one call clip', value: 5, colorClass: 'bg-sky' },
  { label: 'Manager or top rep models it', value: 5, colorClass: 'bg-mint' },
  { label: 'Role play in pairs, swap roles', value: 15, colorClass: 'bg-butter' },
  { label: 'Each rep commits to one change', value: 5, colorClass: 'bg-peach' },
]

export function MeetingPlanFigure() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [team, setTeam] = useState<Team>('ae')
  const live = useReplay(inView, team)

  return (
    <Figure
      title="One 30-minute training slot a week: the session, and 12 weeks of topics"
      caption="Example plan. Weeks marked Replay rerun whichever topic scored lowest in the weeks before; skipping that step is how teams cover everything and improve nothing."
    >
      <div ref={ref}>
        <p className="tl-mono mb-2 text-[10.5px] font-semibold text-ink-2">Inside each session, minutes</p>
        <StackedBar segments={SESSION} start={inView} format={(n) => `${n} min`} />
        <div className="mb-4 mt-7 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Team>
            label="Team"
            value={team}
            onChange={setTeam}
            options={[
              { value: 'sdr', label: 'SDRs' },
              { value: 'ae', label: 'AEs' },
              { value: 'am', label: 'Account managers' },
              { value: 'mgr', label: 'Managers' },
            ]}
          />
        </div>
        <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {PLANS[team].map((n, i) => {
            const t = n === REPLAY ? null : byN(n)
            return (
              <li
                key={`${team}-${i}`}
                className={`flex min-h-[64px] flex-col justify-between border-2 border-ink p-2 ${t ? TAG_FILL[t.tag] : 'bg-sheet'} ${
                  live ? 'blog-fade-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <span className="tl-mono text-[9.5px] text-ink-2">Week {i + 1}</span>
                {t ? (
                  <span className="text-[13px] font-medium leading-tight text-ink">
                    <span className="font-mono font-bold">{t.n}</span> {t.name}
                  </span>
                ) : (
                  <span className="tl-stamp self-start px-1.5 py-0.5 text-[10px] text-stamp-red" style={stampStyle(live, 1.2, '-4deg')}>
                    Replay lowest
                  </span>
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </Figure>
  )
}
