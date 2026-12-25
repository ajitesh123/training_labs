'use client'

import { CountUp, useInView } from '@/components/blog/figures'
import { hlStyle, printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: one role-played call, the physician pushes back, the request lands
// ------------------------------------------------------------------------------
type Line = { who: 'nurse' | 'doc'; chip?: string; fill?: string; text: string; mark?: string; stamp?: string }

const LINES: Line[] = [
  { who: 'nurse', chip: 'S', fill: 'bg-butter', text: 'This is Ana on 5 North. Mr. Patel in room 12 is newly confused, and I’m worried.' },
  { who: 'nurse', chip: 'B', fill: 'bg-sky', text: 'He’s day two after bowel surgery. He was oriented at eight tonight.' },
  { who: 'doc', text: 'He’s 81. Probably sundowning.' },
  {
    who: 'nurse',
    chip: 'A',
    fill: 'bg-peach',
    text: 'His sats are 91, down from 96, and his temp is 38.1. ',
    mark: 'I think this is more than sundowning.',
    stamp: 'Assessment said',
  },
  { who: 'doc', text: 'Can it wait until the morning team?' },
  { who: 'nurse', chip: 'R', fill: 'bg-mint', text: 'No. ', mark: 'I’d like you to see him in the next 30 minutes.', stamp: 'Request with a time' },
  { who: 'doc', text: 'OK. Start two liters of oxygen. I’m coming.' },
  { who: 'nurse', chip: '↺', fill: 'bg-sheet', text: 'Two liters now, and you’ll be here within 30 minutes.', stamp: 'Read back' },
  { who: 'doc', text: 'Correct.' },
]

const STEP_MS = 650
const LAST = LINES.length + 2

const clock = (n: number) => `0:${String(Math.round(n)).padStart(2, '0')}`

export function CallHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const step = useStepper(inView, LAST, STEP_MS, 'hero')
  const at = (n: number) => step >= n

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ An SBAR role play: the nurse, a physician who pushes back, a read-back ]</p>
        <p className="tl-mono border-2 border-ink bg-paper px-2 py-0.5 text-[12px] font-bold text-ink">
          Call <CountUp value={inView ? 36 : 0} start={inView} durationMs={STEP_MS * LINES.length} format={clock} />
        </p>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-[1.6fr_1fr]">
        <div className="space-y-2 border-2 border-ink bg-paper p-3">
          {LINES.map((l, i) => {
            const shown = at(i + 1)
            return (
              <div key={l.text} className={`flex ${l.who === 'doc' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`flex max-w-[92%] items-start gap-2 border-2 border-ink px-2.5 py-1.5 transition-all duration-300 ${
                    l.who === 'doc' ? 'bg-sky-soft' : 'bg-sheet'
                  } ${shown ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}
                >
                  {l.chip && (
                    <span className={`tl-mono mt-0.5 shrink-0 border-2 border-ink px-1 text-[10px] font-bold leading-tight text-ink ${l.fill}`}>
                      {l.chip}
                    </span>
                  )}
                  <span className="text-[12.5px] leading-snug text-ink sm:text-[13px]" style={printStyle(shown, 0.1)}>
                    {l.who === 'doc' && <span className="tl-mono mr-1 text-[9.5px] font-bold text-ink-2">Dr:</span>}
                    {l.text}
                    {l.mark && (
                      <span className="tl-mark font-semibold" style={hlStyle(at(i + 2), 0)}>
                        {l.mark}
                      </span>
                    )}
                  </span>
                </div>
              </div>
            )
          })}
        </div>

        <div className="flex flex-col gap-3">
          <div className="border-2 border-ink bg-sheet p-3">
            <p className="tl-mono mb-1 text-[10px] font-bold text-ink-2">Physician’s card</p>
            <ul className="space-y-1 text-[12px] leading-snug text-ink-2">
              <li>First reply: “Probably sundowning.”</li>
              <li>Pushback: “Can it wait until morning?”</li>
              <li>Do not ask about oxygen. If it never comes up: “Reorient him.”</li>
            </ul>
          </div>
          <div className="flex flex-col items-start gap-5 border-2 border-dashed border-ink bg-paper p-3 pb-4">
            <p className="tl-mono text-[10px] font-bold text-ink-2">Observer’s marks</p>
            {LINES.filter((l) => l.stamp).map((l) => (
              <span
                key={l.stamp}
                className="tl-stamp text-stamp-green"
                style={stampStyle(at(LINES.indexOf(l) + 2), 0.15, l.stamp === 'Read back' ? '4deg' : '-4deg')}
              >
                {l.stamp}
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-3 text-[11px] leading-snug text-ink-2">
        Example call written for this post, not clinical guidance. The clock assumes about 150 spoken words a minute.
      </p>
    </div>
  )
}
