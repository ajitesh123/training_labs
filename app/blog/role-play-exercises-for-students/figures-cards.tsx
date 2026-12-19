'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// the same situation as a script and as two role cards
// ------------------------------------------------------------------------------
type View = 'script' | 'cards'

const SCRIPT = [
  ['Sam', 'Can I copy your science homework?'],
  ['Alex', 'No, I don’t think that’s a good idea.'],
  ['Sam', 'Please, everyone does it.'],
  ['Alex', 'I’ll help you at lunch instead.'],
  ['Sam', 'Okay, thanks.'],
] as const

const CARDS = [
  { who: 'Card A · Alex', fill: 'bg-butter', text: 'A friend asks to copy your homework. You do not want to share it, and you want to stay friends.' },
  { who: 'Card B · Sam', fill: 'bg-sky', text: 'You forgot the homework and you are stressed. Push twice. Alex has not seen this card.' },
] as const

const DECISIONS = ['How to say no without a lecture', 'What to offer instead', 'Whether to hold the no when Sam pushes again'] as const

export function ScriptVsCards() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [view, setView] = useState<View>('script')
  const live = useReplay(inView, view)
  const decisions = view === 'script' ? 0 : DECISIONS.length

  return (
    <Figure
      title="Same situation, two handouts: what does the student have to decide?"
      caption="Example built from exercise 2 below. The count is what Alex must work out in the moment; with a script, the lines are already written."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<View>
            label="Handout"
            value={view}
            onChange={setView}
            options={[
              { value: 'script', label: 'A script' },
              { value: 'cards', label: 'Two role cards' },
            ]}
          />
          <p className="text-sm text-ink-2">
            Decisions Alex makes:{' '}
            <CountUp value={decisions} start={inView} durationMs={500} className="font-mono text-lg font-bold text-ink" />
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-[1.4fr_1fr]">
          {view === 'script' ? (
            <div className="border-2 border-ink bg-paper p-3">
              <p className="tl-mono mb-2 text-[10px] font-semibold text-ink-2">Both students get this page</p>
              <ol className="space-y-1.5">
                {SCRIPT.map(([who, line], i) => (
                  <li key={line} className="text-[13.5px] leading-snug text-ink" style={printStyle(live, i * 0.3)}>
                    <span className="tl-mono mr-2 text-[10.5px] font-semibold">{who}:</span>
                    {line}
                  </li>
                ))}
              </ol>
            </div>
          ) : (
            <div className="grid gap-2">
              {CARDS.map((c, i) => (
                <div
                  key={c.who}
                  className={`border-2 border-ink p-3 transition-all duration-500 motion-reduce:transition-none ${c.fill} ${
                    live ? 'translate-x-0 opacity-100' : '-translate-x-3 opacity-0'
                  }`}
                  style={{ transitionDelay: `${i * 200}ms` }}
                >
                  <p className="tl-mono text-[10px] font-semibold text-ink">{c.who}</p>
                  <p className="mt-1 text-[13.5px] leading-snug text-ink">{c.text}</p>
                </div>
              ))}
            </div>
          )}
          <div className="border-2 border-ink bg-sheet p-3">
            <p className="tl-mono mb-2 text-[10px] font-semibold text-ink-2">What Alex has to work out</p>
            {view === 'script' ? (
              <p className="text-[13.5px] text-ink-2">Nothing. Every line is already on the page.</p>
            ) : (
              <ul className="space-y-1.5">
                {DECISIONS.map((d, i) => (
                  <li
                    key={d}
                    className={`flex gap-2 text-[13.5px] leading-snug text-ink ${live ? 'blog-fade-up' : 'opacity-0'}`}
                    style={{ animationDelay: `${500 + i * 250}ms` }}
                  >
                    <span className="font-mono font-bold">{i + 1}.</span>
                    {d}
                  </li>
                ))}
              </ul>
            )}
            <span
              className={`tl-stamp mt-4 ${view === 'script' ? 'text-stamp-red' : 'text-stamp-green'}`}
              style={stampStyle(live, view === 'script' ? 1.7 : 1.4, view === 'script' ? '4deg' : '-4deg')}
            >
              {view === 'script' ? 'Reading aloud' : 'A real conversation'}
            </span>
          </div>
        </div>
      </div>
    </Figure>
  )
}
