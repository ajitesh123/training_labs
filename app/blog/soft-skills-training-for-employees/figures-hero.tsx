'use client'

import { useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: a review comment goes into the press, a sentence you can hear comes out
// ------------------------------------------------------------------------------
const SKILLS = [
  { vague: 'Be a better communicator', hear: 'Says what they need, and by when, in the first sentence.' },
  { vague: 'Be more of a team player', hear: 'Reports a problem the day they see it, not the day it is due.' },
  { vague: 'Show more empathy', hear: 'Asks a second question before offering a fix.' },
  { vague: 'Take feedback better', hear: 'Asks for one example before explaining anything.' },
]
// Two beats per skill (card drops in, strip prints out), then the stamp.
const LAST = SKILLS.length * 2 + 1

export function PressHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const step = useStepper(inView, LAST, 900, 'hero')
  const current = Math.min(Math.floor(Math.max(step - 1, 0) / 2), SKILLS.length - 1)
  const printed = Math.min(Math.floor(step / 2), SKILLS.length)
  const dropping = step > 0 && step % 2 === 0
  const done = step >= LAST

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-4 pt-4 shadow-[7px_7px_0_var(--color-ink)] sm:px-6 sm:pb-6 sm:pt-5"
    >
      <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ From the performance review to the practice room ]</p>

      <div className="relative mx-auto mt-3 h-[92px] max-w-[460px] overflow-hidden sm:h-[104px]">
        {!done && step > 0 && (
          <div
            key={current}
            className={`absolute inset-x-6 top-2 border-2 border-ink bg-peach px-3 pb-12 pt-4 text-center transition-transform duration-700 ease-in motion-reduce:transition-none sm:inset-x-10 ${
              dropping ? 'translate-y-[110px]' : 'blog-fade-up'
            }`}
          >
            <p className="font-mono text-[18px] font-bold uppercase leading-tight text-ink sm:text-[22px]">{SKILLS[current].vague}</p>
          </div>
        )}
        {done && (
          <span
            className="tl-stamp absolute left-1/2 top-7 -ml-[104px] bg-sheet text-[15px] text-stamp-green sm:-ml-[128px] sm:text-[19px]"
            style={{ ...stampStyle(true, 0.1, '-4deg'), mixBlendMode: 'normal' }}
          >
            Now you can train it
          </span>
        )}
      </div>

      <Press turns={printed} />

      <ol className="mx-auto max-w-[600px]">
        {SKILLS.map((s, i) => (
          <li
            key={s.vague}
            className={`grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none ${printed > i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
            style={{ order: SKILLS.length - i }}
          >
            <div className="overflow-hidden">
              <div className="mx-3 border-x-2 border-b-2 border-dashed border-ink bg-mint px-3 py-2.5 sm:mx-6 sm:px-4">
                <p className="text-[12px] leading-tight text-ink-2 line-through decoration-stamp-red decoration-2">{s.vague}</p>
                <p className="mt-0.5 text-[15.5px] font-semibold leading-snug text-ink sm:text-[17.5px]">{s.hear}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-[11px] leading-snug text-ink-2">
        Four comments that turn up in performance reviews. The translations are ours. Yours should come from your own team’s last bad week.
      </p>
    </div>
  )
}

/** The press: a slot, two rollers that turn once per strip, and the question it asks. */
function Press({ turns }: { turns: number }) {
  return (
    <div className="relative z-10 mx-auto flex max-w-[640px] items-center justify-between gap-2 border-2 border-ink bg-ink px-3 py-2.5 sm:px-5">
      <Roller turns={turns} />
      <p className="tl-mono text-center text-[12.5px] font-semibold leading-tight text-sheet sm:text-[15px]">What would you hear?</p>
      <Roller turns={-turns} />
    </div>
  )
}

function Roller({ turns }: { turns: number }) {
  return (
    <svg viewBox="0 0 60 60" aria-hidden className="h-10 w-10 shrink-0 sm:h-12 sm:w-12">
      <g
        className="transition-transform duration-700 ease-out motion-reduce:transition-none"
        style={{ transform: `rotate(${turns * 180}deg)`, transformOrigin: '30px 30px' }}
      >
        <circle cx="30" cy="30" r="26" fill="var(--color-butter)" stroke="var(--color-sheet)" strokeWidth="3" />
        <path d="M30 6 V54 M6 30 H54" stroke="var(--color-ink)" strokeWidth="5" />
        <circle cx="30" cy="30" r="8" fill="var(--color-ink)" />
      </g>
    </svg>
  )
}
