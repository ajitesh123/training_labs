'use client'

import { useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: an expired listing call, turn by turn, with both pushes flagged
// ------------------------------------------------------------------------------
type Turn = { who: 'agent' | 'owner'; secs: number; text: string; push?: string }

const TURNS: Turn[] = [
  { who: 'agent', secs: 8, text: 'Hi, this is Dana from Elm Street Realty. I saw your listing expired yesterday. Do you have one minute?' },
  { who: 'owner', secs: 5, text: 'We’re not interested. We’re taking it off the market.', push: 'Push 1' },
  { who: 'agent', secs: 7, text: 'That’s fair. Is the move still happening, or did plans change?' },
  { who: 'owner', secs: 6, text: 'We still have to move. We’re just done with agents.', push: 'Push 2' },
  { who: 'agent', secs: 14, text: 'Makes sense. Can I text you the three sales near you that closed while you were listed? No meeting.' },
  { who: 'owner', secs: 3, text: 'Fine. Send them.' },
]

const TOTAL = TURNS.reduce((s, t) => s + t.secs, 0)
const MARKS = [
  { label: 'Asks about the move before pitching', at: 3 },
  { label: 'Offers one thing that needs no meeting', at: 5 },
  { label: 'Says nothing about the last agent', at: 6 },
]
const FILL = { agent: 'bg-sky', owner: 'bg-peach' }
const STEP_MS = 800
const LAST = 8

export function CallTimelineHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const step = useStepper(inView, LAST, STEP_MS, 'hero')
  const at = (n: number) => step >= n

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ An expired listing call: two pushes, one next step ]</p>

      <div className="relative mt-9">
        <div className="flex h-8 w-full border-2 border-ink bg-paper">
          {TURNS.map((t, i) => {
            return (
              <div
                key={i}
                className={`relative h-full border-r-2 border-ink transition-[width,opacity] duration-700 ease-out last:border-r-0 ${FILL[t.who]} ${
                  at(i + 1) ? 'opacity-100' : 'border-r-0 opacity-0'
                }`}
                style={{ width: at(i + 1) ? `${(t.secs / TOTAL) * 100}%` : '0%' }}
              >
                {t.push && (
                  <span
                    className={`tl-mono absolute -top-7 left-0 whitespace-nowrap border-2 border-stamp-red bg-sheet px-1 text-[9.5px] font-bold text-stamp-red transition-opacity duration-300 ${
                      at(i + 1) ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {t.push}
                  </span>
                )}
              </div>
            )
          })}
        </div>
        <div className="tl-mono mt-1 flex justify-between text-[9.5px] text-ink-2">
          <span>0:00</span>
          <span>0:{String(TOTAL).padStart(2, '0')}</span>
        </div>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-[1.5fr_1fr]">
        <ol className="space-y-1.5">
          {TURNS.map((t, i) => (
            <li key={i} className="grid grid-cols-[52px_1fr] items-start gap-2">
              <span className={`tl-mono border-2 border-ink px-1 py-0.5 text-center text-[9.5px] font-bold text-ink ${FILL[t.who]}`}>
                {t.who === 'agent' ? 'Agent' : 'Owner'}
              </span>
              <p className={`text-[13.5px] leading-snug text-ink ${t.who === 'owner' ? 'font-semibold' : ''}`} style={printStyle(at(i + 1), 0)}>
                {t.text}
              </p>
            </li>
          ))}
        </ol>

        <div className="flex flex-col border-2 border-ink bg-paper p-3">
          <p className="tl-mono mb-2 text-[10.5px] font-bold text-ink">Pass marks</p>
          <ul className="space-y-2">
            {MARKS.map((m) => (
              <li key={m.label} className="flex items-start gap-2 text-[13px] leading-snug text-ink">
                <span
                  className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border-2 border-ink font-mono text-[11px] font-bold leading-none transition-colors duration-300 ${
                    at(m.at) ? 'bg-mint' : 'bg-sheet'
                  }`}
                >
                  {at(m.at) ? '✓' : ''}
                </span>
                {m.label}
              </li>
            ))}
          </ul>
          <span className="tl-stamp mt-4 self-end text-stamp-green sm:mt-auto" style={stampStyle(at(7), 0.1, '-5deg')}>
            Next step: yes
          </span>
        </div>
      </div>
      <p className="mt-3 text-[11px] leading-snug text-ink-2">
        Example call written for this post. The names and timings are illustrations. Before a call like this, the number has to clear the
        Do Not Call check below.
      </p>
    </div>
  )
}
