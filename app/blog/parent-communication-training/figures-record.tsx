'use client'

import { useEffect, useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// one student record, four callers: what gets read aloud and what gets a black bar
// ------------------------------------------------------------------------------
type Caller = 'mother' | 'father' | 'grandmother' | 'otherParent'

// `eli` rows are about the student on the card; `other` rows are about the other child.
const ROWS = [
  { k: 'Attendance', v: 'Absent Monday', about: 'eli' },
  { k: 'Science', v: 'C, two labs missing', about: 'eli' },
  { k: 'Hallway, Tuesday', v: 'Pushed. Ice pack, back in class', about: 'eli' },
  { k: 'Other student', v: 'Name on file', about: 'other' },
  { k: 'Consequence', v: 'On file', about: 'other' },
] as const

const CALLERS: Record<Caller, { label: string; sees: 'eli' | 'other' | 'none'; say: string }> = {
  mother: {
    label: 'Eli’s mother',
    sees: 'eli',
    say: '“Before I open his record, can I confirm his birth date and the phone number we have for you?”',
  },
  father: {
    label: 'Father, other address',
    sees: 'eli',
    say: '“We have no court order on file, so I can share the same things with you. First let me confirm who I’m speaking with.”',
  },
  grandmother: {
    label: 'Grandmother, not listed',
    sees: 'none',
    say: '“I can’t share student information, but I can get a message to his mom right now.”',
  },
  otherParent: {
    label: 'Other child’s parent',
    sees: 'other',
    say: '“I can talk about your son. I can’t discuss Eli, just as I wouldn’t discuss your son with his family.”',
  },
}

const ORDER = Object.keys(CALLERS) as Caller[]

export function RecordCard() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [caller, setCaller] = useState<Caller>('mother')
  const [touched, setTouched] = useState(false)
  const live = useReplay(inView, caller)
  const c = CALLERS[caller]

  // Steps through the callers once, so a scroller sees the bars move.
  useEffect(() => {
    if (!inView || touched) return
    const i = ORDER.indexOf(caller)
    if (i === ORDER.length - 1) return
    const id = window.setTimeout(() => setCaller(ORDER[i + 1]), 3600)
    return () => window.clearTimeout(id)
  }, [inView, touched, caller])

  const choose = (v: Caller) => {
    setTouched(true)
    setCaller(v)
  }

  return (
    <Figure
      title="Same record, four callers: what staff can read aloud"
      caption="Example record. It shows the general FERPA rule once the caller’s identity is checked. Someone acting as a parent when the parents are absent can also have these rights, and districts add their own rules, so follow your policy. This is not legal advice."
      source="US Department of Education, Protecting Student Privacy FAQs and A Parent Guide to FERPA, read December 2026."
    >
      <div ref={ref}>
        <Segmented<Caller>
          label="Caller"
          value={caller}
          onChange={choose}
          options={ORDER.map((k) => ({ value: k, label: CALLERS[k].label }))}
        />
        <div className="mt-4 grid gap-4 md:grid-cols-[1.25fr_1fr]">
          <div className="border-2 border-ink bg-paper p-3 sm:p-4">
            <p className="tl-mono mb-3 border-b-2 border-ink pb-2 text-[11px] font-semibold text-ink">Eli R. · Grade 7</p>
            <dl className="space-y-2.5">
              {ROWS.map((row, i) => {
                const hidden = c.sees !== row.about
                return (
                  <div key={row.k} className="grid grid-cols-[6.6rem_1fr] items-center gap-2">
                    <dt className="tl-mono text-[10px] font-semibold leading-tight text-ink-2">{row.k}</dt>
                    <dd className="relative min-h-[1.6rem] text-[13.5px] font-medium leading-[1.6rem] text-ink">
                      <span aria-hidden={hidden}>{row.v}</span>
                      <span
                        className="absolute inset-y-0 left-0 bg-ink transition-[width] duration-500 ease-out motion-reduce:transition-none"
                        style={{ width: live && hidden ? '100%' : '0%', transitionDelay: `${i * 130}ms` }}
                        aria-label={hidden ? 'Not shared' : undefined}
                      />
                    </dd>
                  </div>
                )
              })}
            </dl>
          </div>
          <div className="flex flex-col gap-3 border-2 border-ink bg-sheet p-3 sm:p-4">
            <p className="tl-mono text-[10.5px] font-semibold text-ink-2">What to say</p>
            <p key={caller} className="min-h-[7.4rem] text-[15px] leading-snug text-ink md:min-h-[8.6rem]" style={printStyle(live, 0.6)}>
              {c.say}
            </p>
            <p className="border-t-2 border-dashed border-ink/40 pt-2.5 text-[12.5px] leading-snug text-ink-2">
              {c.sees === 'none' ? 'Shares nothing, still helps.' : 'Shares one child’s information, never two.'}
            </p>
          </div>
        </div>
      </div>
    </Figure>
  )
}
