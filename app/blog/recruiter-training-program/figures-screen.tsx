'use client'

import { useEffect, useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// one phone screen, two sets of notes, two replies from the hiring manager
// ------------------------------------------------------------------------------
type View = 'gut' | 'proof'
type Line = { head: string; text: string; score?: number }

const NOTES: Record<View, { lines: Line[]; reply: string; stamp: string; ok: boolean }> = {
  gut: {
    lines: [
      { head: 'First impression', text: 'Great energy, easy to talk to' },
      { head: 'Background', text: '5 years, knows software' },
      { head: 'Fit', text: 'Feels like one of us' },
      { head: 'Money', text: 'Wants a fair salary' },
    ],
    reply: '“Nice. Can you send me a few more so I have someone to compare with?”',
    stamp: 'Nothing to decide on',
    ok: false,
  },
  proof: {
    lines: [
      { head: 'Ran a renewal alone', text: 'Ran 22 last year, lost 2. Called the CFO directly when one stalled', score: 4 },
      { head: 'Raises problems early', text: 'Told a client about a billing error before they noticed it', score: 3 },
      { head: 'Can talk about price', text: 'Explained a 12% rise per user, out loud, without apologizing', score: 3 },
      { head: 'Worry', text: 'Has never used our software. Two-week course' },
    ],
    reply: '“Book Dana for Thursday. I want to ask about the two that got away.”',
    stamp: 'Interview booked',
    ok: true,
  },
}
const REVEAL_MS = 5200

export function TwoNotes() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const [view, setView] = useState<View>('gut')
  const [touched, setTouched] = useState(false)
  const n = NOTES[view]
  const step = useStepper(inView, n.lines.length + 2, 620, view)

  // Plays the second set once on its own; a click or reduced motion leaves it to the reader.
  useEffect(() => {
    if (!inView || touched || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setTimeout(() => setView('proof'), REVEAL_MS)
    return () => window.clearTimeout(id)
  }, [inView, touched])

  const pick = (v: View) => {
    setTouched(true)
    setView(v)
  }

  return (
    <Figure
      title="Same candidate, same 20 minutes. Only the notes are different"
      caption="An example written for this guide, using the must-haves from the intake meeting above. Scores run from 1 to 4."
    >
      <div ref={ref}>
        <div className="mb-4">
          <Segmented<View>
            label="Whose notes"
            value={view}
            onChange={pick}
            options={[
              { value: 'gut', label: 'Untrained recruiter' },
              { value: 'proof', label: 'After practice' },
            ]}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-[1.5fr_1fr]">
          <div className="border-2 border-ink bg-paper">
            <p className="tl-mono border-b-2 border-ink bg-sheet px-3.5 py-2 text-[10.5px] font-semibold text-ink">
              Screen notes: Dana, customer success manager
            </p>
            <ul className="divide-y-2 divide-dashed divide-ink/25">
              {n.lines.map((l, i) => {
                const on = step > i
                return (
                  <li key={`${view}-${l.head}`} className="grid grid-cols-[1fr_auto] items-start gap-3 px-3.5 py-3">
                    <div>
                      <p className="tl-mono text-[10px] font-semibold text-ink-2">{l.head}</p>
                      <p className="mt-0.5 text-[14.5px] leading-snug text-ink motion-reduce:![clip-path:none]" style={printStyle(on, 0)}>
                        {l.text}
                      </p>
                    </div>
                    {l.score && <Score value={l.score} on={on} />}
                  </li>
                )
              })}
            </ul>
          </div>
          <div
            key={`reply-${view}`}
            className={`flex flex-col border-2 border-ink p-3.5 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
              n.ok ? 'bg-mint' : 'bg-peach'
            } ${step > n.lines.length ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}
          >
            <p className="tl-mono mb-1.5 text-[10px] font-semibold text-ink-2">The hiring manager replies</p>
            <p className="text-[16px] font-semibold leading-snug text-ink">{n.reply}</p>
            <div className="mt-auto flex min-h-[64px] items-end pb-1 pl-1 pt-5">
              <span
                key={view}
                className={`tl-stamp text-[10.5px] ${n.ok ? 'text-stamp-green' : 'text-stamp-red'}`}
                style={stampStyle(step >= n.lines.length + 2, 0, n.ok ? '-4deg' : '3deg')}
              >
                {n.stamp}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Figure>
  )
}

function Score({ value, on }: { value: number; on: boolean }) {
  return (
    <span className="mt-1 flex gap-1" role="img" aria-label={`${value} out of 4`}>
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className={`h-3.5 w-3.5 border-2 border-ink transition-colors duration-300 motion-reduce:transition-none ${on && i < value ? 'bg-mint' : 'bg-sheet'}`}
          style={{ transitionDelay: `${300 + i * 90}ms` }}
        />
      ))}
    </span>
  )
}
