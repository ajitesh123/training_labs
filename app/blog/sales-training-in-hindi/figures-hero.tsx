'use client'

import { useInView } from '@/components/blog/figures'
import { type Lang, TURNS } from './data'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: one call, the caller changes language, the counsellor follows
// ------------------------------------------------------------------------------
const STEP_MS = 1900
const FILL: Record<Lang, string> = { HI: 'bg-butter', EN: 'bg-sky', MIX: 'bg-mint' }
const LANG_NAME: Record<Lang, string> = { HI: 'Hindi', EN: 'English', MIX: 'Hinglish' }

export function MixedCallHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  const step = useStepper(inView, TURNS.length, STEP_MS, 'hero')
  const done = step >= TURNS.length

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-4 pb-6 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-8"
    >
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ One admissions call, four turns ]</p>
        <p className="tl-mono text-[10.5px] font-semibold text-ink">
          Turn {Math.max(step, 1)} / {TURNS.length}
        </p>
      </div>

      <div className="mb-5 grid grid-cols-4 border-2 border-ink bg-paper" aria-label="Language of each turn">
        {TURNS.map((t, i) => (
          <div
            key={i}
            className={`tl-mono border-r-2 border-ink py-1.5 text-center text-[10px] font-bold transition-colors duration-500 last:border-r-0 sm:text-[11px] ${
              step > i ? `${FILL[t.lang]} text-ink` : 'text-ink-2/40'
            }`}
          >
            {t.lang}
            <span className="hidden sm:inline"> · {LANG_NAME[t.lang]}</span>
          </div>
        ))}
      </div>

      <ol className="space-y-3">
        {TURNS.map((t, i) => {
          const on = step > i
          const now = step === i + 1
          return (
            <li
              key={i}
              className={`grid gap-2 transition-all duration-700 ease-out motion-reduce:transition-none sm:grid-cols-2 sm:gap-3 ${
                on ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-25'
              }`}
            >
              <div className="border-2 border-ink bg-paper p-2.5">
                <p className="tl-mono mb-1 text-[9.5px] font-bold text-ink-2">
                  Caller · <span className={`border border-ink px-1 text-ink ${FILL[t.lang]}`}>{t.lang}</span>
                </p>
                <p className="text-[13px] font-semibold leading-snug text-ink motion-reduce:![clip-path:none]" style={printStyle(on, 0.1)}>
                  {t.customer}
                </p>
                {t.customerMeaning && <p className="mt-0.5 hidden text-[11px] leading-snug text-ink-2 sm:block">{t.customerMeaning}</p>}
              </div>
              <div
                className={`flex flex-col border-2 border-ink p-2.5 ${on ? FILL[t.lang] : 'bg-paper'} ${
                  now ? 'shadow-[5px_5px_0_var(--color-ink)]' : ''
                }`}
              >
                <div className="mb-1 flex items-start justify-between gap-2">
                  <p className="tl-mono text-[9.5px] font-bold text-ink-2">Counsellor</p>
                  <span
                    className="tl-stamp -mt-0.5 shrink-0 px-1.5 py-1 text-[8.5px] text-stamp-green"
                    style={stampStyle(on, 1.4, i % 2 ? '4deg' : '-4deg')}
                  >
                    {t.stamp}
                  </span>
                </div>
                <p className="text-[13px] leading-snug text-ink motion-reduce:![clip-path:none]" style={printStyle(on, 0.7)}>
                  {t.reply}
                </p>
                {t.replyMeaning && <p className="mt-0.5 hidden text-[11px] leading-snug text-ink-2 sm:block">{t.replyMeaning}</p>}
              </div>
            </li>
          )
        })}
      </ol>

      <p className="tl-mono mt-5 border-2 border-ink bg-sheet py-1.5 text-center text-[10px] font-semibold text-ink sm:text-[11px]">
        <span className={done ? 'tl-hl px-1' : 'px-1'}>Follow the customer’s mix</span> · amounts in lakh · book the
        decider
      </p>
    </div>
  )
}
