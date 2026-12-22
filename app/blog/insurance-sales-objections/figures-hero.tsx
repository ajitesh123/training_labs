'use client'

import { useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: one sentence, three lines of business, three different replies
// ------------------------------------------------------------------------------
type Lane = { line: string; fill: string; means: string; reply: string; dont: string; rule: string }

const LANES: Lane[] = [
  {
    line: 'Life',
    fill: 'bg-sky',
    means: 'I guessed the price.',
    reply: '“What number did you have in mind? Let’s price a policy you could start with today.”',
    dont: '“You’ll get this rate for sure.”',
    rule: 'No rate promise',
  },
  {
    line: 'Home and auto',
    fill: 'bg-butter',
    means: 'My bill really went up.',
    reply: '“Let’s put this renewal next to last year’s and see what changed. Then I’ll shop it.”',
    dont: '“I can definitely get it lower.”',
    rule: 'Quote first',
  },
  {
    line: 'Medicare',
    fill: 'bg-mint',
    means: 'I can’t take on another premium.',
    reply: '“This plan has a $0 monthly premium. Let’s check your copays and your drugs.”',
    dont: '“This plan is free.”',
    rule: 'Banned word',
  },
]

// Step 1 prints the client line; each lane then takes three steps: meaning, reply, stamp.
const STEPS = 1 + LANES.length * 3
const STEP_MS = 700

export function ThreeLinesHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const step = useStepper(inView, STEPS + 1, STEP_MS, 'hero')
  const at = (lane: number, part: number) => step > 1 + lane * 3 + part

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ One objection, three lines of business ]</p>
      <div className="mx-auto mt-4 max-w-md border-2 border-ink bg-peach px-4 py-3 text-center">
        <p className="tl-mono text-[10px] font-semibold text-ink-2">Client</p>
        <p className="text-[19px] font-semibold text-ink sm:text-[22px]" style={printStyle(step > 0, 0)}>
          “That’s too expensive.”
        </p>
      </div>
      <div className="h-4 md:hidden" aria-hidden />
      <div className="relative hidden h-7 md:block" aria-hidden>
        <span className="absolute left-1/2 top-0 h-3 w-0.5 -translate-x-1/2 bg-ink" />
        <span
          className={`absolute left-[16.66%] right-[16.66%] top-3 border-t-2 border-ink transition-transform duration-500 ${
            at(0, 0) ? 'scale-x-100' : 'scale-x-0'
          }`}
        />
        {['left-[16.66%]', 'left-1/2', 'left-[83.33%]'].map((pos, i) => (
          <span
            key={pos}
            className={`absolute top-3 w-0.5 -translate-x-1/2 bg-ink transition-[height] duration-500 ${pos} ${at(i, 0) ? 'h-4' : 'h-0'}`}
          />
        ))}
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {LANES.map((l, i) => (
          <div key={l.line} className={`flex flex-col border-2 border-ink bg-paper transition-opacity duration-500 ${at(i, 0) ? 'opacity-100' : 'opacity-25'}`}>
            <p className={`tl-mono border-b-2 border-ink px-3 py-1.5 text-[11px] font-bold text-ink ${l.fill}`}>{l.line}</p>
            <div className="flex flex-1 flex-col gap-2.5 p-3">
              <p className="text-[13.5px] text-ink-2">
                Usually means: <span className="font-semibold text-ink">{l.means}</span>
              </p>
              <p className="text-[14px] font-medium leading-snug text-ink" style={printStyle(at(i, 1), 0)}>
                {l.reply}
              </p>
              <div className="mt-auto border-t-2 border-dashed border-ink/40 pt-2">
                <p className="text-[13px] text-ink-2">
                  Not: <span className="line-through decoration-stamp-red decoration-2">{l.dont}</span>
                </p>
                <span className="tl-stamp mt-2 max-w-full text-stamp-red" style={stampStyle(at(i, 2), 0, i % 2 ? '4deg' : '-4deg')}>
                  {l.rule}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[11px] leading-snug text-ink-2">
        Replies written for this post as examples. Calling a $0 premium “free” is banned by 42 CFR 422.2262; the life and home lines follow
        from state unfair trade practices laws, which vary by state.
      </p>
    </div>
  )
}
