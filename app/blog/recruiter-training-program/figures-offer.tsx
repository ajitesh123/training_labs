'use client'

import { useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// counteroffer: choose a reply and watch the scale tip
// ------------------------------------------------------------------------------
type Reply = { label: string; say: string; back: string; tilt: number; stamp: string; note: string; ok: boolean }

const REPLIES: Reply[] = [
  {
    label: 'Offer more',
    say: '“We can probably go higher. Let me see what I can do.”',
    back: '“Okay. What’s the number?”',
    tilt: -4,
    stamp: 'Now it is an auction',
    note: 'You have agreed that this is about money, the one thing their boss can match by Friday.',
    ok: false,
  },
  {
    label: 'Push',
    say: '“You gave us your word. This puts me in a very bad spot.”',
    back: '“I know. I’m sorry. Let me call you back.”',
    tilt: -13,
    stamp: 'No call back',
    note: 'True, perhaps. But it is about your problem, and the easiest way out of it is to stop answering.',
    ok: false,
  },
  {
    label: 'Return to their reason',
    say: '“They clearly value you. In our first call you said you’d asked twice to run your own accounts. Did that come up when they matched?”',
    back: '“…No. Just the money.”',
    tilt: 11,
    stamp: 'A real decision',
    note: 'They may still stay. If they do, it is for a reason they have looked at, and you know today, not on the start date.',
    ok: true,
  },
]

export function CounterOfferScale() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [pick, setPick] = useState<number | null>(null)
  const live = useReplay(inView && pick !== null, String(pick))
  const r = pick === null ? null : REPLIES[pick]
  const tilt = !inView ? 0 : r ? (live ? r.tilt : -7) : -7

  return (
    <Figure
      title="“My boss matched it. I think I’m going to stay.” Pick your reply"
      caption="An example written for this guide. The scale shows direction only. It is not a measurement."
    >
      <div ref={ref} className="grid items-center gap-5 sm:grid-cols-[1fr_1.1fr]">
        <Scale tilt={tilt} />
        <div>
          <p className="tl-mono mb-2 text-[10.5px] font-semibold text-ink-2">You say</p>
          <div role="group" aria-label="Your reply" className="grid gap-2">
            {REPLIES.map((x, i) => (
              <button
                key={x.label}
                type="button"
                onClick={() => setPick(i)}
                aria-pressed={pick === i}
                className={`cursor-pointer border-2 border-ink px-3 py-2.5 text-left text-[14px] leading-snug text-ink transition-[background-color,box-shadow,transform] duration-200 motion-reduce:transition-none ${
                  pick === i ? '-translate-y-0.5 bg-butter font-semibold shadow-[4px_4px_0_var(--color-ink)]' : 'bg-paper hover:bg-sky-soft'
                }`}
              >
                <span className="tl-mono mb-0.5 block text-[10px] font-semibold text-ink-2">{x.label}</span>
                {x.say}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-5 min-h-[128px] border-2 border-ink bg-paper p-4 sm:min-h-[104px]">
        {r ? (
          <div className="grid items-center gap-4 sm:grid-cols-[1fr_auto]">
            <div>
              <p className="text-[16px] font-semibold text-ink motion-reduce:![clip-path:none]" style={printStyle(live, 0.2)}>
                <span className="tl-mono mr-2 text-[10px] text-ink-2">They say</span>
                {r.back}
              </p>
              <p className="mt-2 text-[14px] leading-snug text-ink-2">{r.note}</p>
            </div>
            <span
              key={pick}
              className={`tl-stamp justify-self-start ${r.ok ? 'text-stamp-green' : 'text-stamp-red'}`}
              style={stampStyle(live, 0.9, r.ok ? '-4deg' : '4deg')}
            >
              {r.stamp}
            </span>
          </div>
        ) : (
          <p className="text-[14.5px] text-ink-2">Pick a reply to hear what comes back.</p>
        )}
      </div>
    </Figure>
  )
}

function Scale({ tilt }: { tilt: number }) {
  // Pans hang straight, so each pan undoes the beam's rotation.
  const swing = 'transition-transform duration-1000 ease-[cubic-bezier(0.3,1.5,0.6,1)] motion-reduce:transition-none'
  return (
    <svg viewBox="0 0 320 240" className="mx-auto w-full max-w-[360px]" role="img" aria-label="A balance scale with staying on the left and moving on the right">
      <path d="M160 52V206" stroke="var(--color-ink)" strokeWidth="6" />
      <path d="M104 210h112" stroke="var(--color-ink)" strokeWidth="8" />
      <g className={swing} style={{ transform: `rotate(${tilt}deg)`, transformOrigin: '160px 52px' }}>
        <path d="M54 52H266" stroke="var(--color-ink)" strokeWidth="6" strokeLinecap="square" />
        <Pan x={54} tilt={tilt} swing={swing} title="Stay" sub="Same pay now" fill="var(--color-peach)" />
        <Pan x={266} tilt={tilt} swing={swing} title="Move" sub="Own accounts" fill="var(--color-mint)" />
      </g>
      <circle cx="160" cy="52" r="9" fill="var(--color-butter)" stroke="var(--color-ink)" strokeWidth="3" />
    </svg>
  )
}

type PanProps = { x: number; tilt: number; swing: string; title: string; sub: string; fill: string }

function Pan({ x, tilt, swing, title, sub, fill }: PanProps) {
  return (
    <g className={swing} style={{ transform: `rotate(${-tilt}deg)`, transformOrigin: `${x}px 52px` }}>
      <path d={`M${x} 52L${x - 40} 110M${x} 52L${x + 40} 110`} stroke="var(--color-ink)" strokeWidth="2" />
      <rect x={x - 48} y="110" width="96" height="46" fill={fill} stroke="var(--color-ink)" strokeWidth="3" />
      <text x={x} y="130" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--color-ink)" fontFamily="var(--font-mono)">
        {title.toUpperCase()}
      </text>
      <text x={x} y="146" textAnchor="middle" fontSize="11" fill="var(--color-ink)">
        {sub}
      </text>
    </g>
  )
}
