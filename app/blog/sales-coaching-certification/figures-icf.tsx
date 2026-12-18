'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle } from './fx'

// ------------------------------------------------------------------------------
// the ICF ACC: five requirements, and the fee by path and membership
// ------------------------------------------------------------------------------
type Path = 'program' | 'portfolio'
type Member = 'member' | 'non'

const HOURS = [
  { label: 'Coach-specific training', hours: 60, note: 'At least half of it live' },
  { label: 'Client coaching', hours: 100, note: '75 paid, 8+ clients, 25 in the last 18 months' },
  { label: 'Mentor coaching', hours: 10, note: 'Over 3+ months, 3 hours one-on-one' },
]

const FEES: Record<Path, Record<Member, number>> = {
  program: { member: 175, non: 325 },
  portfolio: { member: 475, non: 625 },
}
const RENEWAL: Record<Member, number> = { member: 175, non: 275 }
const usd = (n: number) => `$${Math.round(n)}`

export function AccPath() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [path, setPath] = useState<Path>('program')
  const [member, setMember] = useState<Member>('non')

  return (
    <Figure
      title="What the ICF’s entry credential (ACC) asks for"
      caption="On the program path, an ICF-accredited Level 1 or Level 2 course includes the mentor coaching and the assessed recording. On the portfolio path you submit them yourself. ICF has announced changes to mentor coaching and the recording for applications from 2027."
      source="ICF credential pages and ACC Candidate Guide (revised September 2026); CredentialPrep summary of the 2027 changes (October 2026)."
    >
      <div ref={ref} className="space-y-4">
        <div className="space-y-3">
          {HOURS.map((h, i) => (
            <div key={h.label}>
              <div className="mb-1 flex items-baseline justify-between gap-3">
                <span className="text-[14.5px] font-semibold text-ink">{h.label}</span>
                <CountUp value={h.hours} start={inView} format={(n) => `${Math.round(n)} h`} className="font-mono text-[15px] font-bold text-ink" />
              </div>
              <div className="h-4 border-2 border-ink bg-paper">
                <div
                  className="h-full border-r-2 border-ink bg-sky transition-[width] duration-1000 ease-out motion-reduce:transition-none"
                  style={{ width: inView ? `${h.hours}%` : '0%', transitionDelay: `${i * 200}ms` }}
                />
              </div>
              <p className="mt-0.5 text-[12px] text-ink-2">{h.note}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          <Check label="A recorded coaching session, assessed" note="Against the ACC skill standard" on={inView} at={1.2} />
          <Check label="Exam: 60 multiple-choice questions" note="90 minutes; pass at 460 on a 200 to 600 scale" on={inView} at={1.5} />
        </div>

        <div className="border-2 border-ink bg-paper p-3">
          <div className="flex flex-wrap gap-3">
            <Segmented<Path>
              label="Application path"
              value={path}
              onChange={setPath}
              options={[
                { value: 'program', label: 'Accredited program' },
                { value: 'portfolio', label: 'Portfolio' },
              ]}
            />
            <Segmented<Member>
              label="ICF membership"
              value={member}
              onChange={setMember}
              options={[
                { value: 'non', label: 'Non-member' },
                { value: 'member', label: 'Member' },
              ]}
            />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Fee label="Application fee" value={FEES[path][member]} start={inView} />
            <Fee label="Renewal, every 3 years" value={RENEWAL[member]} start={inView} />
          </div>
          <p className="mt-2 text-[12px] text-ink-2">
            ICF estimates {path === 'program' ? '4' : '14'} weeks to review the application. Training fees are on top.
          </p>
        </div>
      </div>
    </Figure>
  )
}

function Check({ label, note, on, at }: { label: string; note: string; on: boolean; at: number }) {
  return (
    <div className="flex min-h-[64px] items-center justify-between gap-2 border-2 border-ink bg-sheet px-3 py-2">
      <div>
        <p className="text-[14px] font-semibold leading-snug text-ink">{label}</p>
        <p className="text-[12px] text-ink-2">{note}</p>
      </div>
      <span className="tl-stamp shrink-0 bg-sheet text-stamp-green" style={{ ...stampStyle(on, at, '5deg'), mixBlendMode: 'normal' }}>
        Pass
      </span>
    </div>
  )
}

function Fee({ label, value, start }: { label: string; value: number; start: boolean }) {
  return (
    <div className="border-2 border-ink bg-sheet p-2.5">
      <p className="tl-mono text-[10px] font-semibold text-ink-2">{label}</p>
      <CountUp value={value} start={start} format={usd} className="font-mono text-2xl font-bold text-ink" />
    </div>
  )
}
