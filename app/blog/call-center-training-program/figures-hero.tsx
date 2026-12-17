'use client'

import { useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: the same 25 lessons, filled by row or by column. Ten lessons in, the phone rings
// ------------------------------------------------------------------------------
const CALLS = ['Order', 'Return', 'Charge', 'Move', 'Cancel']
const PARTS = ['ID', 'Screen', 'Rule', 'Words', 'Note']
const SIZE = 5
const TAUGHT = 10
// Ten tiles, a beat, the phone rings, then two stamps.
const RING_AT = TAUGHT + 2
const LAST = RING_AT + 3

/** The order a tile is taught in (0 is first), for each way of filling the grid. */
const ORDER = {
  rows: (row: number, col: number) => row * SIZE + col,
  columns: (row: number, col: number) => col * SIZE + row,
}

export function TenLessonsHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const step = useStepper(inView, LAST, 380, 'hero')

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-4 pt-4 shadow-[7px_7px_0_var(--color-ink)] sm:px-6 sm:pb-6 sm:pt-5"
    >
      <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ Two new hires, ten lessons each ]</p>
      <div className="mt-4 grid gap-6 sm:grid-cols-2 sm:gap-6">
        <Grid title="Ben learned subjects" order="rows" step={step} answer="Can’t take it" ok={false} stampAt={RING_AT + 1} />
        <Grid title="Ana learned calls" order="columns" step={step} answer="Takes it" ok stampAt={RING_AT + 2} />
      </div>
      <p className="mt-4 text-[11px] leading-snug text-ink-2">
        Across: five kinds of call. Down: checking ID, finding it on screen, the rule, the words, the note. Invented people, ordinary calls.
      </p>
    </div>
  )
}

type GridProps = { title: string; order: keyof typeof ORDER; step: number; answer: string; ok: boolean; stampAt: number }

function Grid({ title, order, step, answer, ok, stampAt }: GridProps) {
  const ringing = step >= RING_AT
  return (
    <section>
      <h3 className="font-mono text-[18px] font-bold uppercase leading-none text-ink sm:text-[19px]">{title}</h3>
      <div className="mt-3 grid grid-cols-[52px_repeat(5,minmax(0,1fr))] gap-[5px]">
        <span />
        {CALLS.map((c, col) => (
          <span
            key={c}
            className={`border-b-2 pb-0.5 text-center text-[12px] font-semibold leading-tight text-ink transition-colors duration-300 ${
              ringing && col === 0 ? 'border-stamp-red bg-butter' : 'border-transparent'
            }`}
          >
            {c}
          </span>
        ))}
        {PARTS.map((p, row) => (
          <Row key={p} label={p} row={row} order={order} step={step} done={ok && step > TAUGHT} />
        ))}
      </div>
      <div className="mt-3 flex min-h-[64px] items-center justify-between gap-3 border-2 border-ink bg-paper px-3 py-2">
        <p className={`text-[15.5px] font-semibold leading-snug text-ink transition-opacity duration-300 ${ringing ? 'opacity-100' : 'opacity-0'}`}>
          “Where’s my order?”
        </p>
        <span
          className={`tl-stamp shrink-0 bg-sheet text-[14.5px] sm:text-[15px] ${ok ? 'text-stamp-green' : 'text-stamp-red'}`}
          style={{ ...stampStyle(step >= stampAt, 0.1, ok ? '3deg' : '-4deg'), mixBlendMode: 'normal' }}
        >
          {answer}
        </span>
      </div>
    </section>
  )
}

type RowProps = { label: string; row: number; order: keyof typeof ORDER; step: number; done: boolean }

function Row({ label, row, order, step, done }: RowProps) {
  return (
    <>
      <span className="flex items-center text-[12.5px] font-semibold leading-tight text-ink">{label}</span>
      {CALLS.map((c, col) => {
        const at = ORDER[order](row, col)
        const on = at < TAUGHT && step > at
        const complete = done && col < TAUGHT / SIZE
        return (
          <span key={c} className="relative h-8 border-2 border-ink bg-sheet sm:h-[34px]">
            <span
              className={`absolute inset-0 transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.3,1.5,0.5,1)] motion-reduce:transition-none ${
                complete ? 'bg-mint' : 'bg-sky'
              } ${on ? 'scale-100' : 'scale-0'}`}
            />
          </span>
        )
      })}
    </>
  )
}
