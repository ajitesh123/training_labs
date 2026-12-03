'use client'

import { CountUp, useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: one 45-minute mock interview, scored, with a retry before the student leaves
// ------------------------------------------------------------------------------
const RUN = [
  { at: '00:00', text: 'Brief: the role, the format, what gets scored', kind: 'brief' },
  { at: '00:03', text: '“Tell me about yourself.”', kind: 'q' },
  { at: '00:08', text: '“Walk me through a project on your resume.”', kind: 'q' },
  { at: '00:14', text: '“Tell me about a time you missed a deadline.”', kind: 'q' },
  { at: '00:20', text: '“Why this company?”', kind: 'q' },
  { at: '00:25', text: 'Feedback: one strength, one fix', kind: 'feedback' },
  { at: '00:38', text: 'Retry the weakest answer', kind: 'retry' },
] as const

const ROWS = [
  { label: 'Structure', first: 3, retry: 3 },
  { label: 'Evidence', first: 2, retry: 3 },
  { label: 'Fit and research', first: 3, retry: 3 },
  { label: 'Delivery', first: 3, retry: 3 },
] as const

const TICK_MS = 600
const STEPS = RUN.length + 4

const DOT: Record<(typeof RUN)[number]['kind'], string> = {
  brief: 'bg-paper',
  q: 'bg-sky',
  feedback: 'bg-butter',
  retry: 'bg-mint',
}

export function MockInterviewSheetHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  const step = useStepper(inView, STEPS, TICK_MS, 'hero')
  const scored = step >= RUN.length - 1
  const retried = step >= RUN.length + 2
  const total = ROWS.reduce((s, r) => s + (retried ? r.retry : r.first), 0)

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-4 pb-6 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-8"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ Mock interview · 45 minutes ]</p>
        <p className="tl-mono text-[10.5px] text-ink-2">Final-year student · analyst role · example</p>
      </div>

      <div className="grid gap-5 md:grid-cols-[1.15fr_1fr]">
        <ol className="space-y-1.5 border-2 border-ink bg-paper p-3">
          {RUN.map((r, i) => (
            <li
              key={r.at}
              className={`flex items-start gap-2.5 transition-all duration-500 motion-reduce:transition-none ${
                step > i ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'
              }`}
            >
              <span className={`mt-1 h-3 w-3 shrink-0 border-[1.5px] border-ink ${DOT[r.kind]}`} />
              <span className="tl-mono w-11 shrink-0 pt-0.5 text-[10px] font-semibold text-ink-2">{r.at}</span>
              <span className={`text-[14px] leading-snug text-ink ${r.kind === 'retry' ? 'font-semibold' : ''}`}>{r.text}</span>
            </li>
          ))}
        </ol>

        <div className="border-2 border-ink bg-paper p-3">
          <p className="tl-mono mb-3 border-b-2 border-ink pb-2 text-[10.5px] font-semibold text-ink">Rubric · 1 to 4 each</p>
          <div className="space-y-2.5">
            {ROWS.map((r) => {
              const v = retried ? r.retry : r.first
              const bumped = retried && r.retry > r.first
              return (
                <div key={r.label} className="grid grid-cols-[110px_1fr] items-center gap-2">
                  <span className={`text-[13px] ${bumped ? 'font-semibold text-ink' : 'text-ink-2'}`}>{r.label}</span>
                  <span className="grid grid-cols-4 gap-1">
                    {[1, 2, 3, 4].map((n) => (
                      <span
                        key={n}
                        className={`h-4 border-[1.5px] border-ink transition-colors duration-500 motion-reduce:transition-none ${
                          scored && n <= v ? (bumped && n === v ? 'bg-mint' : 'bg-sky') : 'bg-sheet'
                        }`}
                        style={{ transitionDelay: scored ? `${n * 90}ms` : '0ms' }}
                      />
                    ))}
                  </span>
                </div>
              )
            })}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t-2 border-ink pt-3">
            <p className="text-sm text-ink-2">
              <CountUp value={scored ? total : 0} start={inView} className="font-mono text-2xl font-bold text-ink" /> / 16
            </p>
            <span className="relative h-8 min-w-[150px]">
              <span
                className="tl-stamp absolute right-0 top-0 text-[11px] text-ink"
                style={{ ...stampStyle(step >= RUN.length && !retried, 0.1, '-5deg'), visibility: retried ? 'hidden' : 'visible' }}
              >
                Almost ready
              </span>
              <span className="tl-stamp absolute right-0 top-0 text-[11px] text-stamp-green" style={stampStyle(retried, 0.2, '4deg')}>
                Ready · retry +1
              </span>
            </span>
          </div>
        </div>
      </div>

      <div className="tl-mono mt-5 grid grid-cols-3 gap-2 text-center text-[10px] font-semibold text-ink sm:text-[11px]">
        <p className="border-2 border-ink bg-sky py-1.5">4 questions</p>
        <p className="border-2 border-ink bg-butter py-1.5">1 fix named</p>
        <p className="border-2 border-ink bg-mint py-1.5">1 retry in the room</p>
      </div>
    </div>
  )
}
