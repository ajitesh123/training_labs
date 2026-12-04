'use client'

import { useState } from 'react'
import { CountUp, Figure, useInView } from '@/components/blog/figures'
import { stampStyle } from './fx'
import { callSeconds, FACTS, hasSlot, physicianReply, SLOT_FILL, SLOT_NAMES, SLOTS } from './sbar-case'

// ------------------------------------------------------------------------------
// build the call: pick what to say, hear what the physician says back
// ------------------------------------------------------------------------------
const START = ['lunch', 'now', 'history']

export function SbarCallBuilder() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [picked, setPicked] = useState<string[]>(START)
  const complete = SLOTS.every((s) => hasSlot(picked, s))
  const reply = physicianReply(picked)

  const toggle = (id: string) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))

  return (
    <Figure
      title="Build the call: choose what Dana says, and hear the reply"
      caption="Example case written for this post, not clinical guidance. Call length assumes about 150 spoken words a minute. The reply answers the first SBAR part that is missing."
    >
      <div ref={ref} className="grid gap-5 md:grid-cols-[1.15fr_1fr]">
        <div className="space-y-2">
          <p className="tl-mono mb-1 text-[10px] text-ink-2">Tap to add or remove</p>
          {FACTS.map((f, i) => {
            const on = picked.includes(f.id)
            const fill = f.slot ? SLOT_FILL[f.slot] : 'bg-paper'
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => toggle(f.id)}
                aria-pressed={on}
                className={`flex w-full cursor-pointer items-start gap-2.5 border-2 border-ink p-2.5 text-left text-[13.5px] leading-snug text-ink transition-all duration-200 ${
                  on ? `${fill} translate-x-0` : 'bg-sheet hover:bg-paper sm:translate-x-1.5'
                } ${inView ? 'blog-fade-up' : 'opacity-0'}`}
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border-2 border-ink bg-sheet font-mono text-[11px] font-bold leading-none">
                  {on ? '×' : '+'}
                </span>
                <span>{f.text}</span>
              </button>
            )
          })}
        </div>

        <div className="flex flex-col border-2 border-ink bg-paper p-4">
          <div className="mb-4 flex items-baseline justify-between">
            <p className="tl-mono text-[10.5px] font-semibold text-ink">The call</p>
            <p className="text-sm text-ink-2">
              <CountUp value={callSeconds(picked)} start={inView} durationMs={400} className="font-mono text-2xl font-bold text-ink" /> sec
            </p>
          </div>

          <ul className="mb-5 space-y-2">
            {SLOTS.map((s) => {
              const on = hasSlot(picked, s)
              return (
                <li key={s} className="flex items-center gap-2.5">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center border-2 border-ink font-mono text-sm font-bold text-ink transition-colors duration-300 ${
                      on ? SLOT_FILL[s] : 'border-dashed bg-sheet'
                    }`}
                  >
                    {s}
                  </span>
                  <span className={`text-sm ${on ? 'font-semibold text-ink' : 'text-ink-2'}`}>{SLOT_NAMES[s]}</span>
                  <span className={`tl-mono ml-auto text-[10px] font-semibold ${on ? 'text-stamp-green' : 'text-stamp-red'}`}>
                    {on ? 'Said' : 'Missing'}
                  </span>
                </li>
              )
            })}
          </ul>

          <div className="mt-auto border-t-2 border-ink pt-3">
            <p className="tl-mono mb-1 text-[9.5px] text-ink-2">Physician</p>
            <p key={reply} className="blog-fade-up min-h-[48px] text-[15px] font-semibold leading-snug text-ink">
              {reply}
            </p>
            <div className="mt-3 flex min-h-[30px] justify-end">
              <span
                key={String(complete)}
                className={`tl-stamp text-[11px] ${complete ? 'text-stamp-green' : 'text-stamp-red'}`}
                style={stampStyle(inView, 0.25, complete ? '-5deg' : '4deg')}
              >
                {complete ? 'Clear request' : 'Call back needed'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Figure>
  )
}
