'use client'

import type { ReactNode } from 'react'
import { CountUp, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle } from './fx'

// ------------------------------------------------------------------------------
// hero: six hard conversations, six different first sentences
// ------------------------------------------------------------------------------
// Example opening lines written for this post; each move comes from the source
// named in the section that covers it.
type Card = { kind: string; line: string; move: string; fill: string; rot: string }

const CARDS: Card[] = [
  { kind: 'Serious news', line: '“I’m afraid I have serious news.”', move: 'Warning shot', fill: 'bg-sky', rot: '-5deg' },
  { kind: 'Angry after a wait', line: '“Two hours, and nobody told you why.”', move: 'Name it', fill: 'bg-peach', rot: '4deg' },
  { kind: 'Refusing treatment', line: '“What worries you about starting it?”', move: 'Find the gap', fill: 'bg-butter', rot: '-4deg' },
  { kind: 'Asking for antibiotics', line: '“So the cough keeps you up at night.”', move: 'Heard first', fill: 'bg-mint', rot: '5deg' },
  { kind: 'Something went wrong', line: '“You got the wrong dose. I’m sorry.”', move: 'Sorry, early', fill: 'bg-peach', rot: '-6deg' },
  { kind: 'Goals of care', line: '“What matters most to you now?”', move: 'Ask, then map', fill: 'bg-sky', rot: '4deg' },
]

const STEP = 0.45

export function SixConversationsHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-4 pb-6 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-8"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ Six hard conversations, six first sentences ]</p>
        <p className="tl-mono text-[10.5px] text-ink-2">Clinic and ward</p>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2">
        {CARDS.map((c, i) => {
          const at = 0.2 + i * STEP
          return (
            <div
              key={c.kind}
              className={`border-2 border-ink bg-paper ${inView ? 'blog-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${at}s` }}
            >
              <div className={`flex items-center justify-between gap-2 border-b-2 border-ink px-3 py-1.5 ${c.fill}`}>
                <p className="tl-mono text-[10.5px] font-semibold text-ink">{c.kind}</p>
                <span className="tl-mono text-[9.5px] text-ink-2">0{i + 1}</span>
              </div>
              <div className="flex min-h-[74px] flex-col justify-between gap-2 px-3 py-2.5">
                <p className="text-[14.5px] leading-snug text-ink" style={printStyle(inView, at + 0.3)}>
                  {c.line}
                </p>
                <span
                  className="tl-stamp self-end px-1.5 py-1 text-[9.5px] text-stamp-green"
                  style={stampStyle(inView, at + 1.1, c.rot)}
                >
                  {c.move}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-6 grid gap-2.5 sm:grid-cols-3">
        <Stat label="Clinic visits clinicians rate as difficult" note="Annals of Internal Medicine, Jan 2026">
          <CountUp value={17} start={inView} format={(n) => `${Math.round(n)}%`} />
        </Stat>
        <Stat label="Deadline for the first talk after unexpected harm" note="AHRQ CANDOR toolkit">
          <CountUp value={60} start={inView} /> min
        </Stat>
        <Stat label="Share of a goals-of-care talk the clinician should speak" note="Ariadne Labs guide">
          <span>&lt; half</span>
        </Stat>
      </div>
    </div>
  )
}

function Stat({ label, note, children }: { label: string; note: string; children: ReactNode }) {
  return (
    <div className="border-2 border-ink bg-sheet px-3 py-2.5">
      <p className="font-mono text-[22px] font-bold leading-none text-ink">{children}</p>
      <p className="mt-1.5 text-[12.5px] leading-snug text-ink">{label}</p>
      <p className="tl-mono mt-0.5 text-[9.5px] text-ink-2">{note}</p>
    </div>
  )
}
