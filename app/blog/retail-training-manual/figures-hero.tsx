'use client'

import { useState } from 'react'
import { useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: a manual sorted by topic, re-sorted into the order of a shift
// ------------------------------------------------------------------------------
const TOPICS = ['Store standards', 'Product knowledge', 'Selling', 'Point of sale', 'Loss prevention', 'Health and safety']

type Tab = { name: string; time: string; fill: string }

const SHIFT: Tab[] = [
  { name: 'Open', time: '8:30', fill: 'bg-sky-soft' },
  { name: 'Floor', time: '9:00', fill: 'bg-sky-soft' },
  { name: 'Till', time: 'all day', fill: 'bg-butter' },
  { name: 'Peak', time: '12:00', fill: 'bg-sky-soft' },
  { name: 'Close', time: '17:30', fill: 'bg-sky-soft' },
]

// the four till pages that hold the words people get wrong
const TILL_PAGES = ['No-receipt return', 'ID check: born on or before', 'Gift card scam check', 'Suspected theft: who to tell']

const STEP_MS = 480
// topics fade, five tabs print, the till opens, four pages print, the stamp lands
const LAST = 1 + SHIFT.length + 1 + TILL_PAGES.length + 1

export function ShiftManualHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const [run, setRun] = useState(0)
  const step = useStepper(inView, LAST, STEP_MS, `run-${run}`)
  const tillOpen = step >= SHIFT.length + 2

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ Same manual, sorted the way a shift happens ]</p>
        <button type="button" onClick={() => setRun((r) => r + 1)} className="tl-btn tl-btn-sm">
          Replay
        </button>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-[0.8fr_1.4fr]">
        <div>
          <p className="tl-mono mb-2 text-[10px] font-bold text-ink-2">Sorted by topic</p>
          <ul className="flex flex-wrap gap-1.5 sm:block sm:space-y-1.5">
            {TOPICS.map((t, i) => (
              <li
                key={t}
                className={`border-2 border-ink px-2 py-1 text-[11.5px] text-ink transition-all duration-500 sm:px-2.5 sm:py-1.5 sm:text-[12.5px] ${
                  step >= 1 ? 'translate-x-1 bg-paper text-ink-2 line-through decoration-ink/40' : 'bg-sheet'
                }`}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="tl-mono mb-2 text-[10px] font-bold text-ink-2">Sorted by the shift</p>
          <div className="grid grid-cols-5 gap-1">
            {SHIFT.map((s, i) => {
              const shown = step >= i + 2
              const isTill = s.name === 'Till'
              return (
                <div
                  key={s.name}
                  className={`border-2 border-ink px-1 py-1.5 text-center transition-all duration-300 ${
                    shown ? `${s.fill} opacity-100` : 'bg-paper opacity-0'
                  } ${isTill && tillOpen ? '-translate-y-1 shadow-[4px_4px_0_var(--color-ink)]' : ''}`}
                >
                  <p className="tl-mono text-[10px] font-bold text-ink sm:text-[11px]">{s.name}</p>
                  <p className="font-mono text-[9px] text-ink-2 sm:text-[10px]">{s.time}</p>
                </div>
              )
            })}
          </div>

          <div
            className={`relative mt-3 border-2 border-ink bg-paper p-3 transition-opacity duration-300 ${tillOpen ? 'opacity-100' : 'opacity-0'}`}
          >
            <p className="tl-mono mb-2 text-[10px] font-bold text-ink">Till pages, with the words to say</p>
            <ol className="space-y-1">
              {TILL_PAGES.map((p, i) => (
                <li key={p} className="flex gap-2 text-[13px] leading-snug text-ink">
                  <span className="tl-mono shrink-0 text-[10px] font-bold text-ink-2">{String(i + 1).padStart(2, '0')}</span>
                  <span style={printStyle(step >= SHIFT.length + 3 + i, 0)}>{p}</span>
                </li>
              ))}
            </ol>
            <span className="tl-stamp absolute -bottom-3 right-2 text-stamp-green" style={stampStyle(step >= LAST, 0.05, '-5deg')}>
              Pass mark on each
            </span>
          </div>
        </div>
      </div>
      <p className="mt-6 text-[11px] leading-snug text-ink-2">
        Example. The topic list mirrors the modules most free retail templates give; the shift order is what a new associate uses on a
        first solo shift. Times are illustrative.
      </p>
    </div>
  )
}
