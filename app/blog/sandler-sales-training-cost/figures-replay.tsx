'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// the first minute of a discovery call, with and without an up-front contract
// ------------------------------------------------------------------------------
const ELEMENTS = ['Time', 'Purpose', 'Their agenda', 'Your agenda', 'Outcome'] as const
type Element = (typeof ELEMENTS)[number]
type Turn = { who: 'rep' | 'buyer'; text: string; hits?: Element; miss?: string }
type Path = 'pitch' | 'ufc'

// Example dialogue written for this post. The five elements are Sandler’s.
const PATHS: Record<Path, Turn[]> = {
  pitch: [
    { who: 'rep', text: 'Thanks for taking the call! How’s your week going?' },
    { who: 'buyer', text: 'Busy. What did you want to show me?' },
    { who: 'rep', text: 'Let me walk you through the platform and a couple of case studies.', miss: 'Pitches first' },
    { who: 'buyer', text: 'Looks interesting. Send me something and I’ll look it over.' },
    { who: 'rep', text: 'Sure, I’ll follow up next week.', miss: 'No next step' },
  ],
  ufc: [
    { who: 'rep', text: 'Thanks for the time. We booked 30 minutes. Does that still work?', hits: 'Time' },
    { who: 'buyer', text: 'I have a hard stop at 2:30, so yes.' },
    { who: 'rep', text: 'The reason for the call is to see whether your scheduling problem is one we solve.', hits: 'Purpose' },
    { who: 'rep', text: 'What would make today worth your time?', hits: 'Their agenda' },
    { who: 'buyer', text: 'Knowing if this can handle our shift rules.' },
    { who: 'rep', text: 'Got it. I’ll ask how you schedule today and what it costs you.', hits: 'Your agenda' },
    { who: 'rep', text: 'At the end, you tell me if it’s worth a second look or not. A no is fine. Fair?', hits: 'Outcome' },
    { who: 'buyer', text: 'Fair. If it can’t handle union rules, it’s a no.' },
  ],
}

const TICK_MS = 1150

export function UpFrontContractReplay() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [path, setPath] = useState<Path>('ufc')
  const [run, setRun] = useState(0)
  const turns = PATHS[path]
  const step = useStepper(inView, turns.length, TICK_MS, `${path}-${run}`)
  const shown = turns.slice(0, step)
  const hit = new Set(shown.map((t) => t.hits).filter((h): h is Element => h !== undefined))
  const done = step >= turns.length

  return (
    <Figure
      title="The first minute of a discovery call: small talk vs an up-front contract"
      caption="Example dialogue written for this post. The checklist uses the five elements of an up-front contract as a Sandler office describes them: purpose, the other person’s agenda, your agenda, time, and outcome, where the outcome may be a no."
      source="Mike Crandall, “The importance of an up-front contract,” Sandler (customgrowth office blog)."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Path>
            label="Opening style"
            value={path}
            onChange={setPath}
            options={[
              { value: 'pitch', label: 'Small talk, then pitch' },
              { value: 'ufc', label: 'Up-front contract' },
            ]}
          />
          <button type="button" className="tl-btn tl-btn-sm" onClick={() => setRun((r) => r + 1)}>
            Replay ↺
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-[1fr_170px]">
          <ol className="min-h-[340px] space-y-2.5 border-2 border-ink bg-paper p-3 sm:p-4">
            <li className="tl-mono text-[10px] text-ink-2">Discovery call, 2:00 PM. 30 minutes booked.</li>
            {shown.map((t, i) => (
              <li
                key={`${path}-${run}-${i}`}
                className={`blog-fade-up flex flex-col gap-1 ${t.who === 'rep' ? 'items-end text-right' : 'items-start'}`}
              >
                <span className="tl-mono text-[9.5px] text-ink-2">{t.who === 'rep' ? 'Rep' : 'Buyer'}</span>
                <p
                  className={`max-w-[92%] border-2 border-ink px-3 py-2 text-left text-[14px] leading-snug text-ink ${
                    t.who === 'buyer' ? 'bg-sheet' : t.miss ? 'bg-peach' : t.hits ? 'bg-mint' : 'bg-sky-soft'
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
            <p className="tl-mono mb-2.5 text-[10.5px] font-semibold text-ink">Up-front contract</p>
            <ul className="flex flex-wrap gap-1.5 sm:block sm:space-y-1.5">
              {ELEMENTS.map((e) => {
                const on = hit.has(e)
                return (
                  <li
                    key={e}
                    className={`flex items-center justify-between gap-2 border-2 border-ink px-2 py-1 text-[12px] sm:text-[12.5px] transition-colors duration-500 ${
                      on ? 'bg-mint text-ink' : 'bg-paper text-ink-2'
                    }`}
                  >
                    {e}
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
                className={`tl-stamp ml-3 mt-2 px-2 py-1 text-[10px] sm:ml-0 ${path === 'ufc' ? 'text-stamp-green' : 'text-stamp-red'}`}
                style={stampStyle(true, 0.2, path === 'ufc' ? '-5deg' : '5deg')}
              >
                {path === 'ufc' ? 'Clear next step' : 'Think-it-over'}
              </span>
            )}
          </div>
        </div>
      </div>
    </Figure>
  )
}
