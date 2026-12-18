'use client'

import { useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: twelve people walk the same five steps; each square stops at the last one it reached
// ------------------------------------------------------------------------------
export const STEPS = ['Assigned', 'Opened', 'Finished', 'Came back', 'Passed'] as const

// Last step each invented person reached. Nine finish (75%), four come back, two pass.
const PEOPLE = [
  { id: 'AK', stop: 2 },
  { id: 'BR', stop: 4 },
  { id: 'CM', stop: 1 },
  { id: 'DS', stop: 2 },
  { id: 'EV', stop: 3 },
  { id: 'FL', stop: 0 },
  { id: 'GN', stop: 2 },
  { id: 'HP', stop: 4 },
  { id: 'IT', stop: 2 },
  { id: 'JO', stop: 1 },
  { id: 'KW', stop: 3 },
  { id: 'LY', stop: 2 },
]
const LAST = STEPS.length - 1
// Walk to the end, pause a beat, then the two report stamps land.
const STAMP_AT = LAST + 2
const TOKEN = 26
const GAP = 4
const PER_ROW = 2

export function StopTrackHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.35)
  const step = useStepper(inView, STAMP_AT, 750, 'track')
  const slots = layout(step)
  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ Twelve people, one assignment ]</p>
      <div className="relative mt-4 h-[200px] border-2 border-ink bg-paper">
        {STEPS.map((s, i) => (
          <span
            key={s}
            aria-hidden
            className={`absolute inset-y-0 w-1/5 transition-colors duration-300 ${i > 0 ? 'border-l-2 border-dashed border-ink/30' : ''} ${
              step === i && step <= LAST ? 'bg-butter/45' : ''
            }`}
            style={{ left: `${i * 20}%` }}
          />
        ))}
        {PEOPLE.map((p) => {
          const { col, idx } = slots[p.id]
          const stopped = step > p.stop
          const fill = p.stop === LAST && step >= LAST ? 'bg-mint' : stopped ? 'bg-sheet text-ink-2' : 'bg-sky'
          return (
            <span
              key={p.id}
              className={`absolute flex items-center justify-center border-2 border-ink font-mono text-[9.5px] font-bold text-ink transition-[left,bottom,background-color] duration-500 ease-[cubic-bezier(0.3,1.25,0.5,1)] motion-reduce:transition-none ${fill}`}
              style={{
                width: TOKEN,
                height: TOKEN,
                left: `calc(${col * 20}% + (20% - ${PER_ROW * TOKEN + GAP}px) / 2 + ${(idx % PER_ROW) * (TOKEN + GAP)}px)`,
                bottom: 8 + Math.floor(idx / PER_ROW) * (TOKEN + GAP),
              }}
            >
              {p.id}
            </span>
          )
        })}
      </div>
      <div className="mt-2 grid grid-cols-5">
        {STEPS.map((s, i) => (
          <p key={s} className="tl-mono text-center text-[9.5px] font-semibold leading-tight text-ink sm:text-[11px]">
            {s}
            <span className="block font-mono text-[13px] text-ink-2 sm:text-[14px]">{step >= LAST ? countAt(i) : '·'}</span>
          </p>
        ))}
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Report label="The completion report says" value="9 of 12 finished" stamp="75% done" ok on={step >= STAMP_AT} rot="-3deg" />
        <Report label="What actually happened" value="4 came back, 2 passed" stamp="Not practiced" ok={false} on={step >= STAMP_AT} rot="4deg" />
      </div>
      <p className="mt-3 text-[11px] leading-snug text-ink-2">
        Illustration with an invented team. Each square stops at the last step that person reached; the number under a step counts who stopped there.
      </p>
    </div>
  )
}

/** Column and stacking slot for each person at this step. */
function layout(step: number) {
  const used = [0, 0, 0, 0, 0]
  const out: Record<string, { col: number; idx: number }> = {}
  for (const p of PEOPLE) {
    const col = Math.min(step, p.stop)
    out[p.id] = { col, idx: used[col] }
    used[col] += 1
  }
  return out
}

const countAt = (i: number) => PEOPLE.filter((p) => p.stop === i).length

type ReportProps = { label: string; value: string; stamp: string; ok: boolean; on: boolean; rot: string }

function Report({ label, value, stamp, ok, on, rot }: ReportProps) {
  return (
    <div className="flex min-h-[64px] items-center justify-between gap-3 border-2 border-ink bg-sheet px-3 py-2">
      <div>
        <p className="tl-mono text-[10px] font-semibold text-ink-2">{label}</p>
        <p className="text-[15px] font-semibold leading-snug text-ink">{value}</p>
      </div>
      <span
        className={`tl-stamp shrink-0 bg-sheet ${ok ? 'text-stamp-green' : 'text-stamp-red'}`}
        style={{ ...stampStyle(on, 0, rot), mixBlendMode: 'normal' }}
      >
        {stamp}
      </span>
    </div>
  )
}
