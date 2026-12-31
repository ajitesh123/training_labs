'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useReplay, useStepper } from './fx'

// ------------------------------------------------------------------------------
// the stages: what each one checks, the line you will hear, and what ends it
// ------------------------------------------------------------------------------
type Stage = { short: string; name: string; checks: string; hear: string; ends: string }

const STAGES: Stage[] = [
  { short: 'Screen', name: 'Recruiter screen', checks: 'Why this field, location and travel, the pay range', hear: '“Why medical device sales, and why now?”', ends: 'A vague why, or a pay ask far outside the range' },
  { short: 'Manager', name: 'Hiring manager', checks: 'Proof you sell, and that you take coaching', hear: '“Walk me through your best result. What was the number?”', ends: 'Stories with no numbers in them' },
  { short: 'Field ride', name: 'Field ride with a rep', checks: 'How you act around customers and staff', hear: '“So, what did you notice today?”', ends: 'Talking over the rep, or ignoring a hospital’s access rules' },
  { short: 'Panel', name: 'Panel and role play', checks: 'Whether you can sell and plan', hear: '“I’m a surgeon who uses the competitor. Go.”', ends: 'Pitching features before asking a single question' },
  { short: 'Final', name: 'Final round and checks', checks: 'Fit, references, and nothing that keeps you out of accounts', hear: '“Is there anything in a background check we should know about?”', ends: 'A credentialing problem you did not mention first' },
]

