'use client'

import { useInView } from '@/components/blog/figures'
import { hlStyle, printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: a binder of role tabs, one task card pulled out and signed off
// ------------------------------------------------------------------------------
const TABS = [
  { label: 'Start here', fill: 'bg-sky' },
  { label: 'Front desk', fill: 'bg-butter' },
  { label: 'Housekeeping', fill: 'bg-butter', open: true },
  { label: 'Food & drink', fill: 'bg-butter' },
  { label: 'Maintenance', fill: 'bg-butter' },
  { label: 'Night audit', fill: 'bg-butter' },
  { label: 'Safety & law', fill: 'bg-mint' },
  { label: 'Sign-off', fill: 'bg-peach' },
]

const STEPS = [
  'Knock three times and say “Housekeeping.”',
  'Wait ten seconds. Knock and announce again.',
  'Open the door a hand’s width and announce once more.',
  'If the guest is inside, stop at the door and ask.',
]

const STAGES = ['Read', 'Watched', 'With help', 'Alone', 'Signed off']
const STEP_MS = 450
const LAST = 17

export function BinderHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const step = useStepper(inView, LAST, STEP_MS, 'hero')
  const at = (n: number) => step >= n

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ A hotel staff training manual: tabs by role, one task per page ]</p>

      <div className="mt-4 grid gap-4 sm:grid-cols-[0.8fr_1.5fr]">
        <div className="relative border-2 border-l-[7px] border-ink bg-paper p-2.5">
          <p className="tl-mono mb-2 text-[10px] font-bold text-ink-2">The binder</p>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-1">
            {TABS.map((t, i) => (
              <div
                key={t.label}
                className={`tl-mono border-2 border-ink px-2 py-1 text-[9.5px] font-bold leading-tight text-ink transition-all duration-500 ease-out sm:text-[10.5px] ${t.fill} ${
                  at(1) ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'
                } ${t.open && at(3) ? 'shadow-[4px_4px_0_var(--color-ink)] sm:translate-x-2' : ''}`}
                style={{ transitionDelay: at(3) ? '0ms' : `${i * 90}ms` }}
              >
                {t.label}
              </div>
            ))}
          </div>
        </div>

        <div
          className={`flex flex-col border-2 border-ink bg-sheet p-3 transition-all duration-500 sm:p-4 ${
            at(3) ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
          }`}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-ink pb-2">
            <p className="font-mono text-[14px] font-bold uppercase leading-tight text-ink" style={printStyle(at(4), 0)}>
              HK-04 Guest in the room
            </p>
            <p className="tl-mono text-[9.5px] text-ink-2">Room attendant · checked by supervisor</p>
          </div>
          <ol className="mt-2.5 space-y-1">
            {STEPS.map((s, i) => (
              <li key={s} className="flex gap-2 text-[13px] leading-snug text-ink">
                <span className="font-mono text-[11px] font-bold text-ink-2">{i + 1}.</span>
                <span style={printStyle(at(5 + i), 0)}>{s}</span>
              </li>
            ))}
          </ol>
          <div className="mt-2.5 border-2 border-ink bg-paper px-2.5 py-2">
            <p className="tl-mono text-[9.5px] font-bold text-ink-2">The words</p>
            <p className="text-[13.5px] font-semibold leading-snug text-ink">
              <span className="tl-mark" style={hlStyle(at(9), 0)}>
                “Good morning, housekeeping. Would you like service now, or later today?”
              </span>
            </p>
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[12.5px] leading-snug text-ink-2" style={printStyle(at(10), 0)}>
              Never: walk in after a single knock.
            </p>
            <span className="tl-stamp text-stamp-red" style={stampStyle(at(10), 0.5, '4deg')}>
              Common miss
            </span>
          </div>

          <div className="mt-auto border-t-2 border-dashed border-ink/40 pt-2.5">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div className="grid grid-cols-5 gap-1">
                {STAGES.map((s, i) => (
                  <div key={s} className="text-center">
                    <div
                      className={`mx-auto mb-1 flex h-5 w-5 items-center justify-center border-2 border-ink font-mono text-[11px] font-bold transition-colors duration-300 ${
                        at(11 + i) ? (i === 4 ? 'bg-mint' : 'bg-sky') : 'bg-sheet'
                      }`}
                    >
                      {at(11 + i) ? '✓' : ''}
                    </div>
                    <p className="tl-mono text-[8px] leading-tight text-ink-2 sm:text-[9px]">{s}</p>
                  </div>
                ))}
              </div>
              <span className="tl-stamp text-stamp-green" style={stampStyle(at(16), 0.1, '-5deg')}>
                Signed off
              </span>
            </div>
          </div>
        </div>
      </div>
      <p className="mt-3 text-[11px] leading-snug text-ink-2">
        Example card written for this post. The knock count and wait are our suggestion, not a rule; use your property’s standard.
      </p>
    </div>
  )
}
