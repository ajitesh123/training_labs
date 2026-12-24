'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// before you dial: seven example contacts through the Do Not Call checks
// ------------------------------------------------------------------------------
type Purpose = 'listing' | 'buyer'
type Verdict = { ok: boolean; stamp: string; why: string }
type Contact = { who: string; verdict: Verdict; buyer?: Verdict }

const CONTACTS: Contact[] = [
  {
    who: 'Expired listing owner. Number is on the National Do Not Call Registry.',
    verdict: { ok: false, stamp: 'Do not call', why: 'Offering your services to an owner is a telephone solicitation, listing lapsed or not.' },
  },
  {
    who: 'Expired listing owner. Not on the registry; your list was checked 12 days ago.',
    verdict: { ok: true, stamp: 'Call', why: 'Checked within 31 days. Call between 8 a.m. and 9 p.m. their time.' },
  },
  {
    who: 'Expired listing owner. Your list was last checked against the registry 40 days ago.',
    verdict: { ok: false, stamp: 'Check again first', why: 'The registry copy you use must be no more than 31 days old.' },
  },
  {
    who: 'FSBO seller advertising the home. Number is on the registry.',
    verdict: { ok: false, stamp: 'Do not call', why: 'Same rule as an expired owner when you want the listing.' },
    buyer: { ok: true, stamp: 'Call', why: 'A call for a buyer you represent, about selling to that buyer, is not a telephone solicitation. Say so truthfully.' },
  },
  {
    who: 'Owner who signed your open house sheet agreeing to calls at this number.',
    verdict: { ok: true, stamp: 'Call', why: 'Signed written permission that names the number is an exception to the registry.' },
  },
  {
    who: 'Owner who told you last month not to call again.',
    verdict: { ok: false, stamp: 'Do not call', why: 'A request not to be called goes on your own do-not-call list, and stays.' },
  },
  {
    who: 'Expired listing owner, not on the registry. It is 9:20 p.m. where they live.',
    verdict: { ok: false, stamp: 'Wait for morning', why: 'Calls to homes only between 8 a.m. and 9 p.m. local time.' },
  },
]

export function DialCheck() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [purpose, setPurpose] = useState<Purpose>('listing')
  const live = useReplay(inView, purpose)
  const verdicts = CONTACTS.map((c) => (purpose === 'buyer' && c.buyer ? c.buyer : c.verdict))
  const callable = verdicts.filter((v) => v.ok).length

  return (
    <Figure
      title="Before you dial: seven example contacts, and which ones you may call now"
      caption="Example contacts written for this post. The purpose toggle changes only the call to a seller who is advertising their home. Not legal advice: state law can be stricter, and rules for texts and autodialed calls are separate."
      source="FCC Report and Order 05-28 (February 2005), paragraph on real estate agents; FTC, Complying with the Telemarketing Sales Rule; 47 CFR 64.1200(c)."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Purpose>
            label="Why you are calling"
            value={purpose}
            onChange={setPurpose}
            options={[
              { value: 'listing', label: 'To win the listing' },
              { value: 'buyer', label: 'For a buyer you represent' },
            ]}
          />
          <p className="text-sm text-ink-2">
            <CountUp value={callable} start={inView} className="font-mono text-xl font-bold text-ink" /> of {CONTACTS.length} you may call now
          </p>
        </div>
        <ul className="space-y-2">
          {CONTACTS.map((c, i) => {
            const v = verdicts[i]
            const changes = !!c.buyer
            return (
              <li
                key={c.who}
                className={`grid gap-2 border-2 border-ink p-2.5 sm:grid-cols-[1fr_auto] sm:items-center ${v.ok ? 'bg-sheet' : 'bg-paper'} ${
                  changes && purpose === 'buyer' ? 'shadow-[4px_4px_0_var(--color-ink)]' : ''
                }`}
              >
                <div className="min-w-0">
                  <p className="text-[13.5px] font-semibold leading-snug text-ink" style={printStyle(live, 0.1 + i * 0.25)}>
                    {c.who}
                  </p>
                  <p className="text-[12.5px] leading-snug text-ink-2">{v.why}</p>
                </div>
                <span
                  className={`tl-stamp justify-self-start sm:justify-self-end ${v.ok ? 'text-stamp-green' : 'text-stamp-red'}`}
                  style={stampStyle(live, 0.6 + i * 0.25, i % 2 ? '4deg' : '-4deg')}
                >
                  {v.stamp}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </Figure>
  )
}
