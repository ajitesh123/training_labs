'use client'

import { useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// 12 weeks, 4 conversations, 3 rounds that get harder
// ------------------------------------------------------------------------------
type Tool = { name: string; fill: string; drills: [string, string, string] }

const ROUNDS = ['Plain', 'Interrupted', 'With a twist'] as const

const TOOLS: Tool[] = [
  {
    name: 'SBAR call',
    fill: 'bg-butter',
    drills: [
      'Call about a falling blood pressure. All four parts, under 30 seconds.',
      'Same call, but the physician cuts in after your first sentence.',
      'The physician gives an order you didn’t ask for. Repeat it back and say what’s still open.',
    ],
  },
  {
    name: 'Handoff',
    fill: 'bg-sky',
    drills: [
      'Hand off one patient. The receiving nurse says the plan back.',
      'A family member interrupts halfway. Pause, then start that part again.',
      'Leave out one task on purpose. Can the receiving nurse find it by asking?',
    ],
  },
  {
    name: 'Delegation',
    fill: 'bg-mint',
    drills: [
      'Ask for two sets of vitals with a time and a limit. Get it said back.',
      'The aide already has three other requests. Agree on what comes first.',
      'The patient changes after you delegate. Take the task back and explain why.',
    ],
  },
  {
    name: 'Speaking up',
    fill: 'bg-peach',
    drills: [
      'Question an order that clashes with an allergy. One line for each letter of CUS.',
      'The physician is in a hurry and talks over you. Say it again.',
      'The answer is still no. Say out loud who you go to next.',
    ],
  },
]

const weekOf = (round: number, tool: number): number => round * TOOLS.length + tool + 1

export function UnitPracticePlan() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [pick, setPick] = useState({ tool: 0, round: 0 })
  const tool = TOOLS[pick.tool]

  return (
    <Figure
      title="Twelve huddle drills: tap a week to read it"
      caption="Example plan written for this post. One ten-minute drill a week: two minutes to set up, three to run it, two for feedback, three to run it again."
    >
      <div ref={ref}>
        <div className="grid grid-cols-[72px_repeat(3,1fr)] gap-1.5 sm:grid-cols-[120px_repeat(3,1fr)] sm:gap-2">
          <span />
          {ROUNDS.map((r) => (
            <p key={r} className="tl-mono self-end pb-1 text-center text-[8.5px] font-semibold leading-tight text-ink-2 sm:text-[10.5px]">
              {r}
            </p>
          ))}
          {TOOLS.map((t, ti) => (
            <Row key={t.name} tool={t} index={ti} on={inView} pick={pick} onPick={setPick} />
          ))}
        </div>

        <div className="mt-5 min-h-[112px] border-2 border-ink bg-paper p-4 shadow-[5px_5px_0_var(--color-ink)] sm:min-h-[96px]">
          <div key={`${pick.tool}-${pick.round}`} className="blog-fade-up">
            <p className="tl-mono mb-1.5 text-[10.5px] font-semibold text-ink">
              <span className={`mr-2 border-2 border-ink px-1.5 py-0.5 ${tool.fill}`}>Week {weekOf(pick.round, pick.tool)}</span>
              {tool.name}
            </p>
            <p className="text-[15px] leading-snug text-ink">{tool.drills[pick.round]}</p>
          </div>
        </div>
      </div>
    </Figure>
  )
}

type Pick = { tool: number; round: number }
type RowProps = { tool: Tool; index: number; on: boolean; pick: Pick; onPick: (p: Pick) => void }

function Row({ tool, index, on, pick, onPick }: RowProps) {
  return (
    <>
      <p className="self-center text-[12.5px] font-semibold leading-tight text-ink sm:text-sm">{tool.name}</p>
      {ROUNDS.map((r, ri) => {
        const week = weekOf(ri, index)
        const active = pick.tool === index && pick.round === ri
        return (
          <button
            key={r}
            type="button"
            onClick={() => onPick({ tool: index, round: ri })}
            aria-pressed={active}
            aria-label={`Week ${week}: ${tool.name}, ${r}`}
            className={`h-12 cursor-pointer border-2 border-ink font-mono text-base font-bold text-ink transition-all duration-300 motion-reduce:transition-none ${
              on ? `${tool.fill} scale-100 opacity-100` : 'scale-75 bg-sheet opacity-0'
            } ${active ? 'bg-ink! text-sheet!' : 'hover:-translate-y-0.5'}`}
            style={{ transitionDelay: on && !active ? `${week * 60}ms` : '0ms' }}
          >
            {week}
          </button>
        )
      })}
    </>
  )
}
