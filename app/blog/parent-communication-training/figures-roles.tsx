'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// who answers what: five questions parents ask anyone, answered by role
// ------------------------------------------------------------------------------
type Role = 'office' | 'teacher' | 'aide' | 'admin'
type Verdict = 'answer' | 'pass' | 'today'

const CHIP: Record<Verdict, { label: string; fill: string }> = {
  answer: { label: 'Answer', fill: 'bg-mint' },
  pass: { label: 'Pass it on', fill: 'bg-butter' },
  today: { label: 'Pass on today', fill: 'bg-peach' },
}

const QUESTIONS = [
  'What time is early dismissal on Friday?',
  'Why did she get a C in science?',
  'Who hit my son, and what happened to that kid?',
  'The bus was twenty minutes late again.',
  'He says he is scared to come to school.',
] as const

const REPLIES: Record<Role, [Verdict, string][]> = {
  office: [
    ['answer', '“1:15 on Friday. Buses run as normal.”'],
    ['pass', '“Ms. Ortiz can answer that. She’ll call you by 4 tomorrow.”'],
    ['today', '“I’m sorry he was hurt. Mr. Reed handles this and will call you today.”'],
    ['answer', '“I’ll check with transportation and call you back by 10.”'],
    ['today', '“Thank you for telling me. I’m getting our counselor now.”'],
  ],
  teacher: [
    ['answer', '“1:15. It’s on the class page too.”'],
    ['answer', '“Two labs are missing. Here’s how she can make them up.”'],
    ['today', '“I can tell you how he is. Mr. Reed will call today about next steps.”'],
    ['pass', '“The office tracks the buses. I’ll send them your note.”'],
    ['today', '“Tell me what he said. I’m bringing in the counselor today.”'],
  ],
  aide: [
    ['pass', '“The office has the exact time. Here’s the number.”'],
    ['pass', '“That’s one for Ms. Ortiz. I’ll tell her you asked.”'],
    ['today', '“I can’t discuss other students. Mr. Reed will call you today.”'],
    ['pass', '“I’ll let the office know, and they’ll call you.”'],
    ['today', '“I’m glad you told me. I’m telling the counselor before I leave.”'],
  ],
  admin: [
    ['answer', '“1:15, and thank you for checking.”'],
    ['pass', '“Ms. Ortiz knows her work best. I’ll set up that call today.”'],
    ['answer', '“I can talk about your son and our plan for him. I can’t discuss the other student.”'],
    ['answer', '“That’s twice this week. I’ll call transportation and update you Friday.”'],
    ['answer', '“Can you come in tomorrow at 8? Here’s what we’ll do before then.”'],
  ],
}

const ROLE_LABELS: Record<Role, string> = {
  office: 'Front office',
  teacher: 'Teacher',
  aide: 'Aide, driver, coach',
  admin: 'Administrator',
}

export function RoleMap() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [role, setRole] = useState<Role>('office')
  const live = useReplay(inView, role)
  const rows = REPLIES[role]
  const count = (v: Verdict) => rows.filter(([x]) => x === v).length

  return (
    <Figure
      title="Five questions parents ask whoever is nearest: pick a role, see the line"
      caption="Example lines and names. Replace them with your own school’s people, times and numbers, then print one version per role. Your district decides who owns each question; the point is that everyone knows."
    >
      <div ref={ref}>
        <Segmented<Role>
          label="Role"
          value={role}
          onChange={setRole}
          options={(Object.keys(ROLE_LABELS) as Role[]).map((r) => ({ value: r, label: ROLE_LABELS[r] }))}
        />
        <div className="mt-4 flex flex-wrap gap-2">
          {(Object.keys(CHIP) as Verdict[]).map((v) => (
            <span key={v} className={`tl-mono border-2 border-ink px-2 py-0.5 text-[10.5px] font-bold text-ink ${CHIP[v].fill}`}>
              {CHIP[v].label}: {count(v)}
            </span>
          ))}
        </div>
        <ul className="mt-4 space-y-2.5">
          {QUESTIONS.map((q, i) => {
            const [verdict, line] = rows[i]
            return (
              <li key={q} className="grid gap-x-4 gap-y-1.5 border-2 border-ink bg-paper p-3 sm:grid-cols-[1fr_8.5rem]">
                <div>
                  <p className="text-[13.5px] font-semibold leading-snug text-ink">{q}</p>
                  <p className="mt-1 min-h-[2.4rem] text-[13.5px] leading-snug text-ink-2 sm:min-h-0" style={printStyle(live, 0.2 + i * 0.22)}>
                    {line}
                  </p>
                </div>
                <span
                  className={`tl-mono self-start justify-self-start border-2 border-ink px-2 py-1 text-[10px] font-bold text-ink transition-all duration-300 sm:justify-self-end ${CHIP[verdict].fill} ${
                    live ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0'
                  }`}
                  style={{ transitionDelay: `${i * 140}ms` }}
                >
                  {CHIP[verdict].label}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </Figure>
  )
}
