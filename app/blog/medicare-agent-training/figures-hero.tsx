'use client'

import { useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: a barrier gate that lifts only when the three required steps are done
// ------------------------------------------------------------------------------
type Turn = { who: 'Agent' | 'Caller'; text: string; gives?: 0 | 1 | 2 }

const CHECKS = ['Recording on', 'Scope agreed', 'Disclaimer read'] as const

const TURNS: Turn[] = [
  { who: 'Agent', text: '“You’re on a recorded line with Dana, a licensed agent. How can I help?”', gives: 0 },
  { who: 'Caller', text: '“My neighbor’s plan has dental. Do I get dental?”' },
  { who: 'Agent', text: '“We’ll get to dental. First, may we talk about Medicare Advantage and drug plans today?”', gives: 1 },
  { who: 'Agent', text: '“We do not offer every plan available in your area. Currently we represent…”', gives: 2 },
  { who: 'Agent', text: '“Now, dental. Which dentist do you see?”' },
]

const TURN_MS = 1250

export function BenefitsGateHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const step = useStepper(inView, TURNS.length + 1, TURN_MS, 'gate')
  const got = (check: number) => {
    const i = TURNS.findIndex((t) => t.gives === check)
    return step > i
  }
  const open = CHECKS.every((_, i) => got(i))
  const done = step > TURNS.length

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ Medicare sales call, 2027 rules: three checks before benefits ]</p>
      <div className="mt-4 grid gap-4 md:grid-cols-[1fr_1.35fr]">
        <div className="flex flex-col border-2 border-ink bg-paper p-3">
          <svg viewBox="0 0 300 205" className="w-full" role="img" aria-label="A barrier gate in front of the benefits lane, open once all three checks are done">
            {/* lane */}
            <rect x="1.5" y="173" width="297" height="30" fill="var(--color-sheet)" stroke="var(--color-ink)" strokeWidth="2.5" />
            <line x1="10" y1="188" x2="292" y2="188" stroke="var(--color-ink)" strokeWidth="2.5" strokeDasharray="16 12" />
            {/* sign past the gate */}
            <line x1="264" y1="90" x2="264" y2="173" stroke="var(--color-ink)" strokeWidth="3" />
            <rect x="172" y="56" width="125" height="38" fill={open ? 'var(--color-mint)' : 'var(--color-sheet)'} stroke="var(--color-ink)" strokeWidth="2.5" className="transition-[fill] duration-500" />
            <text x="234.5" y="81" textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--color-ink)" style={{ fontFamily: 'var(--font-mono)' }}>
              BENEFITS
            </text>
            {/* catch post */}
            <rect x="212" y="142" width="12" height="31" fill="var(--color-butter)" stroke="var(--color-ink)" strokeWidth="2.5" />
            {/* arm */}
            <g
              style={{
                transformOrigin: '44px 145px',
                transform: open ? 'rotate(-56deg)' : 'rotate(0deg)',
                transition: 'transform 0.9s cubic-bezier(0.5, 0, 0.2, 1.15)',
              }}
            >
              <rect x="44" y="138" width="166" height="14" fill="var(--color-sheet)" stroke="var(--color-ink)" strokeWidth="2.5" />
              {[70, 116, 162].map((x) => (
                <rect key={x} x={x} y="139.2" width="24" height="11.6" fill="var(--color-flame)" />
              ))}
            </g>
            {/* post */}
            <rect x="28" y="127" width="32" height="46" fill="var(--color-butter)" stroke="var(--color-ink)" strokeWidth="2.5" />
            <circle cx="44" cy="145" r="5.5" fill="var(--color-ink)" />
          </svg>
          <div className="mt-3 flex items-end justify-between gap-2">
            <ul className="space-y-1.5">
              {CHECKS.map((c, i) => (
                <li key={c} className="flex items-center gap-2.5 text-[13.5px] font-medium text-ink">
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center border-2 border-ink font-mono text-[12px] font-bold transition-colors duration-300 ${
                      got(i) ? 'bg-mint' : 'bg-sheet'
                    }`}
                  >
                    {got(i) ? '✓' : ''}
                  </span>
                  {c}
                </li>
              ))}
            </ul>
            <span className="tl-stamp mb-1.5 text-stamp-green" style={stampStyle(done, 0, '-5deg')}>
              Gate open
            </span>
          </div>
        </div>
        <ol className="space-y-2.5 border-2 border-ink bg-sheet p-3">
          {TURNS.map((t, i) => (
            <li key={t.text} className="grid grid-cols-[3.9rem_1fr] gap-2.5">
              <span
                className={`tl-mono mt-0.5 h-fit border-2 border-ink px-1 py-0.5 text-center text-[9.5px] font-bold text-ink transition-opacity duration-300 ${
                  t.who === 'Agent' ? 'bg-sky' : 'bg-butter'
                } ${step > i ? 'opacity-100' : 'opacity-0'}`}
              >
                {t.who}
              </span>
              <p className="text-[14px] leading-snug text-ink" style={printStyle(step > i, 0)}>
                {t.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
      <p className="mt-3 text-[11px] leading-snug text-ink-2">
        Example call. The full disclaimer also says how many organizations and plans the agent represents and points to Medicare.gov and
        1-800-MEDICARE. It applies to agents and agencies that sell for more than one Medicare Advantage organization.
      </p>
    </div>
  )
}
