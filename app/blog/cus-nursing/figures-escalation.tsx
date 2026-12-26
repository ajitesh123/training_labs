'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { SRC } from './content'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// two challenges, then up the chain: where the call stops depends on the reply
// ------------------------------------------------------------------------------
type Ack = 'first' | 'second' | 'never'

const ROWS = [
  { t: '0:00', tag: 'Challenge 1', line: '“I’m concerned. The order says 250 of metoprolol, and his home dose is 25.”', brush: '“That’s right. Give it.”' },
  { t: '0:30', tag: 'Challenge 2', line: '“I’m uncomfortable giving ten times his home dose. His pressure is 100 over 60.”', brush: '“I said it’s fine.”' },
  { t: '1:00', tag: 'Safety', line: '“This is a safety issue. I’m holding the dose until we confirm it.”', brush: '“Do what you want.”' },
  { t: '3:00', tag: 'Charge nurse', line: '“I’ve raised the metoprolol dose twice with Dr. Lane. I need you to look at it with me.”', brush: '' },
  { t: '10:00', tag: 'Up the chain', line: 'Charge nurse calls the house supervisor or attending, as the unit’s policy says.', brush: '' },
  { t: '10:30', tag: 'Tell the team', line: '“Heads up: the 9 o’clock metoprolol is on hold while the supervisor reviews it.”', brush: '' },
]

const STOP: Record<Ack, number> = { first: 1, second: 2, never: ROWS.length }
const ACK_LINE: Record<Ack, string> = {
  first: '“Good catch. It should be 25. I’ll fix it.”',
  second: '“Let me look. You’re right, 25.”',
  never: '',
}

export function TwoChallengeClock() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [ack, setAck] = useState<Ack>('never')
  const stop = STOP[ack]
  const step = useStepper(inView, stop + 1, 850, ack)
  const at = (n: number) => step >= n

  return (
    <Figure
      title="The two-challenge rule on a clock: where the escalation stops depends on the reply"
      caption="Example times and lines written for this post. Your facility’s chain-of-command policy decides who comes after the charge nurse and whether you hold the action."
      source={
        <>
          AHRQ TeamSTEPPS, <a className="underline" href={SRC.rule} target="_blank" rel="noopener noreferrer">Tool: Two-Challenge Rule</a> (page reviewed May 2023).
        </>
      }
    >
      <div ref={ref}>
        <Segmented
          label="When the prescriber acknowledges"
          value={ack}
          onChange={setAck}
          options={[
            { value: 'never', label: 'Never acknowledges' },
            { value: 'second', label: 'After challenge 2' },
            { value: 'first', label: 'After challenge 1' },
          ]}
        />
        <ol className="mt-4 space-y-2">
          {ROWS.map((r, i) => {
            const n = i + 1
            const live = n <= stop
            const shown = live && at(n)
            const reply = n === stop && ack !== 'never' ? ACK_LINE[ack] : live ? r.brush : ''
            return (
              <li key={r.tag} className={`grid grid-cols-[52px_1fr] gap-2 transition-opacity duration-300 ${live ? 'opacity-100' : 'opacity-35'}`}>
                <span className={`tl-mono border-2 border-ink px-1 py-1 text-center text-[11px] font-bold ${shown ? 'bg-ink text-sheet' : 'bg-paper text-ink-2'}`}>
                  {r.t}
                </span>
                <div className="border-2 border-ink bg-sheet px-2.5 py-1.5">
                  <span className="tl-mono block text-[10px] font-bold text-ink-2">{r.tag}</span>
                  {live ? (
                    <span className="block text-[13px] leading-snug text-ink" style={printStyle(shown, 0.05)}>
                      {r.line}
                    </span>
                  ) : (
                    <span className="block text-[12.5px] text-ink-2">Not needed</span>
                  )}
                  {reply && (
                    <span className={`mt-1 block text-right text-[12.5px] italic text-ink-2 transition-opacity duration-300 ${shown ? 'opacity-100' : 'opacity-0'}`}>
                      Reply: {reply}
                    </span>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
        <div className="mt-3 flex min-h-[44px] items-center justify-end">
          <span
            key={ack}
            className="tl-stamp text-stamp-green"
            style={stampStyle(at(stop + 1), 0.05, '-4deg')}
          >
            {ack === 'never' ? 'Escalated, team told' : 'Resolved, order fixed'}
          </span>
        </div>
      </div>
    </Figure>
  )
}
