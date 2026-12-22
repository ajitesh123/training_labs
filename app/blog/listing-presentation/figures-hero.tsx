'use client'

import { useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: five papers land on the kitchen table in order while the clock runs
// ------------------------------------------------------------------------------
type Who = 'seller' | 'both' | 'agent'
type Paper = { n: string; title: string; note: string; from: number; to: number; who: Who; rot: string; mark?: boolean }

const PAPERS: Paper[] = [
  { n: '01', title: 'Their goals', note: '“Move by June. Need enough for the new place.”', from: 0, to: 12, who: 'seller', rot: '-rotate-2' },
  { n: '02', title: 'Comps and range', note: '4 nearby sales, one price range', from: 12, to: 22, who: 'both', rot: 'rotate-1' },
  { n: '03', title: 'Net sheet', note: 'What they keep at three prices', from: 22, to: 28, who: 'both', rot: '-rotate-1' },
  { n: '04', title: 'Marketing plan', note: 'What happens in week one', from: 28, to: 35, who: 'agent', rot: 'rotate-2' },
  { n: '05', title: 'Agreement', note: 'Commissions are fully negotiable', from: 35, to: 42, who: 'both', rot: '-rotate-1', mark: true },
]

const TOTAL = 45
const FILL: Record<Who, string> = { seller: 'bg-butter', both: 'bg-mint', agent: 'bg-sky' }
const STEP_MS = 950

export function KitchenTableHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const step = useStepper(inView, PAPERS.length + 2, STEP_MS, 'table')
  const decided = step > PAPERS.length

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ A listing presentation: five papers, 45 minutes, seller first ]</p>
      <div className="mt-4 border-2 border-ink bg-peach p-3 sm:p-4">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {PAPERS.map((p, i) => {
            const on = step > i
            return (
              <div
                key={p.n}
                className={`flex flex-col border-2 border-ink bg-sheet p-2.5 transition-all duration-500 ease-out motion-reduce:transition-none ${p.rot} ${
                  on ? 'translate-y-0 opacity-100' : '-translate-y-5 opacity-0'
                } ${i === PAPERS.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}
              >
                <p className="tl-mono text-[10px] font-bold text-ink-2">
                  {p.n} · min {p.from} to {p.to}
                </p>
                <p className="mt-1 text-[14px] font-semibold leading-tight text-ink">{p.title}</p>
                <div className="my-2 space-y-1" aria-hidden>
                  <span className="block h-1 w-full bg-ink/15" />
                  <span className="block h-1 w-4/5 bg-ink/15" />
                </div>
                <p className="text-[12px] leading-snug text-ink">
                  <span className={p.mark && on ? 'tl-hl' : ''}>{p.note}</span>
                </p>
              </div>
            )
          })}
        </div>
      </div>
      <div className="mt-4 flex h-6 border-2 border-ink bg-paper" role="img" aria-label="A 45-minute timeline filling as each paper is discussed">
        {[...PAPERS, { n: '06', from: 42, to: 45, who: 'seller' as Who }].map((p, i) => (
          <div key={p.n} className="h-full border-r-2 border-ink last:border-r-0" style={{ width: `${((p.to - p.from) / TOTAL) * 100}%` }}>
            <div
              className={`h-full origin-left transition-transform duration-700 ease-out motion-reduce:transition-none ${FILL[p.who]} ${
                step > i ? 'scale-x-100' : 'scale-x-0'
              }`}
            />
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div className="tl-mono flex flex-wrap gap-x-4 gap-y-1 text-[10.5px] font-semibold text-ink">
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 border-2 border-ink bg-butter" />
            Seller talks most
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 border-2 border-ink bg-mint" />
            Back and forth
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 border-2 border-ink bg-sky" />
            Agent talks most
          </span>
        </div>
        <span className="tl-stamp text-stamp-green" style={stampStyle(decided, 0.3, '-5deg')}>
          Decision or dated next step
        </span>
      </div>
      <p className="mt-3 text-[11px] leading-snug text-ink-2">
        Example timings and notes. The last three minutes are the seller’s decision. The negotiable-commission statement is required in
        listing agreements under NAR’s practice changes of August 2024.
      </p>
    </div>
  )
}
