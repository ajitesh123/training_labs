'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useReplay, useStepper } from './fx'

// ------------------------------------------------------------------------------
// role play scorer: a scenario, the coworker's hidden card, and the marks an opening earns
// ------------------------------------------------------------------------------
type Key = 'talks' | 'handoff' | 'credit' | 'error' | 'senior' | 'praise'
type Scene = { label: string; situation: string; hidden: string; weak: string; strong: string; marks?: string[] }

const MARKS = ['Asked first', 'One moment', 'Effect on you or the work', 'A request, not an order', 'Asked their view']

const SCENES: Record<Key, Scene> = {
  talks: {
    label: 'Talks over you',
    situation: 'In the roadmap review, Jordan cut you off twice while you explained the migration.',
    hidden: 'Jordan thinks they were keeping the meeting on time and has not noticed.',
    weak: '“You always interrupt me. It’s rude.”',
    strong: '“Can I mention something from the roadmap review? I got cut off twice on the migration, and we decided before I raised the risk. Next time, could you let me finish the point? Does that seem fair?”',
  },
  handoff: {
    label: 'Late handoffs',
    situation: 'Sam’s tickets keep reaching you without steps to reproduce the bug.',
    hidden: 'Sam’s lead told them to close tickets faster this month.',
    weak: '“Can you just do your job properly?”',
    strong: '“Got a minute about handoffs? Ticket 482 came without repro steps, and I lost an hour finding them. Could you add them before you assign? Is something making that hard?”',
  },
  credit: {
    label: 'Took credit',
    situation: 'In the leadership update, Alex called the dashboard you built together “my project”.',
    hidden: 'Alex believes they said “we” and will be embarrassed.',
    weak: '“I can’t believe you took credit for my work.”',
    strong: '“Can I raise something from Thursday’s update? The dashboard came across as your project. We built it together, and I’d like leadership to know that. Can we agree how we present shared work from now on?”',
  },
  error: {
    label: 'Error before a call',
    situation: 'Twenty minutes before a client call, you spot a wrong total on Mia’s slide.',
    hidden: 'Mia is nervous and rehearsing; she would hate to find out in front of the client.',
    weak: 'Say nothing and hope the client doesn’t notice.',
    strong: '“Thirty seconds before the call? Slide 6 shows last quarter’s total, not this quarter’s, and the client will compare it with the invoice. Want me to fix it while you keep rehearsing?”',
  },
  senior: {
    label: 'Senior peer',
    situation: 'Raj, a more senior peer, answered your pricing idea in the team channel with “not now”.',
    hidden: 'Raj is overloaded and answers everything in three words. He liked the idea.',
    weak: 'Complain about Raj to two other colleagues.',
    strong: '“Raj, have you got five minutes this week? My pricing idea got a ‘not now’ in the channel, and I dropped it. I’m not sure that’s what you meant. Would you tell me what would make it worth a look?”',
  },
  praise: {
    label: 'Praise',
    situation: 'Lee covered your customer call on Monday while you were off sick.',
    hidden: 'Lee wonders if anyone noticed the extra work.',
    weak: '“Thanks for everything!”',
    strong: '“Lee, thank you for taking the Acme call on Monday. You’d read my notes, so they didn’t have to explain their renewal again. I owe you one, and I’ll copy how you prepped.”',
    marks: ['Said it soon', 'One moment', 'Effect on you or the work', 'What to keep doing'],
  },
}

type Take = 'weak' | 'strong'

