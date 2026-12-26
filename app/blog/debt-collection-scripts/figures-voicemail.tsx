'use client'

import { type CSSProperties, useEffect, useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { useReplay } from './fx'
import { SRC } from './content'

// ------------------------------------------------------------------------------
// voicemail builder: toggle the pieces and watch the limited-content test pass or fail
// ------------------------------------------------------------------------------
type Kind = 'required' | 'optional' | 'breaks'
type Piece = { id: string; kind: Kind; label: string; why?: string }

const PIECES: Piece[] = [
  { id: 'person', kind: 'required', label: 'A person’s name' },
  { id: 'business', kind: 'required', label: 'A business name that does not say “collection”' },
  { id: 'reply', kind: 'required', label: 'A request to call back' },
  { id: 'phone', kind: 'required', label: 'A phone number' },
  { id: 'sal', kind: 'optional', label: 'A greeting' },
  { id: 'time', kind: 'optional', label: 'Date and time of the message' },
  { id: 'hours', kind: 'optional', label: 'Suggested times to reply' },
  { id: 'reps', kind: 'optional', label: '“Or any of our representatives”' },
  { id: 'name', kind: 'breaks', label: 'The consumer’s name', why: 'Asking for a particular consumer is not on the list.' },
  { id: 'dc', kind: 'breaks', label: '“This is a debt collector”', why: 'It says the call is about a debt, so it is a communication.' },
  { id: 'acct', kind: 'breaks', label: '“About your past-due account”', why: 'It conveys information about a debt.' },
  { id: 'group', kind: 'breaks', label: '“In our receivables group”', why: 'Describing the team in more detail is not allowed.' },
]

const REQUIRED = PIECES.filter((p) => p.kind === 'required').map((p) => p.id)
const AUTO: string[][] = [REQUIRED, [...REQUIRED, 'sal', 'time', 'reps', 'hours'], [...REQUIRED, 'sal', 'time', 'reps', 'hours', 'dc']]

function buildMessage(on: Set<string>) {
  const has = (id: string) => on.has(id)
  const parts: string[] = []
  if (has('sal')) parts.push('Hi,')
  const who = [has('person') ? 'Robin Smith' : '', has('business') ? (has('person') ? 'calling from Harbor Group' : 'Harbor Group') : '']
    .filter(Boolean)
    .join(' ')
  if (who) parts.push(`${has('sal') ? 'this' : 'This'} is ${who}.`)
  if (has('time')) parts.push('It’s 4:15 p.m. on Wednesday.')
  if (has('name')) parts.push('This message is for Jordan Lee.')
  if (has('dc')) parts.push('This is a message from a debt collector.')
  if (has('acct')) parts.push('It’s about your past-due account.')
  const team = `${has('reps') ? ' or any of our representatives' : ''}${has('group') ? ' in our receivables group' : ''}`
  if (has('reply')) parts.push(`Please call me${team}${has('phone') ? ' at 1-800-555-0142' : ''}.`)
  else if (has('phone')) parts.push(`Our number is 1-800-555-0142.`)
  if (has('hours')) parts.push('Any weekday, 8 a.m. to 6 p.m. Eastern.')
  return parts.join(' ') || '(silence)'
}

function verdict(on: Set<string>) {
  const missing = PIECES.filter((p) => p.kind === 'required' && !on.has(p.id))
  const broken = PIECES.filter((p) => p.kind === 'breaks' && on.has(p.id))
  if (broken.length) return { ok: false, text: broken[0].why ?? '' }
  if (missing.length) return { ok: false, text: `Missing: ${missing.map((m) => m.label.toLowerCase()).join(', ')}.` }
  return { ok: true, text: 'Only required and allowed pieces. It conveys nothing about a debt.' }
}

const TONE: Record<Kind, { head: string; on: string }> = {
  required: { head: 'Must include', on: 'bg-mint' },
  optional: { head: 'May include', on: 'bg-sky' },
  breaks: { head: 'Breaks it', on: 'bg-peach' },
}

export function VoicemailBuilder() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [auto, setAuto] = useState(0)
  const [mine, setMine] = useState<Set<string> | null>(null)
  const on = mine ?? new Set(AUTO[inView ? auto : 0])
  const v = verdict(on)
  const live = useReplay(inView, `${v.ok}-${v.text}`)

  useEffect(() => {
    if (!inView || mine || auto >= AUTO.length - 1) return
    const id = window.setTimeout(() => setAuto((a) => a + 1), 2400)
    return () => window.clearTimeout(id)
  }, [inView, mine, auto])

  const toggle = (id: string) => {
    const next = new Set(on)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setMine(next)
  }

  return (
    <Figure
      title="Build a voicemail: does it still pass as a limited-content message?"
      caption="Tap the pieces. Names, business and number are examples. The test follows the definition and the CFPB’s official examples; it is a teaching aid, not legal advice."
      source={
        <>
          Regulation F, <a className="underline" href={SRC.ecfr2} target="_blank" rel="noopener noreferrer">12 CFR 1006.2(j)</a> and{' '}
          <a className="underline" href={SRC.ecfrSupp} target="_blank" rel="noopener noreferrer">official interpretation 2(j)</a>, eCFR,
          read December 2026.
        </>
      }
    >
      <div ref={ref} className="grid gap-4 md:grid-cols-[1.1fr_1fr]">
        <div className="space-y-3">
          {(Object.keys(TONE) as Kind[]).map((k) => (
            <div key={k}>
              <p className="tl-mono mb-1.5 text-[10.5px] font-bold text-ink-2">{TONE[k].head}</p>
              <div className="flex flex-wrap gap-1.5">
                {PIECES.filter((p) => p.kind === k).map((p) => (
                  <button
                    type="button"
                    key={p.id}
                    onClick={() => toggle(p.id)}
                    aria-pressed={on.has(p.id)}
                    className={`cursor-pointer border-2 border-ink px-2 py-1 text-left text-[12px] leading-snug text-ink transition-colors ${
                      on.has(p.id) ? TONE[k].on : 'bg-sheet text-ink-2 line-through decoration-ink/40'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col border-2 border-ink bg-paper p-3">
          <p className="tl-mono text-[10.5px] font-bold text-ink-2">The voicemail, as left</p>
          <p className="mt-2 min-h-[120px] text-[14px] leading-relaxed text-ink">“{buildMessage(on)}”</p>
          <div className={`mt-3 border-2 border-ink p-2.5 ${v.ok ? 'bg-mint' : 'bg-peach'}`}>
            <span className={`tl-stamp ${v.ok ? 'text-stamp-green' : 'text-stamp-red'}`} style={live ? { animation: 'tl-stamp 0.32s cubic-bezier(0.3, 1.6, 0.6, 1) forwards', '--rot': '-3deg' } as CSSProperties : { '--rot': '-3deg' } as CSSProperties}>
              {v.ok ? 'Limited-content: yes' : 'Not limited-content'}
            </span>
            <p className="mt-2 text-[12px] leading-snug text-ink">{v.text}</p>
          </div>
        </div>
      </div>
    </Figure>
  )
}
