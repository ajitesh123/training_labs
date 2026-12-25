'use client'

import { useInView } from '@/components/blog/figures'
import { hlStyle, printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: one 20-minute station, answers scored as they land, the weak one retried
// ------------------------------------------------------------------------------
const PHASES = [
  { label: 'Greet', min: 2, at: 1, fill: 'bg-sky' },
  { label: 'Interview', min: 12, at: 2, fill: 'bg-butter' },
  { label: 'Feedback', min: 4, at: 12, fill: 'bg-peach' },
  { label: 'Retry', min: 2, at: 16, fill: 'bg-mint' },
] as const

type Turn = { q: string; a: string; mark?: string; stamp: string; good: boolean; at: number }

const TURNS: Turn[] = [
  {
    q: 'Tell me about a time you worked on a team.',
    a: 'Our chemistry lab results were off, so I offered to re-run the measurements before we wrote it up.',
    mark: 'I offered to re-run the measurements',
    stamp: 'Real example',
    good: true,
    at: 2,
  },
  { q: 'What days and hours can you work?', a: 'Weekdays 4 to 7, and Saturdays 9 to 5.', stamp: 'Specific', good: true, at: 6 },
  { q: 'Why should we hire you?', a: 'I’m a hard worker and I’m good with people.', stamp: 'Claim, no example', good: false, at: 9 },
]

const RUBRIC = [
  { label: 'Example in each answer', score: 2 },
  { label: 'Linked to the job', score: 2 },
  { label: 'Delivery', score: 3 },
  { label: 'Asked a question back', score: 1 },
]

const STEP_MS = 480
const LAST = 18

export function StationHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const step = useStepper(inView, LAST, STEP_MS, 'hero')
  const at = (n: number) => step >= n

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ One mock interview station: 20 minutes, one retry ]</p>

      <div className="mt-4 flex h-7 border-2 border-ink bg-paper">
        {PHASES.map((p) => (
          <div
            key={p.label}
            className="relative border-r-2 border-ink last:border-r-0"
            style={{ width: `${(p.min / 20) * 100}%` }}
          >
            <div
              className={`absolute inset-y-0 left-0 transition-[width] duration-700 ease-out ${p.fill}`}
              style={{ width: at(p.at) ? '100%' : '0%' }}
            />
            <span className="tl-mono relative z-10 hidden h-full items-center justify-center truncate px-0.5 text-[10px] font-bold text-ink sm:flex">
              {p.label} {p.min}m
            </span>
          </div>
        ))}
      </div>
      <div className="tl-mono mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[9.5px] font-bold text-ink-2 sm:hidden">
        {PHASES.map((p) => (
          <span key={p.label}>
            <span className={`mr-1 inline-block h-2.5 w-2.5 border border-ink ${p.fill}`} />
            {p.label} {p.min}m
          </span>
        ))}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-[1.55fr_1fr]">
        <div className="border-2 border-ink bg-sheet p-3 sm:p-4">
          <p className="tl-mono border-b-2 border-ink pb-2 text-[10px] font-bold text-ink-2">
            Station 4 · Grade 11 · Goal: first job at a grocery store
          </p>
          <div className="mt-3 space-y-3">
            {TURNS.map((t) => (
              <div key={t.q}>
                <p className="text-[12.5px] font-semibold leading-snug text-ink" style={printStyle(at(t.at), 0)}>
                  Q: {t.q}
                </p>
                <p className="mt-0.5 text-[13px] leading-snug text-ink-2" style={printStyle(at(t.at + 1), 0)}>
                  {t.mark ? (
                    <>
                      “Our chemistry lab results were off, so{' '}
                      <span className="tl-mark text-ink" style={hlStyle(at(t.at + 2), 0)}>
                        {t.mark}
                      </span>{' '}
                      before we wrote it up.”
                    </>
                  ) : (
                    `“${t.a}”`
                  )}
                </p>
                <span
                  className={`tl-stamp mt-1.5 ${t.good ? 'text-stamp-green' : 'text-stamp-red'}`}
                  style={stampStyle(at(t.at + (t.mark ? 3 : 2)), 0, t.good ? '-4deg' : '3deg')}
                >
                  {t.stamp}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="border-2 border-ink bg-paper p-3">
            <p className="tl-mono mb-2 text-[10px] font-bold text-ink-2">Volunteer’s rubric, 1 to 3</p>
            <div className="space-y-1.5">
              {RUBRIC.map((r, i) => (
                <div key={r.label} className="flex items-center justify-between gap-2">
                  <span className="text-[12px] leading-tight text-ink">{r.label}</span>
                  <span className="flex gap-1">
                    {[1, 2, 3].map((n) => (
                      <span
                        key={n}
                        className={`h-4 w-4 border-2 border-ink transition-colors duration-300 ${
                          at(12 + i) && n <= r.score ? (r.score === 1 ? 'bg-peach' : 'bg-sky') : 'bg-sheet'
                        }`}
                      />
                    ))}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div
            className={`border-2 border-ink bg-sheet p-3 transition-all duration-500 ${
              at(16) ? 'translate-y-0 opacity-100 shadow-[4px_4px_0_var(--color-ink)]' : 'translate-y-2 opacity-0'
            }`}
          >
            <p className="tl-mono text-[10px] font-bold text-ink-2">Retry: why should we hire you?</p>
            <p className="mt-1 text-[13px] leading-snug text-ink" style={printStyle(at(17), 0)}>
              “I pick my brother up from practice every weekday and haven’t been late once this year.”
            </p>
            <span className="tl-stamp mt-2 text-stamp-green" style={stampStyle(at(18), 0, '-5deg')}>
              Retry passed
            </span>
          </div>
        </div>
      </div>
      <p className="mt-3 text-[11px] leading-snug text-ink-2">
        Example station written for this post. Timings are our suggested format; the student and answers are invented.
      </p>
    </div>
  )
}
