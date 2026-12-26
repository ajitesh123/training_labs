'use client'

import { useEffect, useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { SRC } from './content'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// who picked up? the same call, and what the agent may say to each person
// ------------------------------------------------------------------------------
type Who = 'consumer' | 'spouse' | 'roommate' | 'coworker' | 'executor' | 'attorney'
type Card = { label: string; debt: boolean; why: string; say: string; never: string; rule: string }

const CARDS: Record<Who, Card> = {
  consumer: {
    label: 'The consumer',
    debt: true,
    why: 'Identity confirmed. Give the disclosure before any detail.',
    say: '“This is Sam with Harbor Group. This is an attempt to collect a debt, and any information obtained will be used for that purpose.”',
    never: 'Giving the balance before you know who you are talking to.',
    rule: '1006.18(e)',
  },
  spouse: {
    label: 'Spouse',
    debt: true,
    why: 'A spouse counts as the consumer for the communication rules.',
    say: '“I’m calling about a debt in Jordan’s name. This is an attempt to collect a debt.”',
    never: 'Assuming whoever answers is the spouse.',
    rule: '1006.6(a)(1)',
  },
  roommate: {
    label: 'Roommate',
    debt: false,
    why: 'A third party. Location information only, and generally once.',
    say: '“Hi, this is Sam. I’m confirming a phone number for Jordan Lee. Is this a good number for Jordan?”',
    never: '“I’m calling from a collection agency about a debt.”',
    rule: '1006.10(b)',
  },
  coworker: {
    label: 'Coworker',
    debt: false,
    why: 'A third party, and a workplace. Location only; no calls there if you know the employer forbids them.',
    say: '“Hi, this is Sam. I’m trying to confirm the best way to reach Jordan Lee.”',
    never: '“Can you tell Jordan the collection agency called?”',
    rule: '1006.10(b), 1006.6(b)(3)',
  },
  executor: {
    label: 'Executor',
    debt: true,
    why: 'If the consumer has died, the estate’s executor or administrator counts as the consumer.',
    say: '“I’m sorry for your loss. I’m calling about a debt owed by Jordan’s estate. This is an attempt to collect a debt.”',
    never: '“You’ll need to pay this yourself.”',
    rule: '1006.6(a)(4)',
  },
  attorney: {
    label: 'Their attorney',
    debt: true,
    why: 'Once you know the consumer has a lawyer, talk to the lawyer instead.',
    say: '“I’m calling about Jordan Lee’s account with Harbor Group. Is your office handling it?”',
    never: 'Calling Jordan again after getting the lawyer’s name and number.',
    rule: '1006.6(b)(2)',
  },
}

const ORDER: Who[] = ['consumer', 'spouse', 'roommate', 'coworker', 'executor', 'attorney']

export function WhoPickedUp() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [picked, setPicked] = useState<Who | null>(null)
  const [auto, setAuto] = useState(0)
  const who = picked ?? ORDER[auto % ORDER.length]
  const c = CARDS[who]
  const step = useStepper(inView, 4, 650, who)

  useEffect(() => {
    if (!inView || picked || step < 4 || auto >= ORDER.length - 1) return
    const id = window.setTimeout(() => setAuto((a) => a + 1), 2600)
    return () => window.clearTimeout(id)
  }, [inView, picked, step, auto])

  return (
    <Figure
      title="Who picked up? What the agent may say depends on who answers"
      caption="Names, company and lines are examples written for this post, not legal advice. The figure plays each case once; tap a person to replay. State laws can add rules."
      source={
        <>
          Regulation F, <a className="underline" href={SRC.ecfr6} target="_blank" rel="noopener noreferrer">12 CFR 1006.6</a>,{' '}
          <a className="underline" href={SRC.ecfr10} target="_blank" rel="noopener noreferrer">1006.10</a> and{' '}
          <a className="underline" href={SRC.ecfr18} target="_blank" rel="noopener noreferrer">1006.18</a>, eCFR, read December 2026.
        </>
      }
    >
      <div ref={ref}>
        <Segmented label="Who answered" value={who} onChange={setPicked} options={ORDER.map((k) => ({ value: k, label: CARDS[k].label }))} />
        <div className="mt-4 grid items-stretch gap-3 sm:grid-cols-[1fr_1.4fr]">
          <div className="flex flex-col justify-between border-2 border-ink bg-paper p-3">
            <div className="flex items-center gap-2">
              <span className="tl-mono border-2 border-ink bg-sheet px-1.5 py-0.5 text-[10.5px] font-bold text-ink">Agent</span>
              <span className={`h-0.5 flex-1 bg-ink transition-transform duration-500 origin-left ${step >= 1 ? 'scale-x-100' : 'scale-x-0'}`} />
              <span className="tl-mono border-2 border-ink bg-butter px-1.5 py-0.5 text-[10.5px] font-bold text-ink">{c.label}</span>
            </div>
            <p className={`mt-3 text-[13px] leading-snug text-ink transition-opacity duration-300 ${step >= 1 ? 'opacity-100' : 'opacity-0'}`}>{c.why}</p>
            <div className="mt-3 flex min-h-[46px] items-center justify-between gap-2">
              <span className={`tl-stamp ${c.debt ? 'text-stamp-green' : 'text-stamp-red'}`} style={stampStyle(step >= 2, 0.05, '-4deg')}>
                {c.debt ? 'May discuss the debt' : 'No debt talk'}
              </span>
              <span className="font-mono text-[10.5px] font-bold text-ink-2">§ {c.rule}</span>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="min-h-[92px] border-2 border-ink bg-mint p-3">
              <p className="tl-mono text-[10px] font-bold text-ink-2">Say</p>
              <p className="mt-1 text-[13px] leading-snug text-ink" style={printStyle(step >= 3, 0.05)}>
                {c.say}
              </p>
            </div>
            <div className="min-h-[70px] border-2 border-ink bg-peach p-3">
              <p className="tl-mono text-[10px] font-bold text-ink-2">Never</p>
              <p className={`mt-1 text-[13px] leading-snug text-ink transition-opacity duration-300 ${step >= 4 ? 'opacity-100' : 'opacity-0'}`}>
                <span className="line-through decoration-stamp-red decoration-2">{c.never}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </Figure>
  )
}
