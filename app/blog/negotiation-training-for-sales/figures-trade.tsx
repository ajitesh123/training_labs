'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle } from './fx'

// ------------------------------------------------------------------------------
// the scale: what you give against what you ask for
// ------------------------------------------------------------------------------
type Give = 'price' | 'terms' | 'setup'
type Get = 'none' | 'date' | 'years' | 'cash' | 'volume'

const GIVES: Record<Give, { tab: string; say: string; short: string; weight: number }> = {
  price: { tab: '10% off', say: 'take 10% off', short: '10% off', weight: 3 },
  terms: { tab: '90 days to pay', say: 'move to 90-day terms', short: '90 days', weight: 2 },
  setup: { tab: 'Free onboarding', say: 'include the onboarding', short: 'Setup', weight: 2 },
}
const GETS: Record<Get, { tab: string; say: string; short: string; weight: number }> = {
  none: { tab: 'Nothing', say: '', short: '', weight: 0 },
  date: { tab: 'A signing date', say: 'sign by the 20th', short: 'A date', weight: 1 },
  years: { tab: 'Two years', say: 'commit to two years', short: '2 years', weight: 3 },
  cash: { tab: 'Cash up front', say: 'pay the year up front', short: 'Cash', weight: 3 },
  volume: { tab: 'More seats', say: 'bring the second team in now', short: 'Seats', weight: 3 },
}
const ARM = 180
const SWING = 'transition-transform duration-1000 ease-[cubic-bezier(0.35,1.7,0.5,1)] motion-reduce:transition-none'

export function TradeScale() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [give, setGive] = useState<Give>('price')
  const [get, setGet] = useState<Get>('none')
  const g = GIVES[give]
  const t = GETS[get]
  const gap = g.weight - t.weight
  const angle = inView ? Math.max(Math.min(gap * 5, 14), -5) : 0
  const verdict = get === 'none' ? 'A gift' : gap > 0 ? 'Too light' : 'A trade'

  return (
    <Figure
      title="They ask for something. Put something on the other side"
      caption="The weights are our illustration. Sit down with finance and write your own: what each item costs you, and what each return is worth."
    >
      <div ref={ref}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="tl-mono mb-2 text-[10.5px] font-semibold text-ink-2">The buyer asks for</p>
            <Segmented<Give>
              label="The buyer asks for"
              value={give}
              onChange={setGive}
              options={(Object.keys(GIVES) as Give[]).map((k) => ({ value: k, label: GIVES[k].tab }))}
            />
          </div>
          <div>
            <p className="tl-mono mb-2 text-[10.5px] font-semibold text-ink-2">You ask for</p>
            <Segmented<Get>
              label="You ask for"
              value={get}
              onChange={setGet}
              options={(Object.keys(GETS) as Get[]).map((k) => ({ value: k, label: GETS[k].tab }))}
            />
          </div>
        </div>

        <div className="relative mt-5 border-2 border-ink bg-paper">
          <svg viewBox="0 0 600 290" className="block w-full" role="img" aria-label={`A scale. You give ${g.short}, you get ${t.short || 'nothing'}.`}>
            <path d="M300 62 V262 M220 264 H380" stroke="var(--color-ink)" strokeWidth="9" />
            <g className={SWING} style={{ transform: `rotate(${-angle}deg)`, transformOrigin: '300px 62px' }}>
              <rect x={300 - ARM} y="56" width={ARM * 2} height="12" fill="var(--color-ink)" />
            </g>
            <circle cx="300" cy="62" r="13" fill="var(--color-butter)" stroke="var(--color-ink)" strokeWidth="5" />
            <Pan x={300 - ARM} drop={ARM * Math.sin((angle * Math.PI) / 180)} label="You give" text={g.short} weight={g.weight} fill="var(--color-peach)" />
            <Pan x={300 + ARM} drop={-ARM * Math.sin((angle * Math.PI) / 180)} label="You get" text={t.short} weight={t.weight} fill="var(--color-mint)" />
          </svg>
          <span
            key={`${verdict}-${give}`}
            className={`tl-stamp absolute left-1/2 top-[40%] -ml-[46px] bg-sheet text-[11px] sm:-ml-[54px] sm:text-[13px] ${verdict === 'A trade' ? 'text-stamp-green' : 'text-stamp-red'}`}
            style={{ ...stampStyle(inView, 0.8, '-5deg'), mixBlendMode: 'normal' }}
          >
            {verdict}
          </span>
        </div>

        <div className="mt-3 border-2 border-ink bg-sheet p-4">
          <p className="tl-mono text-[10.5px] font-semibold text-ink-2">What it sounds like</p>
          <p key={`${give}-${get}`} className="blog-fade-up mt-1 text-[18px] font-semibold leading-snug text-ink sm:text-[20px]">
            {get === 'none' ? `“Sure, I can ${g.say}.”` : `“If you can ${t.say}, I can ${g.say}.”`}
          </p>
        </div>
      </div>
    </Figure>
  )
}

type PanProps = { x: number; drop: number; label: string; text: string; weight: number; fill: string }

function Pan({ x, drop, label, text, weight, fill }: PanProps) {
  const h = 22 + weight * 13
  return (
    <g className={SWING} style={{ transform: `translate(${x}px, ${62 + drop}px)` }}>
      <path d="M0 0 L-66 112 M0 0 L66 112" stroke="var(--color-ink)" strokeWidth="3" />
      <rect x="-80" y="112" width="160" height="12" fill="var(--color-ink)" />
      {weight > 0 && <rect x="-56" y={112 - h} width="112" height={h} fill={fill} stroke="var(--color-ink)" strokeWidth="4" />}
      {weight > 0 && (
        <text y={112 - h / 2 + 7} textAnchor="middle" fontSize="20" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--color-ink)">
          {text}
        </text>
      )}
      <text y="148" textAnchor="middle" fontSize="20" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--color-ink)">
        {label}
      </text>
    </g>
  )
}
