'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { useReplay } from './fx'

// ------------------------------------------------------------------------------
// the "not interested" template, filled in for three different sellers
// ------------------------------------------------------------------------------
type Seller = 'restaurants' | 'dental' | 'accounting'
type SlotKey = 'surprise' | 'peers' | 'problem' | 'place'

const SLOTS: { key: SlotKey; label: string; fill: string }[] = [
  { key: 'surprise', label: 'Acknowledge the surprise', fill: 'bg-butter' },
  { key: 'peers', label: 'People like them', fill: 'bg-sky' },
  { key: 'problem', label: 'Their problem, in their words', fill: 'bg-sky' },
  { key: 'place', label: 'Their world', fill: 'bg-mint' },
]

// Example fills written for this post, not claims about any market.
const FILLS: Record<Seller, { name: string; slots: Record<SlotKey, string> }> = {
  restaurants: {
    name: 'Shift scheduling for restaurant groups',
    slots: {
      surprise: 'you weren’t expecting me',
      peers: 'ops managers at restaurant groups',
      problem: 'one Friday call-out means rebuilding the whole schedule by hand',
      place: 'your locations',
    },
  },
  dental: {
    name: 'Appointment reminders for dental clinics',
    slots: {
      surprise: 'I caught you between patients',
      peers: 'office managers at dental clinics',
      problem: 'a no-show leaves a chair empty that a text the night before could have filled',
      place: 'your practice',
    },
  },
  accounting: {
    name: 'Client document portal for accounting firms',
    slots: {
      surprise: 'it’s a busy week to get a call',
      peers: 'partners at small accounting firms',
      problem: 'tax season turns into chasing clients for documents by email',
      place: 'your firm',
    },
  },
}

export function ScriptTemplate() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [seller, setSeller] = useState<Seller>('restaurants')
  const live = useReplay(inView, seller)
  const f = FILLS[seller].slots

  const slot = (key: SlotKey, i: number) => {
    const s = SLOTS.find((x) => x.key === key)
    return (
      <span
        key={`${seller}-${key}`}
        className={`box-decoration-clone border-b-2 border-ink px-0.5 transition-colors duration-500 motion-reduce:transition-none ${
          live ? s?.fill : 'bg-transparent'
        }`}
        style={{ transitionDelay: live ? `${150 + i * 250}ms` : '0ms' }}
      >
        {f[key]}
      </span>
    )
  }

  return (
    <Figure
      title="The “not interested” template, filled in for three sellers"
      caption="Example fills written for this post. The fixed words stay the same for every seller; only the four highlighted slots change. Write the problem slot in the words buyers use on your recorded calls, not in your marketing copy."
    >
      <div ref={ref}>
        <div className="mb-5">
          <Segmented<Seller>
            label="Seller"
            value={seller}
            onChange={setSeller}
            options={[
              { value: 'restaurants', label: 'Restaurant groups' },
              { value: 'dental', label: 'Dental clinics' },
              { value: 'accounting', label: 'Accounting firms' },
            ]}
          />
        </div>

        <p className="tl-mono mb-2 text-[10px] text-ink-2">Selling: {FILLS[seller].name}</p>
        <div className="border-2 border-ink bg-paper p-4 shadow-[5px_5px_0_var(--color-ink)] sm:p-5">
          <p className="text-[16px] leading-[1.9] text-ink sm:text-[17px]">
            “That’s fair, {slot('surprise', 0)}. I called because {slot('peers', 1)} tell us {slot('problem', 2)}. Is that
            happening at {slot('place', 3)}, or am I off base?”
          </p>
        </div>

        <ul className="mt-5 grid gap-2 text-xs sm:grid-cols-2">
          {SLOTS.map((s) => (
            <li key={s.key} className="flex items-center gap-2 text-ink-2">
              <span className={`h-3 w-3 shrink-0 border-[1.5px] border-ink ${s.fill}`} />
              <span className="tl-mono text-[10px] font-semibold text-ink">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </Figure>
  )
}