export function StageMap() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const walked = useStepper(inView, STAGES.length, 450, 'walk')
  const [picked, setPicked] = useState<number | null>(null)
  const active = picked ?? Math.max(walked - 1, 0)
  const s = STAGES[active]
  const live = useReplay(inView, String(active))

  return (
    <Figure
      title="Five stages, each one a filter. Tap a stage to see what it checks"
      caption="A common order, not every company’s: some add an assessment or skip the field ride, and The Lobby Network counts four to six stages. The lines in quotes are examples written for this guide."
      source="The Lobby Network (August 2026); MedSalesBoard (December 2026); Medical Sales College, applicant figure (2026)."
    >
      <div ref={ref}>
        <p className="mb-4 text-[13px] text-ink-2">
          Most openings draw <span className="font-mono font-bold text-ink">200 to 300</span> applicants, by Medical Sales College’s
          count. Each stage below is where some of them stop.
        </p>
        <div className="relative">
          <div className="absolute left-0 right-0 top-[22px] h-0.5 bg-ink/20" aria-hidden />
          <div
            className="absolute left-0 top-[22px] h-0.5 bg-ink transition-[width] duration-500 ease-out motion-reduce:transition-none"
            style={{ width: `${(Math.max(walked - 1, 0) / (STAGES.length - 1)) * 100}%` }}
            aria-hidden
          />
          <div className="relative grid grid-cols-5 gap-1">
            {STAGES.map((st, i) => {
              const reached = walked > i
              const isActive = active === i && reached
              return (
                <button
                  key={st.short}
                  type="button"
                  onClick={() => setPicked(i)}
                  aria-pressed={isActive}
                  className="flex cursor-pointer flex-col items-center gap-1.5 text-center"
                >
                  <span
                    className={`flex h-11 w-11 items-center justify-center border-2 border-ink font-mono text-sm font-bold text-ink transition-all duration-300 ${
                      isActive ? 'bg-butter shadow-[4px_4px_0_var(--color-ink)]' : reached ? 'bg-sky' : 'bg-sheet'
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="tl-mono text-[9px] leading-tight text-ink sm:text-[10.5px]">{st.short}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div key={active} className="blog-fade-up mt-5 border-2 border-ink bg-sheet">
          <p className="border-b-2 border-ink bg-paper px-3 py-1.5 text-[14px] font-semibold text-ink">{s.name}</p>
          <dl className="divide-y divide-ink/15 text-[13px] leading-snug">
            {[
              ['Checks', s.checks],
              ['You might hear', s.hear],
              ['What ends it', s.ends],
            ].map(([k, v], i) => (
              <div key={k} className="grid grid-cols-[104px_minmax(0,1fr)] gap-2 px-3 py-2">
                <dt className="tl-mono text-[10px] font-bold text-ink-2">{k}</dt>
                <dd className={i === 2 ? 'text-stamp-red' : 'text-ink'}>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="px-3 pb-3">
            <span className="tl-stamp text-stamp-green" style={stampStyle(live, 0.3, '-3deg')}>
              Stage {active + 1} of {STAGES.length}
            </span>
          </div>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// the field ride: what the rep tells the manager about two candidates
// ------------------------------------------------------------------------------
type Who = 'a' | 'b'
type RideRow = { item: string; a: string; b: string; bOk: boolean }

const RIDE: RideRow[] = [
  { item: 'Arrived early, dressed as advised', a: 'In the lot at 6:40 for a 7:00 start', b: 'On time, in the suit the rep said to skip', bOk: true },
  { item: 'Followed every access rule', a: 'Checked in and wore the badge at both hospitals', b: 'Walked toward the core lab without a badge', bOk: false },
  { item: 'Quiet in front of customers', a: 'Took notes, spoke when introduced', b: 'Asked the surgeon a question mid-conversation', bOk: false },
  { item: 'Asked good questions between stops', a: '“How do you plan the week around add-on cases?”', b: '“What’s the commission like?”', bOk: false },
  { item: 'Kind to front desk and staff', a: 'Thanked the scheduler by name', b: 'Polite throughout', bOk: true },
  { item: 'Thank-you note the same day', a: 'Sent at 7 p.m., with one thing learned', b: 'None', bOk: false },
]

export function FieldRideCard() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [who, setWho] = useState<Who>('a')
  const step = useStepper(inView, RIDE.length, 420, who)
  const verdictOk = who === 'a'

  return (
    <Figure
      title="What the rep tells the manager after your field ride"
      caption="Two made-up candidates on the same ride. The six items come from what candidate guides tell you to watch on a ride; the rep’s view is often asked for afterwards."
      source="CourseCareers (November 2026); The Lobby Network (August 2026); Vonvo (read December 2026)."
    >
      <div ref={ref}>
        <Segmented<Who>
          label="Candidate"
          value={who}
          onChange={setWho}
          options={[
            { value: 'a', label: 'Candidate A' },
            { value: 'b', label: 'Candidate B' },
          ]}
        />
        <div className="mt-4 border-2 border-ink bg-sheet">
          {RIDE.map((r, i) => {
            const on = step > i
            const ok = who === 'a' || r.bOk
            return (
              <div
                key={`${who}-${r.item}`}
                className="grid grid-cols-[minmax(0,1fr)_64px] items-center gap-2 border-b border-ink/20 px-3 py-2 last:border-b-0 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)_70px]"
              >
                <p className="text-[13px] font-semibold leading-snug text-ink">{r.item}</p>
                <p
                  className={`col-span-2 row-start-2 text-[12.5px] leading-snug text-ink-2 transition-opacity duration-300 sm:col-span-1 sm:row-start-auto ${
                    on ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {who === 'a' ? r.a : r.b}
                </p>
                <span
                  className={`tl-stamp col-start-2 row-start-1 justify-self-end px-1.5 py-1 text-[10px] sm:col-start-3 ${ok ? 'text-stamp-green' : 'text-stamp-red'}`}
                  style={stampStyle(on, 0.15, i % 2 ? '4deg' : '-4deg')}
                >
                  {ok ? 'Yes' : 'Flag'}
                </span>
              </div>
            )
          })}
        </div>
        <span
          key={`${who}-verdict`}
          className={`tl-stamp mt-4 ${verdictOk ? 'text-stamp-green' : 'text-stamp-red'}`}
          style={stampStyle(step >= RIDE.length, 0.4, '-5deg')}
        >
          {verdictOk ? 'Rep says: bring them back' : 'Rep says: not yet'}
        </span>
      </div>
    </Figure>
  )
}
