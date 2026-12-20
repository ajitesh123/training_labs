'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// role planner: three moments per role, each with a line to practice and a pass mark
// ------------------------------------------------------------------------------
type Role = 'sdr' | 'ae' | 'csm'

type Moment = { moment: string; line: string; pass: string }

const PLAN: Record<Role, { title: string; minutes: number; moments: Moment[] }> = {
  sdr: {
    title: 'SDR: earn the meeting',
    minutes: 30,
    moments: [
      {
        moment: 'First 20 seconds of a cold call',
        line: '“I’m calling because teams like yours usually lose a day a week to manual renewals. Is that true for you, or am I off?”',
        pass: 'States a reason for the call and asks a question before pitching.',
      },
      {
        moment: '“We already use a tool for that”',
        line: '“Makes sense. What would have to be true for you to look at a second option before your renewal?”',
        pass: 'Does not argue. Asks about timing or gaps instead.',
      },
      {
        moment: 'Booking the meeting',
        line: '“Could we take 25 minutes Thursday at 10 with you and whoever owns the renewal?”',
        pass: 'Proposes a day, a time and the second person.',
      },
    ],
  },
  ae: {
    title: 'AE: win the deal',
    minutes: 45,
    moments: [
      {
        moment: 'Discovery',
        line: '“What happens if this is not fixed by the end of the quarter?”',
        pass: 'Leaves with the pain in the buyer’s words and a date it matters by.',
      },
      {
        moment: 'Demo',
        line: '“You said approvals take three days. Here is that approval, start to finish.”',
        pass: 'Shows only screens tied to pains heard in discovery, in that order.',
      },
      {
        moment: 'Pricing and terms',
        line: '“I can do annual at that price if we sign this month. What would make that work on your side?”',
        pass: 'Trades every concession for something: term, timing or scope.',
      },
    ],
  },
  csm: {
    title: 'CSM or AM: keep and grow',
    minutes: 30,
    moments: [
      {
        moment: 'Kickoff after the signature',
        line: '“What has to be true at 90 days for you to call this a win?”',
        pass: 'Writes down one measurable goal and a check-in date.',
      },
      {
        moment: 'Renewal with low usage',
        line: '“Fourteen of forty seats are active. Before we talk numbers, what got in the way?”',
        pass: 'Names usage first and asks before offering a discount.',
      },
      {
        moment: 'Expansion',
        line: '“Your support team asked for the same reports. Should we bring them into the March review?”',
        pass: 'Ties the ask to a result the customer already got.',
      },
    ],
  },
}

export function RolePlanner() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [role, setRole] = useState<Role>('ae')
  const live = useReplay(inView, role)
  const p = PLAN[role]

  return (
    <Figure
      title="One week of practice, by role: three moments, a line to try, a pass mark"
      caption="Example lines and pass marks for a team selling a workflow tool. Swap in your own product and your own buyers’ words; the shape of each moment stays the same."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Role>
            label="Role"
            value={role}
            onChange={setRole}
            options={[
              { value: 'sdr', label: 'SDR' },
              { value: 'ae', label: 'AE' },
              { value: 'csm', label: 'CSM or AM' },
            ]}
          />
          <p className="tl-mono text-[11px] font-semibold text-ink-2">About {p.minutes} min a week</p>
        </div>
        <p className="mb-3 font-mono text-sm font-semibold uppercase text-ink">{p.title}</p>
        <ol className="space-y-3">
          {p.moments.map((m, i) => (
            <li
              key={m.moment}
              className={`grid gap-2 border-2 border-ink bg-paper p-3 sm:grid-cols-[9rem_1fr] ${live ? 'blog-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${i * 220}ms` }}
            >
              <p className="tl-mono text-[10.5px] font-semibold leading-snug text-ink">
                {i + 1}. {m.moment}
              </p>
              <div className="space-y-2">
                <p className="text-[14px] leading-snug text-ink" style={printStyle(live, 0.3 + i * 0.35)}>
                  {m.line}
                </p>
                <p className="flex items-start gap-2 text-[13px] leading-snug text-ink-2">
                  <span className="tl-mono shrink-0 border-2 border-ink bg-mint px-1 text-[9.5px] font-bold text-ink">Pass</span>
                  {m.pass}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <span className="tl-stamp mt-4 text-stamp-green" style={stampStyle(live, 1.6, '-3deg')}>
          Three reps each, every week
        </span>
      </div>
    </Figure>
  )
}
