'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// what the employee may ask, and what you must do, by where they work
// ------------------------------------------------------------------------------
type Place = 'us' | 'ca' | 'eu'
type Item = { kind: 'right' | 'duty'; text: string; cite: string }

const PLACES: Record<Place, { title: string; items: Item[] }> = {
  us: {
    title: 'US, most private-sector employees (National Labor Relations Act)',
    items: [
      { kind: 'right', text: 'They may discuss pay with coworkers, face to face, by phone or in writing.', cite: 'NLRB' },
      { kind: 'right', text: 'They may raise a pay request jointly with coworkers.', cite: 'NLRB' },
      { kind: 'duty', text: 'A policy that bans or chills pay talk is unlawful.', cite: 'NLRB' },
      { kind: 'duty', text: 'You may not punish, question or watch anyone for a pay conversation.', cite: 'NLRB' },
    ],
  },
  ca: {
    title: 'California, any employer size (Labor Code section 432.3)',
    items: [
      { kind: 'right', text: 'They may ask for the pay scale of the job they hold now.', cite: '§ 432.3(c)(2)' },
      { kind: 'duty', text: 'You must provide that pay scale when asked.', cite: '§ 432.3(c)(2)' },
      { kind: 'duty', text: 'With 15 or more employees, every job posting must show its pay scale.', cite: '§ 432.3(c)(3)' },
      { kind: 'right', text: 'The federal protections for pay talk apply here too.', cite: 'NLRB' },
    ],
  },
  eu: {
    title: 'EU, Pay Transparency Directive 2023/970 (transposition deadline 7 June 2026)',
    items: [
      { kind: 'right', text: 'They may request their own pay level and the average pay, by sex, for the same work or work of equal value.', cite: 'Art. 7(1)' },
      { kind: 'duty', text: 'You must answer in writing within two months.', cite: 'Art. 7(4)' },
      { kind: 'duty', text: 'You must tell all workers about this right every year.', cite: 'Art. 7(3)' },
      { kind: 'right', text: 'If the answer is unclear, they may ask for clarification and a reasoned reply.', cite: 'Art. 7(2)' },
    ],
  },
}

export function RightsChecker() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [place, setPlace] = useState<Place>('ca')
  const p = PLACES[place]
  const step = useStepper(inView, p.items.length + 1, 450, place)

  return (
    <Figure
      title="What an employee may ask when they want a raise, and what you must do"
      caption="A summary of three public sources read on 2 January 2027, not legal advice. EU countries write the directive into their own law, so the national rules and dates differ. Check with HR or an employment lawyer before the meeting."
      source="NLRB, “Your Right to Discuss Wages”; California Labor Code section 432.3; Directive (EU) 2023/970, Article 7."
    >
      <div ref={ref}>
        <Segmented<Place>
          label="Where the employee works"
          value={place}
          onChange={setPlace}
          options={[
            { value: 'us', label: 'US federal' },
            { value: 'ca', label: 'California' },
            { value: 'eu', label: 'EU' },
          ]}
        />
        <p className="tl-mono mt-4 text-[10.5px] font-semibold text-ink-2">{p.title}</p>
        <ul className="mt-3 space-y-2">
          {p.items.map((it, i) => (
            <li
              key={`${place}-${i}`}
              className={`grid grid-cols-[78px_minmax(0,1fr)] items-start gap-2 border-2 border-ink bg-paper p-2 transition-all duration-500 sm:grid-cols-[92px_minmax(0,1fr)_auto] ${
                step > i ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
              }`}
            >
              <span
                className={`tl-mono border-2 border-ink px-1 py-0.5 text-center text-[9.5px] font-bold text-ink ${it.kind === 'right' ? 'bg-sky' : 'bg-butter'}`}
              >
                {it.kind === 'right' ? 'Their right' : 'Your duty'}
              </span>
              <span className="text-[13.5px] leading-snug text-ink">{it.text}</span>
              <span className="tl-mono col-start-2 text-[9.5px] text-ink-2 sm:col-start-auto sm:self-center">{it.cite}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 min-h-[36px]">
          <span key={place} className="tl-stamp text-[10.5px] text-stamp-green" style={stampStyle(step > p.items.length, 0.2, '-4deg')}>
            Bring the range to the meeting
          </span>
        </div>
      </div>
    </Figure>
  )
}
