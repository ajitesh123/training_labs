'use client'

import { CountUp, useInView } from '@/components/blog/figures'
import { stampStyle } from './fx'

// ------------------------------------------------------------------------------
// hero: the same question, three gaps before the answer
// ------------------------------------------------------------------------------
// Gaps: people, median 0.1 s (Stivers et al., PNAS 2009); speech-to-speech and
// cascaded medians 1.4 s and 4.2 s (Conversation Coach, EMNLP Industry 2026).
type Lane = { who: string; gap: number; fill: string; stamp?: { text: string; good: boolean } }

const LANES: Lane[] = [
  { who: 'Two people', gap: 0.1, fill: 'bg-mint', stamp: { text: 'Feels live', good: true } },
  { who: 'Speech-to-speech AI', gap: 1.4, fill: 'bg-butter' },
  { who: 'Cascaded AI pipeline', gap: 4.2, fill: 'bg-peach', stamp: { text: 'Feels broken', good: false } },
]

const SAY = 2.2
const REPLY = 1.6
const AXIS = 8.4
const at = (s: number) => `${(s / AXIS) * 100}%`
const LANE_STEP = 0.7

export function GapHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-4 pb-6 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-8"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ You stop talking. How long until the reply? ]</p>
        <p className="tl-mono text-[10.5px] text-ink-2">Median gap</p>
      </div>
      <div className="relative">
        <div
          aria-hidden
          className="absolute -bottom-1 -top-2 z-10 border-l-2 border-dashed border-stamp-red"
          style={{ left: at(SAY + 2) }}
        >
          <span className="tl-mono absolute -top-1 left-1.5 whitespace-nowrap bg-sheet px-1 text-[9.5px] font-semibold text-stamp-red">
            2 s: “hello?”
          </span>
        </div>
        <div className="space-y-5 pt-4">
          {LANES.map((l, i) => {
            const t0 = 0.2 + i * LANE_STEP
            return (
              <div key={l.who}>
                <div className="mb-1.5 flex items-baseline justify-between gap-3">
                  <p className="tl-mono text-[10.5px] font-semibold text-ink">{l.who}</p>
                  <p className="font-mono text-sm font-bold text-ink">
                    <CountUp value={inView ? l.gap : 0} start={inView} format={(n) => `${n.toFixed(1)} s`} durationMs={1200} />
                  </p>
                </div>
                <div className="relative h-8 border-2 border-ink bg-paper">
                  <div
                    className="absolute inset-y-0 left-0 origin-left border-r-2 border-ink bg-sky transition-transform duration-700 ease-out motion-reduce:transition-none"
                    style={{ width: at(SAY), transform: inView ? 'scaleX(1)' : 'scaleX(0)', transitionDelay: `${t0}s` }}
                  >
                    <span className="tl-mono absolute left-1.5 top-1/2 -translate-y-1/2 text-[9px] text-ink">You</span>
                  </div>
                  <div
                    className="absolute inset-y-[9px] border-y-2 border-dashed border-ink/50 transition-opacity duration-500"
                    style={{ left: at(SAY), width: at(l.gap), opacity: inView ? 1 : 0, transitionDelay: `${t0 + 0.6}s` }}
                  />
                  <div
                    className={`absolute inset-y-0 origin-left border-x-2 border-ink transition-transform duration-700 ease-out motion-reduce:transition-none ${l.fill}`}
                    style={{
                      left: at(SAY + l.gap),
                      width: at(REPLY),
                      transform: inView ? 'scaleX(1)' : 'scaleX(0)',
                      transitionDelay: `${t0 + 0.6 + l.gap * 0.15}s`,
                    }}
                  >
                    <span className="tl-mono absolute left-1.5 top-1/2 -translate-y-1/2 text-[9px] text-ink">Reply</span>
                  </div>
                  {l.stamp && (
                    <span
                      className="absolute top-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 sm:block"
                      style={{ left: l.gap > 2 ? at(SAY + l.gap * 0.8) : at(SAY + l.gap + REPLY + 1.7) }}
                    >
                      <span
                        className={`tl-stamp text-[9px] sm:text-[10px] ${l.stamp.good ? 'text-stamp-green' : 'text-stamp-red'}`}
                        style={stampStyle(inView, t0 + 1.4 + l.gap * 0.15, l.stamp.good ? '-4deg' : '5deg')}
                      >
                        {l.stamp.text}
                      </span>
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
        <div className="tl-mono mt-2 flex justify-between text-[9.5px] text-ink-2">
          {[0, 2, 4, 6, 8].map((n) => (
            <span key={n}>{n} s</span>
          ))}
        </div>
      </div>
      <p className="mt-4 max-w-xl text-[13px] leading-snug text-ink-2">
        Most replies between people start within 200 ms. The two AI lanes are medians from one 2026 study
        that built the same coaching tool both ways. Past about two seconds, callers start talking again.
      </p>
    </div>
  )
}
