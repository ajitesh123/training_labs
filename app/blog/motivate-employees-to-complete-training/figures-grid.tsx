'use client'

import { useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { stampStyle, useReplay, useStepper } from './fx'

// ------------------------------------------------------------------------------
// required or optional, with or without a manager who asks about it
// ------------------------------------------------------------------------------
type Cell = { key: string; col: 0 | 1; row: 0 | 1; name: string; verdict: string; ok: boolean; detail: string }

const CELLS: Cell[] = [
  {
    key: 'opt-asks',
    col: 0,
    row: 0,
    name: 'Chosen, and backed',
    verdict: 'Most likely to stick',
    ok: true,
    detail: 'People who picked the training were the most motivated to use it, and a manager who asks about it still helps.',
  },
  {
    key: 'req-asks',
    col: 1,
    row: 0,
    name: 'Required, then followed up',
    verdict: 'Manager matters most',
    ok: true,
    detail: 'When training was less voluntary, a supervisor’s support did more for people’s motivation to use it. Required can work, if someone follows up.',
  },
  {
    key: 'opt-silent',
    col: 0,
    row: 1,
    name: 'Optional, never mentioned',
    verdict: 'Only the keen go',
    ok: false,
    detail: 'The people who wanted it anyway take it. Everyone else waits for a sign that it counts, and none comes.',
  },
  {
    key: 'req-silent',
    col: 1,
    row: 1,
    name: 'Required, never mentioned',
    verdict: 'Done for the dashboard',
    ok: false,
    detail: 'Lowest motivation to use it. People click through to clear the reminder, and the completion rate looks fine.',
  },
]

const ORDER = ['opt-silent', 'req-silent', 'req-asks', 'opt-asks']

export function RequiredGrid() {
  const { ref, inView } = useInView<HTMLDivElement>(0.4)
  const tour = useStepper(inView, ORDER.length - 1, 1500, 'grid')
  const [picked, setPicked] = useState<string | null>(null)
  const key = picked ?? ORDER[tour]
  const cell = CELLS.find((c) => c.key === key) ?? CELLS[0]
  const live = useReplay(inView, key)

  return (
    <Figure
      title="Required or optional? It depends on the manager"
      caption="Tap a square. The two top squares and the bottom-right one summarize Salamon and colleagues (2021, 311 trainees in eight companies). “Only the keen go” is our reading of the gap the study leaves."
      source="Salamon et al., Human Resource Development Quarterly (2021); Jong et al., International Journal of Training and Development (2025)."
    >
      <div ref={ref} className="grid grid-cols-[30px_1fr_1fr] gap-2 sm:grid-cols-[38px_1fr_1fr]">
        <span />
        <p className="tl-mono text-center text-[10.5px] font-semibold text-ink">Optional</p>
        <p className="tl-mono text-center text-[10.5px] font-semibold text-ink">Required</p>
        {[0, 1].map((row) => (
          <Row key={row} row={row as 0 | 1} active={key} onPick={setPicked} />
        ))}
      </div>
      <div className="mt-4 flex min-h-[104px] items-start justify-between gap-3 border-2 border-ink bg-sheet p-3">
        <div>
          <p className="text-[16px] font-semibold text-ink">{cell.name}</p>
          <p key={cell.key} className="blog-fade-up mt-1 text-[14.5px] leading-snug text-ink-2">
            {cell.detail}
          </p>
        </div>
        <span
          className={`tl-stamp shrink-0 bg-sheet ${cell.ok ? 'text-stamp-green' : 'text-stamp-red'}`}
          style={{ ...stampStyle(live, 0.15, cell.ok ? '4deg' : '-4deg'), mixBlendMode: 'normal' }}
        >
          {cell.ok ? 'Works' : 'Leaks'}
        </span>
      </div>
    </Figure>
  )
}

type RowProps = { row: 0 | 1; active: string; onPick: (k: string) => void }

function Row({ row, active, onPick }: RowProps) {
  const label = row === 0 ? 'Manager asks' : 'Manager silent'
  return (
    <>
      <p className="tl-mono flex items-center justify-center text-[10px] font-semibold text-ink [writing-mode:vertical-rl] rotate-180">
        {label}
      </p>
      {CELLS.filter((c) => c.row === row)
        .sort((a, b) => a.col - b.col)
        .map((c) => {
          const on = c.key === active
          return (
            <button
              key={c.key}
              type="button"
              aria-pressed={on}
              onClick={() => onPick(c.key)}
              className={`flex min-h-[92px] cursor-pointer flex-col justify-between border-2 border-ink p-2.5 text-left transition-[transform,box-shadow,background-color] duration-300 sm:p-3 ${
                on ? '-translate-x-[3px] -translate-y-[3px] shadow-[5px_5px_0_var(--color-ink)]' : ''
              } ${c.ok ? (on ? 'bg-mint' : 'bg-sheet') : on ? 'bg-peach' : 'bg-sheet'}`}
            >
              <span className="text-[14px] font-semibold leading-tight text-ink sm:text-[15px]">{c.name}</span>
              <span className="tl-mono mt-2 text-[9.5px] font-semibold text-ink-2 sm:text-[10.5px]">{c.verdict}</span>
            </button>
          )
        })}
    </>
  )
}
