'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// the waiting room: a closed question gets a yes, an open one gets a name
// ------------------------------------------------------------------------------
type Ask = 'call' | 'closed' | 'open'

const ASKS: Record<Ask, { tab: string; say: string; reply: string; caught: boolean; why: string }> = {
  call: {
    tab: 'Call a first name',
    say: '“Maria?”',
    reply: '“Yes, coming!”',
    caught: false,
    why: 'Marta heard something close to her name and stood up. The label in your hand now goes on the wrong person’s blood.',
  },
  closed: {
    tab: 'Ask for a yes',
    say: '“Are you Maria Lopez, born the 14th of March?”',
    reply: '“Mm-hm, yes.”',
    caught: false,
    why: 'People say yes because they are nervous, hard of hearing or polite. You gave her the answer, so it proves nothing.',
  },
  open: {
    tab: 'Ask for the answer',
    say: '“Tell me your full name and your date of birth, please.”',
    reply: '“Marta Lopes, 2 November 1958.”',
    caught: true,
    why: 'Two details do not match the form. It takes one sentence, and you find out before the needle and not after.',
  },
}

export function WaitingRoom() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [ask, setAsk] = useState<Ask>('call')
  const step = useStepper(inView, 4, 800, ask)
  const a = ASKS[ask]

  return (
    <Figure title="The form says Maria Lopez. Marta Lopes is in the next chair" caption="The room and the people are invented.">
      <div ref={ref}>
        <Segmented<Ask>
          label="How you ask"
          value={ask}
          onChange={setAsk}
          options={(Object.keys(ASKS) as Ask[]).map((k) => ({ value: k, label: ASKS[k].tab }))}
        />
        <div className="mt-5 border-2 border-ink bg-paper p-3 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="border-2 border-ink bg-sheet px-3 py-2 font-mono text-[13px] font-semibold leading-tight text-ink sm:text-[14px]">
              LOPEZ, Maria
              <span className="block font-medium text-ink-2">14 Mar 1961</span>
            </p>
            <span
              key={ask}
              className={`tl-stamp bg-sheet text-[12px] sm:text-[14px] ${a.caught ? 'text-stamp-green' : 'text-stamp-red'}`}
              style={{ ...stampStyle(step > 2, 0, '-5deg'), mixBlendMode: 'normal' }}
            >
              {a.caught ? 'Caught in time' : 'Wrong arm'}
            </span>
          </div>
          <p className="mt-3 w-fit max-w-full border-2 border-ink bg-butter px-3 py-2 text-[16px] font-semibold leading-snug text-ink motion-reduce:![clip-path:none] sm:text-[18px]" key={`say-${ask}`} style={printStyle(step > 0, 0)}>
            {a.say}
          </p>
          <svg viewBox="0 0 600 218" className="mt-2 block w-full" role="img" aria-label={`Three people in a waiting room. Marta answers: ${a.reply}`}>
            <path d="M0 206 H600" stroke="var(--color-ink)" strokeWidth="5" />
            <Person x={110} fill="var(--color-mint)" name="Maria" hair="bun" />
            <Person x={300} fill="var(--color-peach)" name="Marta" hair="short" up={step > 1} />
            <Person x={490} fill="var(--color-sky)" name="Dev" hair="none" />
          </svg>
          <p
            className={`mx-auto mt-2 w-fit border-2 border-ink bg-peach px-3 py-1.5 text-center text-[15px] font-semibold leading-snug text-ink transition-opacity duration-300 ${
              step > 1 ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {a.reply}
          </p>
        </div>
        <p className={`mt-3 border-2 border-ink bg-sheet p-3.5 text-[15px] leading-snug text-ink transition-opacity duration-500 ${step > 3 ? 'opacity-100' : 'opacity-0'}`}>
          {a.why}
        </p>
      </div>
    </Figure>
  )
}

type PersonProps = { x: number; fill: string; name: string; hair: 'bun' | 'short' | 'none'; up?: boolean }

/** A flat seated figure; `up` stands them out of the chair. */
function Person({ x, fill, name, hair, up = false }: PersonProps) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M-46 92 V206 M46 92 V206 M-46 156 H46" stroke="var(--color-ink)" strokeWidth="7" />
      <g
        className="transition-transform duration-500 ease-[cubic-bezier(0.3,1.5,0.6,1)] motion-reduce:transition-none"
        style={{ transform: `translateY(${up ? -26 : 0}px)` }}
      >
        {hair === 'bun' && <circle cx="0" cy="36" r="13" fill="var(--color-ink)" />}
        <path d={`M-34 ${up ? 204 : 178} V122 a34 24 0 0 1 68 0 V${up ? 204 : 178} Z`} fill={fill} stroke="var(--color-ink)" strokeWidth="5" />
        <text y="154" textAnchor="middle" fontSize="18" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--color-ink)">
          {name}
        </text>
        <circle cx="0" cy="70" r="27" fill="var(--color-sheet)" stroke="var(--color-ink)" strokeWidth="5" />
        {hair !== 'none' && <path d="M-27 66 a27 27 0 0 1 54 0 q-27 -16 -54 0 Z" fill="var(--color-ink)" />}
        <path d="M-9 72 v5 M9 72 v5" stroke="var(--color-ink)" strokeWidth="4" strokeLinecap="round" />
        <path d={up ? 'M-8 85 q8 8 16 0' : 'M-7 87 H7'} fill="none" stroke="var(--color-ink)" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </g>
  )
}
