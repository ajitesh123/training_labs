'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle } from './fx'

// ------------------------------------------------------------------------------
// pick an opening line, then read the slip the employee writes
// ------------------------------------------------------------------------------
type Verdict = 'Landed' | 'Lost' | 'Wrong message'
type Opening = { say: string; slip: string; verdict: Verdict; why: string }
type Scene = { tab: string; meant: string; openings: Opening[] }

const SCENES: Scene[] = [
  {
    tab: 'The late report',
    meant: 'Two late reports. The next one is due on the 30th.',
    openings: [
      {
        say: '“You’re doing great, I just wanted a quick word about timings.”',
        slip: 'I’m doing great.',
        verdict: 'Lost',
        why: 'The praise was the clearest part, so that is what got written down.',
      },
      {
        say: '“Your reports are sloppy, and people have started to notice.”',
        slip: 'They think I’m sloppy. Who has been talking?',
        verdict: 'Wrong message',
        why: 'It landed, but on Sam and not on the date. Nothing here says what to do by the 30th.',
      },
      {
        say: '“Your last two reports were late, and the next one has to be in on the 30th. What changed this month?”',
        slip: 'Two late ones. Next is the 30th. They asked why.',
        verdict: 'Landed',
        why: 'Fact, date, then a real question. That question is also the only way to reach the hidden card.',
      },
    ],
  },
  {
    tab: 'No to a raise',
    meant: 'No raise before April.',
    openings: [
      {
        say: '“It’s a tricky time for budgets, but I hear you. Let me see what I can do.”',
        slip: 'They’re working on my raise!',
        verdict: 'Lost',
        why: 'A kind maybe is the cruelest answer. In April this becomes a broken promise.',
      },
      {
        say: '“No. Nobody’s getting one this year.”',
        slip: 'No. Update my résumé.',
        verdict: 'Wrong message',
        why: 'Clear, and it closed a door you meant to leave open. April never came up.',
      },
      {
        say: '“The answer today is no, because the budget is closed until April. Can we go through what would make your case strong by then?”',
        slip: 'No until April. Then we look at my case.',
        verdict: 'Landed',
        why: 'The no is the fifth word. Everything after it is useful.',
      },
    ],
  },
  {
    tab: 'The missed promotion',
    meant: 'You did not get it. The reason was client experience.',
    openings: [
      {
        say: '“So, we had some really strong candidates, and you were absolutely one of them…”',
        slip: 'Did I get it?',
        verdict: 'Lost',
        why: 'Dev is now holding their breath while you finish your paragraph.',
      },
      {
        say: '“You didn’t get it. Honestly, it’s probably for the best.”',
        slip: 'I didn’t get it. They never wanted me to.',
        verdict: 'Wrong message',
        why: 'The comfort did more harm than the news.',
      },
      {
        say: '“I have bad news about the job. It’s gone to Priya. The difference was client experience, and I’ll tell you exactly what I mean.”',
        slip: 'Not me. Client experience. They’ll explain.',
        verdict: 'Landed',
        why: 'One short warning, the news, the reason. Now you can stop talking.',
      },
    ],
  },
]
const STAMP_TONE: Record<Verdict, string> = {
  Landed: 'text-stamp-green',
  Lost: 'text-stamp-red',
  'Wrong message': 'text-stamp-red',
}

export function OpeningPicker() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [scene, setScene] = useState('0')
  const [pick, setPick] = useState(0)
  const { meant, openings } = SCENES[Number(scene)]
  const chosen = openings[pick]

  const changeScene = (next: string) => {
    setScene(next)
    setPick(0)
  }

  return (
    <Figure
      title="You speak first. Pick an opening and read the slip"
      caption="Invented conversations, written to show common openings. The slips are our guess at what most people would write."
    >
      <div ref={ref}>
        <Segmented<string>
          label="Situation"
          value={scene}
          onChange={changeScene}
          options={SCENES.map((s, i) => ({ value: String(i), label: s.tab }))}
        />
        <p className="mt-4 border-2 border-dashed border-ink bg-mint px-3.5 py-2.5 text-[15.5px] leading-snug text-ink">
          <span className="tl-mono mr-1.5 text-[10.5px] font-semibold text-ink-2">What must land</span>
          <strong>{meant}</strong>
        </p>
        <div role="group" aria-label="Opening line" className="mt-3 space-y-2">
          {openings.map((o, i) => (
            <button
              key={o.say}
              type="button"
              aria-pressed={pick === i}
              onClick={() => setPick(i)}
              className={`block w-full cursor-pointer border-2 border-ink px-3.5 py-2.5 text-left text-[16px] leading-snug text-ink transition-[background-color,box-shadow,transform] duration-200 ${
                pick === i ? '-translate-y-0.5 bg-butter shadow-[4px_4px_0_var(--color-ink)]' : 'bg-sheet hover:bg-paper'
              }`}
            >
              {o.say}
            </button>
          ))}
        </div>
        <Slip key={`${scene}-${pick}`} opening={chosen} on={inView} />
      </div>
    </Figure>
  )
}

/** The employee's note: torn top edge, ruled lines, one sentence that writes itself. */
function Slip({ opening, on }: { opening: Opening; on: boolean }) {
  return (
    <div className="mt-5">
      <div className="relative border-2 border-ink bg-sheet px-4 pb-4 pt-3">
        <div aria-hidden className="absolute inset-x-3 -top-[7px] flex justify-between">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className="h-3 w-3 rounded-full border-2 border-ink bg-paper" />
          ))}
        </div>
        <p className="tl-mono mt-2 text-[10.5px] font-semibold text-ink-2">The slip: what I heard</p>
        <div className="mt-1 flex min-h-[76px] flex-col justify-center border-b-2 border-ink/15 pr-2 sm:min-h-[64px] sm:pr-[190px]">
          <p className="font-mono text-[19px] font-semibold leading-snug text-ink motion-reduce:![clip-path:none] sm:text-[21px]" style={printStyle(on, 0.25)}>
            {opening.slip}
          </p>
        </div>
        <span
          className={`tl-stamp mt-3 bg-sheet text-[14px] sm:absolute sm:right-5 sm:top-8 sm:mt-0 sm:text-[16px] ${STAMP_TONE[opening.verdict]}`}
          style={{ ...stampStyle(on, 1.1, '-4deg'), mixBlendMode: 'normal' }}
        >
          {opening.verdict}
        </span>
      </div>
      <p className="mt-3 min-h-[44px] text-[15px] leading-snug text-ink">{opening.why}</p>
    </div>
  )
}
