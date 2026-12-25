'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { SCENARIOS } from './data'
import { printStyle, stampStyle, useReplay, useStepper } from './fx'

// ------------------------------------------------------------------------------
// scenario deck: two cards per call, and what happens if the nurse skips a fact
// ------------------------------------------------------------------------------
type Said = 'said' | 'missed'

export function ScenarioDeck() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const [id, setId] = useState(1)
  const [said, setSaid] = useState<Said>('missed')
  const s = SCENARIOS[id - 1]
  const live = useReplay(inView, String(id))
  const step = useStepper(inView, 2, 500, `${id}-${said}`)

  return (
    <Figure
      title="Ten SBAR role play scenarios: pick a call, then decide whether the nurse says the hidden fact"
      caption="Scenarios written for this post as practice cases, not clinical guidance; use your unit’s protocols and drug names. The physician’s card tells the role player not to ask for the hidden fact."
    >
      <div ref={ref}>
        <div role="group" aria-label="Scenario" className="mb-4 grid grid-cols-5 gap-1.5 sm:grid-cols-10">
          {SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => setId(sc.id)}
              aria-pressed={id === sc.id}
              aria-label={`Scenario ${sc.id}: ${sc.title}`}
              className={`tl-mono cursor-pointer border-2 border-ink py-1.5 text-[12px] font-bold transition-colors ${
                id === sc.id ? 'bg-ink text-sheet' : 'bg-sheet text-ink hover:bg-butter'
              }`}
            >
              {sc.id}
            </button>
          ))}
        </div>

        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-ink pb-2">
          <p className="font-mono text-[15px] font-bold uppercase leading-tight text-ink">
            {s.id}. {s.title}
          </p>
          <p className="tl-mono text-[10px] text-ink-2">{s.setting}</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div
            className={`border-2 border-ink bg-paper p-3 transition-all duration-500 ease-out ${
              live ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
            }`}
          >
            <p className="tl-mono mb-2 text-[10px] font-bold text-ink-2">Nurse’s card</p>
            <ul className="space-y-1 text-[13px] leading-snug text-ink">
              {s.nurseCard.map((line) => (
                <li key={line}>· {line}</li>
              ))}
            </ul>
            <p className="mt-2 border-2 border-dashed border-stamp-red px-2 py-1.5 text-[13px] leading-snug text-ink">
              <span className="tl-mono mr-1 text-[9.5px] font-bold text-stamp-red">Easy to skip</span>
              {s.skip}
            </p>
          </div>
          <div
            className={`border-2 border-ink bg-sky-soft p-3 transition-all delay-150 duration-500 ease-out ${
              live ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
            }`}
          >
            <p className="tl-mono mb-2 text-[10px] font-bold text-ink-2">Physician’s card</p>
            <dl className="space-y-1.5 text-[13px] leading-snug">
              <div>
                <dt className="tl-mono text-[9.5px] font-bold text-ink-2">First reply</dt>
                <dd className="text-ink">{s.firstReply}</dd>
              </div>
              <div>
                <dt className="tl-mono text-[9.5px] font-bold text-ink-2">If the request is vague</dt>
                <dd className="text-ink">{s.pushback}</dd>
              </div>
              <div>
                <dt className="tl-mono text-[9.5px] font-bold text-ink-2">Rule</dt>
                <dd className="text-ink">Do not ask about the hidden fact.</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Segmented<Said>
            label="Does the nurse say the hidden fact?"
            value={said}
            onChange={setSaid}
            options={[
              { value: 'missed', label: 'Nurse leaves it out' },
              { value: 'said', label: 'Nurse says it' },
            ]}
          />
        </div>
        <div className={`mt-3 border-2 border-ink bg-sheet p-3 ${said === 'said' ? 'shadow-[5px_5px_0_var(--color-ink)]' : ''}`}>
          <p className="tl-mono text-[10px] font-bold text-ink-2">What the physician orders</p>
          <p className="mt-1 text-[14.5px] font-semibold leading-snug text-ink" style={printStyle(step >= 1, 0)}>
            {said === 'said' ? s.ifSaid : s.ifMissed}
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[12.5px] leading-snug text-ink-2">
              <span className="tl-mono mr-1 bg-mint px-1 text-[9.5px] font-bold text-ink">Pass mark</span>
              {s.pass}
            </p>
            <span
              className={`tl-stamp ${said === 'said' ? 'text-stamp-green' : 'text-stamp-red'}`}
              style={stampStyle(step >= 2, 0, said === 'said' ? '-4deg' : '4deg')}
            >
              {said === 'said' ? 'Plan changed' : 'Fact missed'}
            </span>
          </div>
        </div>
      </div>
    </Figure>
  )
}
