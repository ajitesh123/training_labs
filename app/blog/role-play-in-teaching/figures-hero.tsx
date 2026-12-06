'use client'

import { useState } from 'react'
import { CountUp, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: one classroom role play, phase by phase
// ------------------------------------------------------------------------------
// Phase names follow the Shaftel role-playing model (Joyce, Weil and Calhoun).
const PHASES = [
  { name: 'Warm up', who: 'Teacher', min: 4, stamp: 'Problem named', line: '“The council wants to pave Elm Park for parking. Who wins, and who loses?”' },
  { name: 'Pick players', who: 'Teacher', min: 3, stamp: 'Roles set', line: '“Volunteers? Maya, the shop owner. Dev, a parent. Ana, you chair the meeting.”' },
  { name: 'Set the stage', who: 'Teacher', min: 2, stamp: 'Stage set', line: '“It is the 7 p.m. council meeting. Ana opens, and each speaker gets one minute.”' },
  { name: 'Brief observers', who: 'Teacher', min: 2, stamp: 'Eyes on', line: '“Row one, watch the shop owner: what does she want, and does she listen?”' },
  { name: 'Enact', who: 'Maya, shop owner', min: 5, stamp: 'Played', line: '“My customers have nowhere to park. I lose sales every weekend.”' },
  { name: 'Discuss', who: 'Teacher', min: 6, stamp: 'Reviewed', line: '“Was that realistic? What did the parent need that nobody offered?”' },
  { name: 'Replay', who: 'Sam, new parent', min: 5, stamp: 'Replayed', line: '“What if we keep the playground and pave only the gravel strip by the road?”' },
  { name: 'Discuss again', who: 'Teacher', min: 5, stamp: 'Compared', line: '“What changed the second time, and why did the room settle?”' },
  { name: 'Generalize', who: 'Teacher', min: 4, stamp: 'Linked to life', line: '“Where have you seen two fair needs collide? What would you try next time?”' },
] as const

const STEP_MS = 1400
const tilt = (i: number) => (i % 2 ? '5deg' : '-6deg')
const elapsed = (n: number) => PHASES.slice(0, n).reduce((s, p) => s + p.min, 0)

export function RolePlayLessonHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  const step = useStepper(inView, PHASES.length, STEP_MS, 'hero')
  const [picked, setPicked] = useState<number | null>(null)
  const done = step >= PHASES.length
  const active = picked ?? Math.max(step - 1, 0)
  const current = PHASES[active]
  const clock = picked === null ? elapsed(step) : elapsed(active + 1)

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-4 pb-6 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-8"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ One classroom role play, nine phases ]</p>
        <p className="tl-mono text-[10.5px] text-ink-2">Example lesson · Grade 7 civics</p>
      </div>

      <div className="grid gap-5 md:grid-cols-[0.95fr_1.05fr]">
        <ol className="grid grid-cols-3 gap-2">
          {PHASES.map((p, i) => {
            const reached = step > i
            const on = active === i && step > 0
            return (
              <li key={p.name}>
                <button
                  type="button"
                  disabled={!done}
                  onClick={() => setPicked(i)}
                  aria-pressed={on}
                  className={`flex h-full min-h-[64px] w-full flex-col justify-between gap-1 border-2 border-ink p-2 text-left transition-colors duration-300 motion-reduce:transition-none ${
                    on ? 'bg-butter shadow-[3px_3px_0_var(--color-ink)]' : reached ? 'bg-mint' : 'bg-paper opacity-40'
                  } ${done ? 'cursor-pointer hover:bg-butter' : 'cursor-default'}`}
                >
                  <span className="font-mono text-[10px] font-bold text-ink-2">{String(i + 1).padStart(2, '0')}</span>
                  <span className="tl-mono text-[10px] font-semibold leading-tight text-ink sm:text-[10.5px]">{p.name}</span>
                </button>
              </li>
            )
          })}
        </ol>

        <div className="flex flex-col border-2 border-ink bg-paper p-4 sm:p-5">
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <p className="tl-mono text-[10.5px] text-ink-2">
              Phase {active + 1} of {PHASES.length} · {current.who}
            </p>
            <p className="tl-mono text-[10.5px] font-semibold text-ink">
              Clock <CountUp value={clock} start={inView} format={(n) => `${Math.round(n)} min`} className="text-[13px]" />
            </p>
          </div>
          <p
            key={`${active}-${step > 0}`}
            className="min-h-[96px] text-[17px] font-semibold leading-snug text-ink motion-reduce:![clip-path:none] sm:text-[19px]"
            style={printStyle(step > 0, 0.05)}
          >
            {current.line}
          </p>
          <div className="mt-auto flex items-end justify-between gap-3 pt-4">
            <p className="tl-mono text-[10px] text-ink-2">{done ? 'Tap a phase to replay its line' : 'Lesson in progress'}</p>
            <span
              key={`s-${active}`}
              className="tl-stamp text-[11px] text-stamp-green"
              style={stampStyle(step > 0, 0.7, tilt(active))}
            >
              {current.stamp}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
