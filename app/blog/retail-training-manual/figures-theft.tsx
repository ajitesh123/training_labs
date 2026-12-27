'use client'

import { useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { stampStyle } from './fx'

// ------------------------------------------------------------------------------
// suspected theft: what an associate does alone, hands to a manager, or never does
// ------------------------------------------------------------------------------
type Bin = 'do' | 'manager' | 'never'
type Action = { text: string; bin: Bin; why: string }

const BINS: { id: Bin; label: string; fill: string; stamp: string; rot: string }[] = [
  { id: 'do', label: 'Do it yourself', fill: 'bg-mint', stamp: 'text-stamp-green', rot: '-5deg' },
  { id: 'manager', label: 'Call a manager', fill: 'bg-butter', stamp: 'text-ink', rot: '4deg' },
  { id: 'never', label: 'Never', fill: 'bg-peach', stamp: 'text-stamp-red', rot: '-4deg' },
]

// Example sort for a store with a no-chase policy.
const ACTIONS: Action[] = [
  { text: 'Greet and offer help to anyone near high-value stock', bin: 'do', why: 'Attention is good service, and it is the cheapest deterrent you have.' },
  { text: 'Note the time, a description and which way they went', bin: 'do', why: 'This is what the manager, and any police report, will need.' },
  { text: 'In a robbery, hand over cash or goods without resistance', bin: 'do', why: 'OSHA’s late-night retail recommendations list this for training.' },
  { text: 'Move away and call 911 if anyone threatens violence', bin: 'do', why: 'NIOSH advises removing yourself from an unsafe situation and calling police.' },
  { text: 'Ask a customer about an item you think they concealed', bin: 'manager', why: 'Only if your policy allows it, and only in the words the policy sets.' },
  { text: 'Turn down a return you think is fraudulent', bin: 'manager', why: 'The policy page decides; the manager makes the call at the counter.' },
  { text: 'Check bags or receipts at the door', bin: 'manager', why: 'Some stores do and some never do. The manual must say which.' },
  { text: 'Chase someone out of the store', bin: 'never', why: 'OSHA advises limiting workers from intervening unless enough staff or security are present.' },
  { text: 'Block the exit or grab the merchandise', bin: 'never', why: 'Physical contact turns a loss into an injury, for you or for them.' },
  { text: 'Accuse a customer of stealing', bin: 'never', why: 'You can be wrong. Describe what you saw to a manager instead.' },
]

export function TheftSorter() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [open, setOpen] = useState<string | null>(null)

  return (
    <Figure
      title="Suspected theft: sort every action into do it, call a manager, or never"
      caption="Example sort for a store with a no-chase policy, not legal advice. Your loss prevention policy decides the middle column. Tap any card to see why it sits where it does."
      source="OSHA 3153, Recommendations for Workplace Violence Prevention Programs in Late-Night Retail Establishments; NIOSH 2023-121, Reducing Workplace Violence in Gasoline Stations and Convenience Stores. Both read December 27, 2026."
    >
      <div ref={ref} className="grid gap-3 md:grid-cols-3">
        {BINS.map((b, bi) => (
          <div key={b.id} className="border-2 border-ink bg-paper">
            <div className={`relative border-b-2 border-ink px-3 py-2 ${b.fill}`}>
              <p className="tl-mono text-[11px] font-bold text-ink">{b.label}</p>
              <span className={`tl-stamp absolute -top-3 right-2 text-[0.58rem] ${b.stamp}`} style={stampStyle(inView, 1.4 + bi * 0.3, b.rot)}>
                {ACTIONS.filter((a) => a.bin === b.id).length} actions
              </span>
            </div>
            <ul className="space-y-2 p-2">
              {ACTIONS.filter((a) => a.bin === b.id).map((a, i) => {
                const isOpen = open === a.text
                return (
                  <li key={a.text} className={inView ? 'blog-fade-up' : 'opacity-0'} style={{ animationDelay: `${bi * 250 + i * 110}ms` }}>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : a.text)}
                      aria-expanded={isOpen}
                      className={`w-full cursor-pointer border-2 border-ink px-2.5 py-2 text-left text-[13px] leading-snug text-ink transition-all duration-200 ${
                        isOpen ? 'bg-sheet shadow-[4px_4px_0_var(--color-ink)]' : 'bg-sheet hover:bg-sky-soft'
                      }`}
                    >
                      {a.text}
                      {isOpen && <span className="mt-1.5 block border-t-2 border-dashed border-ink pt-1.5 text-[12px] text-ink-2">{a.why}</span>}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </Figure>
  )
}
