'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// delegation: the same request with the loop left open, then closed
// ------------------------------------------------------------------------------
type Version = 'open' | 'closed'
type Turn = { who: 'Nurse' | 'Aide'; text: string; step: string }

const TURNS: Record<Version, Turn[]> = {
  open: [
    { who: 'Nurse', text: 'Can you keep an eye on room 8 for me?', step: '1 · Ask' },
    { who: 'Aide', text: 'Sure.', step: '2 · Say it back' },
  ],
  closed: [
    {
      who: 'Nurse',
      text: 'Please take room 8’s blood pressure at 10 and 11, left arm only. Call me right away if the top number is under 100.',
      step: '1 · Ask',
    },
    { who: 'Aide', text: '10 and 11, left arm, and I call you if it’s under 100.', step: '2 · Say it back' },
    { who: 'Nurse', text: 'That’s it. If you get pulled away, tell me and I’ll take the 11 o’clock one.', step: '3 · Confirm' },
  ],
}

const PARTS = ['What to do', 'When', 'How', 'When to call']
const NODES = ['Ask', 'Say it back', 'Confirm']

export function DelegationLoop() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [version, setVersion] = useState<Version>('closed')
  const turns = TURNS[version]
  const step = useStepper(inView, 4, 900, version)
  const closed = version === 'closed'
  const said = closed ? 3 : 1

  return (
    <Figure
      title="One delegated task, with the loop open and closed"
      caption="Example lines written for this post. The three steps are AHRQ’s closed-loop communication; the four parts come from the right directions and communication in the national delegation guidelines."
      source="AHRQ TeamSTEPPS 3.0; NCSBN, National Guidelines for Nursing Delegation."
    >
      <div ref={ref}>
        <div className="mb-5">
          <Segmented<Version>
            label="Version of the request"
            value={version}
            onChange={setVersion}
            options={[
              { value: 'open', label: 'Loop open' },
              { value: 'closed', label: 'Loop closed' },
            ]}
          />
        </div>

        <div className="mb-5 flex items-center">
          {NODES.map((n, i) => {
            const on = step > i && i < said
            return (
              <div key={n} className={`flex items-center ${i < NODES.length - 1 ? 'flex-1' : ''}`}>
                <span
                  className={`tl-mono shrink-0 border-2 border-ink px-2 py-1.5 text-[9.5px] font-semibold text-ink transition-colors duration-300 sm:px-3 sm:text-[10.5px] ${
                    on ? 'bg-mint' : 'border-dashed bg-paper'
                  }`}
                >
                  {n}
                </span>
                {i < NODES.length - 1 && (
                  <span className="relative mx-1 h-1 flex-1 bg-ink/10">
                    <span
                      className="absolute inset-y-0 left-0 bg-ink transition-[width] duration-500 motion-reduce:transition-none"
                      style={{ width: step > i + 1 && i + 1 < said ? '100%' : '0%' }}
                    />
                  </span>
                )}
              </div>
            )
          })}
        </div>

        <div className="min-h-[250px] space-y-3 sm:min-h-[215px]">
          {turns.map((t, i) => (
            <div
              key={`${version}-${t.step}`}
              className={`max-w-[88%] transition-all duration-500 motion-reduce:transition-none ${t.who === 'Aide' ? 'ml-auto text-right' : ''} ${
                step > i ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
              }`}
            >
              <p className="tl-mono mb-1 text-[9.5px] text-ink-2">{t.who}</p>
              <p className={`inline-block border-2 border-ink px-3 py-2 text-left text-[14.5px] leading-snug text-ink ${t.who === 'Aide' ? 'bg-sky' : 'bg-paper'}`}>
                {t.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-5 border-t-2 border-ink pt-4">
          <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-[13px]">
            {PARTS.map((p) => (
              <li key={p} className={closed ? 'text-ink' : 'text-ink-2'}>
                <span className={`mr-1 font-mono font-bold ${closed ? 'text-stamp-green' : 'text-stamp-red'}`}>{closed ? '✓' : '✗'}</span>
                {p}
              </li>
            ))}
          </ul>
          <span
            key={version}
            className={`tl-stamp text-[11px] ${closed ? 'text-stamp-green' : 'text-stamp-red'}`}
            style={stampStyle(step >= turns.length, 0.4, closed ? '-4deg' : '5deg')}
          >
            {closed ? 'Loop closed' : 'Anyone’s guess'}
          </span>
        </div>
      </div>
    </Figure>
  )
}
