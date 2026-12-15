'use client'

import { useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// you are the observer: a warm conversation, and four things to mark
// ------------------------------------------------------------------------------
type Line = { who: 'Omar' | 'Dana'; text: string }
type Item = { ask: string; answer: boolean; why: string }

const LINES: Line[] = [
  { who: 'Omar', text: 'The new schedule doesn’t work for me.' },
  { who: 'Dana', text: 'Oh no, I’m sorry. What’s wrong with it?' },
  { who: 'Omar', text: 'It’s just… Wednesdays are hard now.' },
  { who: 'Dana', text: 'I totally get that. Could you swap with Lee? Lee loves Wednesdays.' },
  { who: 'Omar', text: 'Maybe. Yeah. I’ll ask.' },
  { who: 'Dana', text: 'Great. I’m so glad you came to me!' },
]
const ITEMS: Item[] = [
  { ask: 'Dana asked a question before offering a fix', answer: true, why: '“What’s wrong with it?”' },
  { ask: 'Dana asked a second question, about the answer', answer: false, why: 'Omar gave an opening. Dana went straight to Lee.' },
  { ask: 'Dana said the real problem back', answer: false, why: '“I totally get that” is not the problem. It is a noise.' },
  { ask: 'We know why Wednesdays are hard', answer: false, why: 'Read it again. Nobody ever says.' },
]

export function ObserverSheet() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const step = useStepper(inView, LINES.length, 850, 'talk')
  const [marks, setMarks] = useState<Record<number, boolean>>({})
  const ready = step >= LINES.length
  const finished = Object.keys(marks).length === ITEMS.length

  return (
    <Figure title="You are the observer. Mark what you heard, not whether you liked it" caption="An invented conversation, played from the schedule card above.">
      <div ref={ref}>
        <ol className="space-y-1.5">
          {LINES.map((l, i) => (
            <li
              key={i}
              className={`flex transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${l.who === 'Dana' ? 'justify-end' : ''} ${
                step > i ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
              }`}
            >
              <p className={`max-w-[86%] border-2 border-ink px-3 py-1.5 text-[15.5px] leading-snug text-ink ${l.who === 'Dana' ? 'bg-sky' : 'bg-sheet'}`}>
                <span className="tl-mono mr-1.5 text-[10px] font-semibold text-ink-2">{l.who}</span>
                {l.text}
              </p>
            </li>
          ))}
        </ol>
        <ul className={`mt-5 border-2 border-ink bg-paper transition-opacity duration-500 ${ready ? 'opacity-100' : 'opacity-0'}`}>
          {ITEMS.map((item, i) => (
            <Row key={item.ask} item={item} mark={marks[i]} onMark={(v) => setMarks((m) => ({ ...m, [i]: v }))} />
          ))}
        </ul>
        <div className="relative mt-4 min-h-[86px] border-2 border-ink bg-butter p-3.5 pr-[108px] sm:pr-[150px]">
          <p className="text-[15px] font-semibold leading-snug text-ink sm:text-[16px]">
            {finished
              ? 'Dana was warm, quick and kind, and learned nothing. On a 1 to 5 scale most people would give her a 4. The sheet gives her one out of four, and tells her which sentence to add.'
              : 'Mark all four lines to see how Dana did.'}
          </p>
          <span
            className="tl-stamp absolute right-4 top-1/2 -mt-[18px] bg-sheet text-[16px] text-stamp-red sm:right-6 sm:text-[21px]"
            style={{ ...stampStyle(finished, 0.1, '-6deg'), mixBlendMode: 'normal' }}
          >
            1 of 4
          </span>
        </div>
      </div>
    </Figure>
  )
}

type RowProps = { item: Item; mark: boolean | undefined; onMark: (v: boolean) => void }

function Row({ item, mark, onMark }: RowProps) {
  const marked = mark !== undefined
  const right = mark === item.answer
  return (
    <li className="border-t-2 border-ink px-3 py-2.5 first:border-t-0 sm:px-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[15px] font-semibold leading-snug text-ink">{item.ask}</p>
        <div role="group" aria-label={item.ask} className="flex shrink-0 gap-1.5">
          {[true, false].map((v) => (
            <button
              key={String(v)}
              type="button"
              aria-pressed={mark === v}
              onClick={() => onMark(v)}
              className={`tl-mono w-[44px] cursor-pointer border-2 border-ink py-1.5 text-[11.5px] font-semibold transition-colors ${
                mark === v ? 'bg-ink text-sheet' : 'bg-sheet text-ink hover:bg-butter'
              }`}
            >
              {v ? 'Yes' : 'No'}
            </button>
          ))}
        </div>
      </div>
      {marked && (
        <p className="blog-fade-up mt-1 text-[13.5px] leading-snug text-ink-2">
          <span className={`tl-mono mr-1.5 text-[10.5px] font-bold ${right ? 'text-stamp-green' : 'text-stamp-red'}`}>
            {right ? 'Same as us' : `We marked ${item.answer ? 'yes' : 'no'}`}
          </span>
          {item.why}
        </p>
      )}
    </li>
  )
}
