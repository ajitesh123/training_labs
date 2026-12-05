'use client'

import { useState } from 'react'
import { CountUp, Figure, useInView } from '@/components/blog/figures'
import { printStyle } from './fx'

// ------------------------------------------------------------------------------
// what consumers complained about in 2025, and the call skill behind each
// ------------------------------------------------------------------------------
type Issue = { label: string; share: number; skill: string; line: string }

// Shares of the 283,207 debt collection complaints in the CFPB public database for 2025.
const ISSUES: Issue[] = [
  {
    label: 'Attempts to collect debt not owed',
    share: 40.8,
    skill: 'Handle a dispute without pushing for payment',
    line: '“Thanks for telling me. I’ll record that you dispute this. The notice we sent explains how to dispute it in writing and the date to do it by. Would you like me to resend it?”',
  },
  {
    label: 'Written notification about debt',
    share: 22.6,
    skill: 'Explain the validation notice in plain words',
    line: '“That letter lists who the debt is owed to, the amount, and your right to dispute it. Let’s go through it together so you know what each line means.”',
  },
  {
    label: 'Took or threatened negative or legal action',
    share: 17.2,
    skill: 'State next steps accurately, never as a threat',
    line: '“I can only tell you what is actually planned for this account. Right now that is another letter on the 20th. Nothing else has been decided.”',
  },
  {
    label: 'False statements or representation',
    share: 13.6,
    skill: 'Say only what the account record shows',
    line: '“Let me read you the breakdown: what the original account was, and anything added since. If something looks wrong, I’ll note it.”',
  },
  {
    label: 'Communication tactics',
    share: 3.4,
    skill: 'Respect time, frequency and tone',
    line: '“Is this a bad time? When is a better time to reach you, and is this the best number?”',
  },
  {
    label: 'Electronic communications',
    share: 1.5,
    skill: 'Honor a request to drop a channel',
    line: '“Understood, no more texts. Would phone or mail work better for you?”',
  },
  {
    label: 'Threatened to contact someone or share information',
    share: 0.9,
    skill: 'Say nothing about the debt to a third party',
    line: '“I’m trying to reach Jordan Lee. Is there a good time to call back?”',
  },
]

export function ComplaintSkillMap() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [open, setOpen] = useState(0)
  const pick = ISSUES[open]

  return (
    <Figure
      title="What consumers complained about in 2025, and the skill an agent can practice for each"
      caption="Tap a bar to see the call moment behind it. Shares are from the 283,207 debt collection complaints in the CFPB public database for 2025. A complaint is an allegation, not a finding. The practice lines are examples written for this post, not legal advice."
      source="Answered analysis of the CFPB Consumer Complaint Database (July 2026)."
    >
      <div ref={ref} className="grid gap-5 lg:grid-cols-[1.25fr_1fr]">
        <div className="space-y-2">
          {ISSUES.map((it, i) => {
            const on = open === i
            return (
              <button
                key={it.label}
                type="button"
                onClick={() => setOpen(i)}
                aria-pressed={on}
                className="group block w-full cursor-pointer text-left"
              >
                <span className="mb-1 flex items-baseline justify-between gap-3 text-[13px]">
                  <span className={`leading-snug ${on ? 'font-semibold text-ink' : 'text-ink-2 group-hover:text-ink'}`}>{it.label}</span>
                  <CountUp value={it.share} start={inView} format={(n) => `${n.toFixed(1)}%`} className="font-mono text-[13px] font-semibold text-ink" />
                </span>
                <span className="block h-5 border-2 border-ink bg-paper">
                  <span
                    className={`block h-full border-r-2 border-ink transition-[width] duration-1000 ease-out motion-reduce:transition-none ${on ? 'bg-butter' : 'bg-sky'}`}
                    style={{ width: inView ? `${Math.max((it.share / 45) * 100, 2)}%` : '0%', transitionDelay: `${i * 90}ms` }}
                  />
                </span>
              </button>
            )
          })}
        </div>
        <div className="flex flex-col border-2 border-ink bg-paper p-4 shadow-[5px_5px_0_var(--color-ink)]">
          <p className="tl-mono mb-2 text-[10.5px] text-ink-2">Skill to practice</p>
          <p className="mb-4 text-[15px] font-semibold leading-snug text-ink">{pick.skill}</p>
          <p className="tl-mono mb-2 text-[10.5px] text-ink-2">What it can sound like</p>
          <p key={open} className="text-[15px] leading-relaxed text-ink motion-reduce:![clip-path:none]" style={printStyle(inView, 0.1)}>
            {pick.line}
          </p>
        </div>
      </div>
    </Figure>
  )
}