export function RolePlayScorer() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [key, setKey] = useState<Key>('talks')
  const [take, setTake] = useState<Take>('weak')
  const s = SCENES[key]
  const marks = s.marks ?? MARKS
  const live = useReplay(inView, `${key}-${take}`)
  const step = useStepper(inView, marks.length, 450, `${key}-${take}`)
  const pass = take === 'strong'
  const score = pass ? Math.min(step, marks.length) : 0

  return (
    <Figure
      title="Score an opening line against the pass marks"
      caption="Example scenarios with made-up names. The person playing the coworker reads the hidden card; the observer marks each line as it is said."
    >
      <div ref={ref}>
        <Segmented<Key>
          label="Pick a scenario"
          value={key}
          onChange={setKey}
          options={(Object.keys(SCENES) as Key[]).map((k) => ({ value: k, label: SCENES[k].label }))}
        />
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <p className="border-2 border-ink bg-paper p-3 text-[14px] leading-snug text-ink">
            <span className="tl-mono mb-1 block text-[10px] font-bold text-ink-2">Situation</span>
            {s.situation}
          </p>
          <p className="border-2 border-dashed border-ink bg-peach/50 p-3 text-[14px] leading-snug text-ink">
            <span className="tl-mono mb-1 block text-[10px] font-bold text-ink-2">Coworker’s hidden card</span>
            {s.hidden}
          </p>
        </div>
        <div className="mt-4">
          <Segmented<Take>
            label="Which opening"
            value={take}
            onChange={setTake}
            options={[
              { value: 'weak', label: 'Weak opening' },
              { value: 'strong', label: 'Strong opening' },
            ]}
          />
        </div>
        <p
          key={`${key}-${take}`}
          className="tl-line mt-3 border-2 border-ink bg-sky-soft p-3 text-[14.5px] font-semibold leading-snug text-ink"
          style={printStyle(live, 0.1)}
        >
          {take === 'weak' ? s.weak : s.strong}
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_120px]">
          <ul className="space-y-1.5">
            {marks.map((m, i) => (
              <li key={`${key}-${take}-${m}`} className="flex items-center justify-between gap-2 border-b border-ink/15 pb-1.5 text-[13.5px]">
                <span className="text-ink">{m}</span>
                <span
                  className={`tl-stamp ${pass ? 'text-stamp-green' : 'text-stamp-red'}`}
                  style={stampStyle(step > i, 0.05, i % 2 ? '4deg' : '-4deg')}
                >
                  {pass ? 'Yes' : 'No'}
                </span>
              </li>
            ))}
          </ul>
          <div className={`flex flex-col justify-center border-2 border-ink p-3 ${pass ? 'bg-mint' : 'bg-peach'}`}>
            <span className="tl-mono text-[10.5px] font-semibold text-ink-2">Marks</span>
            <span className="font-mono text-3xl font-bold tabular-nums text-ink">
              {score}/{marks.length}
            </span>
          </div>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// escalation ladder: the rungs for a work habit, and why conduct skips them
// ------------------------------------------------------------------------------
type Kind = 'habit' | 'conduct'

// Each rung sits a step further right on wider screens, so the list reads as a climb.
const STAIR = ['sm:mr-16', 'sm:ml-4 sm:mr-12', 'sm:ml-8 sm:mr-8', 'sm:ml-12 sm:mr-4', 'sm:ml-16']

const RUNGS = [
  { title: 'Talk privately', text: 'Within a day or two, in person or on a call. The five moves.' },
  { title: 'Second talk, name the pattern', text: '“That’s the third handoff without steps since we spoke.” Agree a date to check in.' },
  { title: 'Write down what you agreed', text: 'A two-line note after the talk: what, by when. Neutral wording.' },
  { title: 'Say you will raise it', text: '“If it happens again, I’ll bring it to Priya so we can fix the process.”' },
  { title: 'Go to your manager', text: 'Dates, effects and what you have tried. A work problem, not a verdict on a person.' },
]

export function EscalationLadder() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [kind, setKind] = useState<Kind>('habit')
  const step = useStepper(inView, RUNGS.length, 700, kind)
  const conduct = kind === 'conduct'

  return (
    <Figure
      title="When nothing changes: climb one rung at a time"
      caption="Example ladder for a peer with no authority over each other. Harassment, discrimination, safety risks and anything illegal skip straight to the top."
    >
      <div ref={ref}>
        <Segmented<Kind>
          label="What kind of problem"
          value={kind}
          onChange={setKind}
          options={[
            { value: 'habit', label: 'Work habit' },
            { value: 'conduct', label: 'Conduct or safety' },
          ]}
        />
        <ol className="mt-4 flex flex-col-reverse gap-2">
          {RUNGS.map((r, i) => {
            const on = step > i
            const skipped = conduct && i < RUNGS.length - 1
            const top = i === RUNGS.length - 1
            return (
              <li
                key={`${kind}-${r.title}`}
                className={`grid items-center gap-2 border-2 border-ink p-2.5 transition-[background-color,opacity] duration-300 sm:grid-cols-[34px_minmax(0,1fr)_96px] ${STAIR[i]} ${
                  skipped ? 'bg-paper opacity-45' : on ? (top ? 'bg-butter' : 'bg-sheet') : 'bg-paper'
                }`}
              >
                <span className="tl-mono hidden text-[13px] font-bold text-ink sm:block">{i + 1}</span>
                <div>
                  <p className="text-[14px] font-semibold text-ink">
                    <span className="tl-mono mr-1.5 text-[12px] sm:hidden">{i + 1}.</span>
                    {top && conduct ? 'Manager or HR, the same day' : r.title}
                  </p>
                  <p className="text-[13px] leading-snug text-ink-2">
                    {top && conduct ? 'Write down what happened and when. You do not need to raise it with them first.' : r.text}
                  </p>
                </div>
                <span
                  className={`tl-stamp justify-self-start ${skipped ? 'text-stamp-red' : 'text-stamp-green'}`}
                  style={stampStyle(on, 0.2, i % 2 ? '4deg' : '-5deg')}
                >
                  {skipped ? 'Skip' : top ? 'Top' : 'Step'}
                </span>
              </li>
            )
          })}
        </ol>
      </div>
    </Figure>
  )
}
