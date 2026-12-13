'use client'

import { useState } from 'react'
import { Figure, useInView } from '@/components/blog/figures'
import { CHECKS } from './checks'
import { stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// find the broken link: six checks on your last training
// ------------------------------------------------------------------------------
const EXAMPLE = [true, true, true, false, false, true]

export function BrokenLinkFinder() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const [answers, setAnswers] = useState<boolean[]>(EXAMPLE)
  const first = answers.indexOf(false)
  const live = useReplay(inView, String(first))

  const toggle = (i: number, v: boolean) => setAnswers(answers.map((a, k) => (k === i ? v : a)))

  return (
    <Figure
      title="Find the broken link. Answer for your last training, in order"
      caption="It opens on an example team: a well-chosen, well-practiced workshop that managers never saw. Change the answers to match yours."
    >
      <div ref={ref}>
        <Chain broken={live ? first : -1} shown={inView} />
        <div className="mt-5 grid gap-5 sm:grid-cols-[1.35fr_1fr]">
          <ol className="divide-y-2 divide-dashed divide-ink/20 border-2 border-ink bg-sheet">
            {CHECKS.map((c, i) => (
              <li key={c.name} className="flex items-center gap-3 px-3 py-2.5">
                <span className="font-mono text-[13px] font-bold text-ink-2">{i + 1}</span>
                <p className="flex-1 text-[13.5px] leading-snug text-ink">{c.q}</p>
                <span role="group" aria-label={c.q} className="flex shrink-0">
                  <AnswerButton label="Yes" on={answers[i]} fill="bg-mint" onClick={() => toggle(i, true)} />
                  <AnswerButton label="No" on={!answers[i]} fill="bg-peach" onClick={() => toggle(i, false)} className="-ml-0.5" />
                </span>
              </li>
            ))}
          </ol>
          <Verdict first={first} live={live} />
        </div>
      </div>
    </Figure>
  )
}

type AnswerButtonProps = { label: string; on: boolean; fill: string; onClick: () => void; className?: string }

function AnswerButton({ label, on, fill, onClick, className = '' }: AnswerButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`tl-mono cursor-pointer border-2 border-ink px-2 py-1 text-[11px] font-semibold text-ink ${on ? fill : 'bg-paper text-ink-2 hover:bg-sky-soft'} ${className}`}
    >
      {label}
    </button>
  )
}

function Verdict({ first, live }: { first: number; live: boolean }) {
  const c = first >= 0 ? CHECKS[first] : null
  return (
    <div
      className={`flex flex-col border-2 border-ink p-4 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
        c ? 'bg-butter' : 'bg-mint'
      } ${live ? 'translate-x-0 opacity-100 shadow-[5px_5px_0_var(--color-ink)]' : 'translate-x-3 opacity-0'}`}
    >
      <p className="tl-mono text-[10px] font-semibold text-ink-2">{c ? `Link ${first + 1} broke first` : 'No broken link'}</p>
      <p className="mt-1 font-mono text-[19px] font-bold uppercase leading-tight text-ink">{c ? c.name : 'The chain holds'}</p>
      <p className="mt-3 text-[14.5px] leading-snug text-ink">
        {c ? c.fix : 'If results still did not move, check the number you hoped to change. The skill may not be what drives it.'}
      </p>
      <div className="mt-auto pt-6">
        <span
          key={first}
          className={`tl-stamp text-[10.5px] ${c ? 'text-stamp-red' : 'text-stamp-green'}`}
          style={stampStyle(live, 0.5, '-3deg')}
        >
          {c ? 'Fix this first' : 'Now measure it'}
        </span>
      </div>
    </div>
  )
}

function Chain({ broken, shown }: { broken: number; shown: boolean }) {
  return (
    <svg viewBox="0 0 600 130" className="w-full overflow-visible" role="img" aria-label={broken < 0 ? 'A chain of six links' : `A chain of six links, broken at link ${broken + 1}`}>
      {CHECKS.map((c, i) => {
        const cx = 58 + i * 97
        const isBroken = i === broken
        const fallen = broken >= 0 && i > broken
        const drop = fallen ? 34 + (i - broken) * 5 : isBroken ? 14 : 0
        const turn = fallen ? 10 - (i - broken) * 4 : isBroken ? 16 : 0
        return (
          <g
            key={c.name}
            className="transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.4,1.4,0.6,1)] motion-reduce:transition-none"
            style={{
              opacity: shown ? 1 : 0,
              transform: shown ? `translate(0px, ${drop}px) rotate(${turn}deg)` : 'translate(0px, -24px)',
              transformOrigin: `${cx}px 42px`,
              transitionDelay: shown && broken < 0 ? `${i * 80}ms` : '0ms',
            }}
          >
            <rect x={cx - 58} y={16} width={116} height={52} rx={26} fill="none" stroke="var(--color-ink)" strokeWidth="17" />
            <rect
              x={cx - 58}
              y={16}
              width={116}
              height={52}
              rx={26}
              fill="none"
              stroke={isBroken ? 'var(--color-stamp-red)' : fallen ? 'var(--color-peach)' : 'var(--color-mint)'}
              strokeWidth="11"
              className="transition-[stroke] duration-500"
            />
            {isBroken && <rect x={cx + 4} y={56} width={30} height={26} fill="var(--color-sheet)" />}
            <text x={cx} y={49} textAnchor="middle" fontSize="20" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--color-ink)">
              {i + 1}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
