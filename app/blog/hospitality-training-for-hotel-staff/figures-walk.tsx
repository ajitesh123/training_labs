'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// a sold-out night: walking a guest, improvised vs prepared
// ------------------------------------------------------------------------------
const CHECKS = ['Takes the guest aside', 'Honest apology', 'Room already booked', 'Night and car paid', 'Return planned'] as const
type Check = (typeof CHECKS)[number]
type Turn = { who: 'guest' | 'agent'; text: string; hits?: Check; miss?: string }
type Path = 'improvised' | 'prepared'

// Example dialogue written for this post; hotel and guest names are invented.
const PATHS: Record<Path, Turn[]> = {
  improvised: [
    { who: 'guest', text: 'Hi, checking in. The reservation is under Mehta.' },
    { who: 'agent', text: 'Hmm, we’re actually full tonight. Someone didn’t check out.', miss: 'Blames a guest, at the queue' },
    { who: 'guest', text: 'I have a confirmed booking.' },
    { who: 'agent', text: 'Let me call around and see who has a room.', miss: 'No plan ready' },
    { who: 'guest', text: 'So I just stand here at eleven at night?' },
  ],
  prepared: [
    { who: 'guest', text: 'Hi, checking in. The reservation is under Mehta.' },
    { who: 'agent', text: 'Welcome, Ms. Mehta. Could we talk here at the end of the desk?', hits: 'Takes the guest aside' },
    { who: 'agent', text: 'We sold more rooms than we have tonight. That’s our mistake, and I’m sorry.', hits: 'Honest apology' },
    { who: 'agent', text: 'I’ve booked you a king room at the Harbor Inn, five minutes away.', hits: 'Room already booked' },
    { who: 'agent', text: 'We’re paying for tonight, and a car is waiting outside.', hits: 'Night and car paid' },
    { who: 'guest', text: 'I have a meeting here at nine tomorrow.' },
    { who: 'agent', text: 'Then the car brings you back at eight, with your room ready. Here’s my direct line.', hits: 'Return planned' },
  ],
}

const TICK_MS = 1200

export function WalkTheGuestReplay() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [path, setPath] = useState<Path>('prepared')
  const [run, setRun] = useState(0)
  const turns = PATHS[path]
  const step = useStepper(inView, turns.length, TICK_MS, `${path}-${run}`)
  const shown = turns.slice(0, step)
  const hit = new Set(shown.map((t) => t.hits).filter((h): h is Check => h !== undefined))
  const done = step >= turns.length

  return (
    <Figure
      title="A sold-out night at 10:55 PM: walking a guest, improvised vs prepared"
      caption="Example dialogue written for this post. The checklist follows practices described by Gabor Forgacs in two articles on walking guests (arrange the room and transport before arrival, tell the guest away from the line, apologize, pay for the night and transport, follow up) and CoStar’s advice to bring multi-night guests back the next day. Brand standards vary, so check yours."
      source="Forgacs, “Walking guests” parts I and II (hosted by HospitalityLawyer.com); The New York Times (February 2019); CoStar (June 2017)."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Path>
            label="How the desk handles it"
            value={path}
            onChange={setPath}
            options={[
              { value: 'improvised', label: 'Improvised' },
              { value: 'prepared', label: 'Prepared in the afternoon' },
            ]}
          />
          <button type="button" className="tl-btn tl-btn-sm" onClick={() => setRun((r) => r + 1)}>
            Replay ↺
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-[1fr_180px]">
          <ol className="min-h-[330px] space-y-2.5 border-2 border-ink bg-paper p-3 sm:p-4">
            <li className="tl-mono text-[10px] text-ink-2">Front desk, 10:55 PM. Hotel oversold by two rooms. Three guests in line.</li>
            {shown.map((t, i) => (
              <li
                key={`${path}-${run}-${i}`}
                className={`blog-fade-up flex flex-col gap-1 ${t.who === 'agent' ? 'items-end text-right' : 'items-start'}`}
              >
                <span className="tl-mono text-[9.5px] text-ink-2">{t.who === 'agent' ? 'Desk agent' : 'Guest'}</span>
                <p
                  className={`max-w-[92%] border-2 border-ink px-3 py-2 text-left text-[14px] leading-snug text-ink ${
                    t.who === 'guest' ? 'bg-sheet' : t.miss ? 'bg-peach' : 'bg-mint'
                  }`}
                >
                  {t.text}
                </p>
                {t.miss && (
                  <span className="tl-stamp px-1.5 py-0.5 text-[9px] text-stamp-red" style={stampStyle(true, 0.35, '4deg')}>
                    {t.miss}
                  </span>
                )}
              </li>
            ))}
          </ol>

          <div className="order-first border-2 border-ink bg-sheet p-3 sm:order-none">
            <p className="tl-mono mb-2.5 text-[10.5px] font-semibold text-ink">Walk checklist</p>
            <ul className="flex flex-wrap gap-1.5 sm:block sm:space-y-1.5">
              {CHECKS.map((c) => {
                const on = hit.has(c)
                return (
                  <li
                    key={c}
                    className={`flex items-center justify-between gap-2 border-2 border-ink px-2 py-1 text-[12px] sm:text-[12.5px] transition-colors duration-500 ${
                      on ? 'bg-mint text-ink' : 'bg-paper text-ink-2'
                    }`}
                  >
                    {c}
                    <span className={`font-mono text-[11px] font-bold ${on ? 'text-stamp-green' : 'text-ink-2'}`}>{on ? '✓' : '·'}</span>
                  </li>
                )
              })}
            </ul>
            <p className="mt-2 inline-block font-mono text-2xl font-bold text-ink sm:mt-3 sm:block">
              {hit.size}
              <span className="text-sm text-ink-2"> / 5</span>
            </p>
            {done && (
              <span
                key={`end-${path}-${run}`}
                className={`tl-stamp ml-3 mt-2 px-2 py-1 text-[10px] sm:ml-0 ${path === 'prepared' ? 'text-stamp-green' : 'text-stamp-red'}`}
                style={stampStyle(true, 0.2, path === 'prepared' ? '-5deg' : '5deg')}
              >
                {path === 'prepared' ? 'Guest comes back' : 'One-star review'}
              </span>
            )}
          </div>
        </div>
      </div>
    </Figure>
  )
}
