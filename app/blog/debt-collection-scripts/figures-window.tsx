'use client'

import { type CSSProperties, useEffect, useState } from 'react'
import { Figure, Segmented, SliderField, useInView } from '@/components/blog/figures'
import { SRC } from './content'
import { useReplay } from './fx'

// ------------------------------------------------------------------------------
// the validation window: when a dispute arrives, and how, decides what the script does
// ------------------------------------------------------------------------------
type How = 'letter' | 'phone'

const DAYS = 51
const RECEIVED = 7 // Mon Jan 4 + five business days = Mon Jan 11
const ENDS = 37 // Jan 11 + 30 days = Wed Feb 10
const START = Date.UTC(2027, 0, 4)

const dateOf = (n: number) =>
  new Date(START + n * 86_400_000).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })

function outcome(day: number, how: How) {
  const inside = day <= ENDS
  if (how === 'letter' && inside)
    return { ok: true, stamp: 'Pause collection', text: 'A timely written dispute. Stop collecting the disputed amount until you send verification or a copy of a judgment.' }
  if (how === 'letter')
    return { ok: false, stamp: 'Log it', text: 'After the window, so the pause does not apply. Log the dispute, and never report the debt without saying it is disputed.' }
  if (inside)
    return {
      ok: false,
      stamp: 'Log and explain',
      text: `A phone dispute does not start the pause. Log it, never report the debt as undisputed, and explain that a written dispute by ${dateOf(ENDS)} does.`,
    }
  return { ok: false, stamp: 'Log it', text: 'Log the dispute, and never report the debt without saying it is disputed.' }
}

const AUTO: { day: number; how: How }[] = [
  { day: 12, how: 'letter' },
  { day: 44, how: 'letter' },
  { day: 20, how: 'phone' },
]

export function ValidationWindow() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [auto, setAuto] = useState(0)
  const [mine, setMine] = useState<{ day: number; how: How } | null>(null)
  const cur = mine ?? AUTO[auto]
  const o = outcome(cur.day, cur.how)
  const live = useReplay(inView, `${cur.day}-${cur.how}`)

  useEffect(() => {
    if (!inView || mine || auto >= AUTO.length - 1) return
    const id = window.setTimeout(() => setAuto((a) => a + 1), 2800)
    return () => window.clearTimeout(id)
  }, [inView, mine, auto])

  const set = (patch: Partial<{ day: number; how: How }>) => setMine({ ...cur, ...patch })

  return (
    <Figure
      title="The validation window: when and how a dispute arrives decides the script"
      caption={`Example dates: validation notice sent Monday, January 4, 2027, assumed received five business days later. The window then runs 30 days, to ${dateOf(ENDS)}. Not legal advice; check state rules too.`}
      source={
        <>
          Regulation F, <a className="underline" href={SRC.ecfr34} target="_blank" rel="noopener noreferrer">12 CFR 1006.34(b)(5)</a>,{' '}
          <a className="underline" href={SRC.ecfr38} target="_blank" rel="noopener noreferrer">1006.38</a> and{' '}
          <a className="underline" href={SRC.ecfr18} target="_blank" rel="noopener noreferrer">1006.18(c)(2)</a>, eCFR, read December 2026.
        </>
      }
    >
      <div ref={ref}>
        <div className="relative pt-10">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-10">
            {[
              { d: 0, t: `${dateOf(0)}: sent` },
              { d: RECEIVED, t: `${dateOf(RECEIVED)}: received` },
              { d: ENDS, t: `${dateOf(ENDS)}: ends` },
            ].map((m, i) => (
              <span
                key={m.t}
                className={`tl-mono absolute whitespace-nowrap text-[9.5px] font-bold text-ink-2 ${i === 2 ? '-translate-x-full' : ''}`}
                style={{ left: `${((m.d + 0.5) / DAYS) * 100}%`, top: i === 1 ? 18 : 0 }}
              >
                {m.t}
              </span>
            ))}
          </div>
          <div className="relative flex h-9 border-2 border-ink bg-paper">
            <div
              className="absolute inset-y-0 bg-butter transition-[width] duration-[1400ms] ease-out motion-reduce:transition-none"
              style={{ left: `${(RECEIVED / DAYS) * 100}%`, width: inView ? `${((ENDS - RECEIVED + 1) / DAYS) * 100}%` : '0%' }}
            />
            <div className="absolute inset-y-0 left-0 bg-sky-soft" style={{ width: `${(RECEIVED / DAYS) * 100}%` }} />
            <div
              className="absolute -inset-y-1.5 w-1 bg-ink transition-[left] duration-500"
              style={{ left: `calc(${((cur.day + 0.5) / DAYS) * 100}% - 2px)` }}
            />
          </div>
          <div className="mt-1.5 flex justify-between text-[11px] text-ink-2">
            <span>Mailing</span>
            <span className="font-semibold text-ink">Validation window: 30 days</span>
            <span>After</span>
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="space-y-3">
            <SliderField
              label="Dispute arrives on"
              value={cur.day}
              min={0}
              max={DAYS - 1}
              step={1}
              onChange={(v) => set({ day: v })}
              format={(n) => `${dateOf(n)} (day ${n})`}
            />
            <Segmented
              label="How the dispute arrives"
              value={cur.how}
              onChange={(v) => set({ how: v })}
              options={[
                { value: 'letter', label: 'In writing' },
                { value: 'phone', label: 'On a call' },
              ]}
            />
          </div>
          <div className={`border-2 border-ink p-3 ${o.ok ? 'bg-mint' : 'bg-sheet'}`}>
            <span
              className={`tl-stamp ${o.ok ? 'text-stamp-green' : 'text-stamp-red'}`}
              style={{ '--rot': '-3deg', ...(live ? { animation: 'tl-stamp 0.32s cubic-bezier(0.3, 1.6, 0.6, 1) forwards' } : {}) } as CSSProperties}
            >
              {o.stamp}
            </span>
            <p className="mt-2 min-h-[64px] text-[13px] leading-snug text-ink">{o.text}</p>
          </div>
        </div>
      </div>
    </Figure>
  )
}
