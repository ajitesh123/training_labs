'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { ROLE_PLAYS } from './role-plays'

// ------------------------------------------------------------------------------
// the deck: your card, and a partner's card that stays face down until you flip
// ------------------------------------------------------------------------------
const FACE = '[grid-area:1/1] border-2 border-ink p-4 [backface-visibility:hidden] sm:p-5'

export function RolePlayCards() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [pick, setPick] = useState('0')
  const [flipped, setFlipped] = useState(false)
  const card = ROLE_PLAYS[Number(pick)]

  const choose = (next: string) => {
    setPick(next)
    setFlipped(false)
  }

  return (
    <Figure
      title="Six cards. Play yours before you look at your partner’s"
      caption="All six situations are invented. Change the names and details until your team recognizes them. Print both sides, hand them out separately, and give the pass mark to the observer."
    >
      <div ref={ref}>
        <Segmented<string>
          label="Role play"
          value={pick}
          onChange={choose}
          options={ROLE_PLAYS.map((r, i) => ({ value: String(i), label: r.tab }))}
        />
        <div
          key={pick}
          className={`mt-5 [perspective:1400px] ${inView ? 'blog-fade-up' : 'opacity-0'}`}
        >
          <div
            className="grid transition-transform duration-700 ease-[cubic-bezier(0.3,1.2,0.5,1)] [transform-style:preserve-3d] motion-reduce:transition-none"
            style={{ transform: `rotateY(${flipped ? 180 : 0}deg)` }}
          >
            <div className={`${FACE} bg-sky`} aria-hidden={flipped}>
              <p className="tl-mono text-[11px] font-semibold text-ink">Your card · {card.skill}</p>
              <p className="mt-2 text-[19px] font-semibold leading-snug text-ink sm:text-[22px]">{card.you}</p>
            </div>
            <div className={`${FACE} bg-peach [transform:rotateY(180deg)]`} aria-hidden={!flipped}>
              <p className="tl-mono text-[11px] font-semibold text-ink">Partner’s card · keep it hidden</p>
              <p className="mt-2 text-[19px] font-semibold leading-snug text-ink sm:text-[22px]">{card.partner}</p>
            </div>
          </div>
        </div>
        <div className="mt-4 grid items-center gap-4 sm:grid-cols-[auto_1fr]">
          <button type="button" onClick={() => setFlipped((f) => !f)} className="tl-btn justify-self-start bg-butter">
            {flipped ? 'Back to your card' : 'Flip to partner’s card'}
          </button>
          <p className="border-2 border-ink bg-paper px-3.5 py-2.5 text-[14.5px] leading-snug text-ink">
            <span className="tl-mono mr-1.5 text-[10.5px] font-semibold text-stamp-green">Pass mark</span>
            {card.pass}
          </p>
        </div>
      </div>
    </Figure>
  )
}
