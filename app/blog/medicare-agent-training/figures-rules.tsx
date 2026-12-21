'use client'

import { useEffect, useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// departures-board flip: five call rules, before and after October 1, 2026
// ------------------------------------------------------------------------------
type Era = 'before' | 'now'

const RULES = [
  { rule: 'When you say the disclaimer', before: 'In the first minute', now: 'Before any benefit' },
  { rule: 'Where it sends people', before: 'Medicare.gov, 1-800-MEDICARE and SHIPs', now: 'Medicare.gov and 1-800-MEDICARE' },
  { rule: 'Wait after a Scope of Appointment', before: '48 hours, two exceptions', now: 'None, same call is fine' },
  { rule: 'Which appointments need a scope', before: 'Scheduled ones', now: 'All, including inbound calls and walk-ins' },
  { rule: 'How long recordings are kept', before: '10 years', now: '6 years, audio for the first 3' },
] as const

export function RuleBoard() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [era, setEra] = useState<Era>('before')
  const [touched, setTouched] = useState(false)
  const step = useStepper(inView, RULES.length, 380, era)
  const done = step >= RULES.length

  // Flips to the current rules once, unless the reader has taken over.
  useEffect(() => {
    if (!done || touched || era === 'now') return
    const id = window.setTimeout(() => setEra('now'), 1900)
    return () => window.clearTimeout(id)
  }, [done, touched, era])

  return (
    <Figure
      title="Five rules that changed on October 1, 2026"
      caption="The rules that change what an agent says or does on a call. The disclaimer rows apply to third-party marketing organizations that sell for more than one Medicare Advantage organization. Your carrier can be stricter."
      source="CMS partner tip sheet (September 2026); CMS final rule, Federal Register (April 6, 2026); eCFR, 42 CFR 422.2264, 422.2267 and 422.2274."
    >
      <div ref={ref}>
        <Segmented<Era>
          label="Rules in force"
          value={era}
          onChange={(v) => {
            setTouched(true)
            setEra(v)
          }}
          options={[
            { value: 'before', label: 'Before Oct 1' },
            { value: 'now', label: 'Now' },
          ]}
        />
        <ul className="mt-4 border-2 border-ink">
          {RULES.map((r, i) => {
            const on = step > i
            return (
              <li key={r.rule} className="grid border-b-2 border-ink last:border-b-0 sm:grid-cols-[1fr_1.15fr]">
                <p className="bg-paper px-3 pb-1 pt-2.5 text-[13px] leading-snug text-ink-2 sm:py-3">{r.rule}</p>
                <p
                  className={`flex min-h-[3rem] items-center px-3 pb-2.5 pt-1 text-[14.5px] font-semibold leading-snug text-ink transition-colors duration-300 sm:border-l-2 sm:border-ink sm:py-3 ${
                    on ? (era === 'now' ? 'bg-mint' : 'bg-sheet') : 'bg-paper'
                  }`}
                  style={{ perspective: '400px' }}
                >
                  <span
                    className="block origin-center transition-transform duration-300 ease-out motion-reduce:transition-none"
                    style={{ transform: on ? 'rotateX(0deg)' : 'rotateX(90deg)' }}
                  >
                    {r[era]}
                  </span>
                </p>
              </li>
            )
          })}
        </ul>
        <span
          className={`tl-stamp mt-5 ${era === 'now' ? 'text-stamp-green' : 'text-stamp-red'}`}
          style={stampStyle(done, 0.3, era === 'now' ? '-3deg' : '3deg')}
        >
          {era === 'now' ? 'Practice these' : 'Out of date'}
        </span>
      </div>
    </Figure>
  )
}
