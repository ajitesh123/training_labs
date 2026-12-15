'use client'

import { useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: one blood test, five sentences, and what the patient or the ward heard
// ------------------------------------------------------------------------------
const MOMENTS = [
  { name: 'Prepare', say: '“You’ll need to fast.”', hear: '“Just a coffee, then.”' },
  { name: 'Identify', say: '“Are you Maria?”', hear: '“Yes,” says Marta.' },
  { name: 'Needle', say: '“This’ll sting.”', hear: 'Grips the chair.' },
  { name: 'Results', say: '“I can’t tell you.”', hear: '“So it’s bad.”' },
  { name: 'Urgent call', say: '“Six point eight.”', hear: '“Six point zero. Thanks.”' },
]
const LAST = MOMENTS.length + 1

export function TubeHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  const step = useStepper(inView, LAST, 1250, 'hero')
  const done = step >= LAST

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-4 pt-4 shadow-[7px_7px_0_var(--color-ink)] sm:px-6 sm:pb-6 sm:pt-5"
    >
      <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ One blood test, five conversations ]</p>
      <div className="mt-3 grid grid-cols-[74px_1fr] gap-3 sm:grid-cols-[150px_1fr] sm:gap-6">
        <Tube level={Math.min(step, MOMENTS.length)} done={done} />
        <div className="flex flex-col">
          <p aria-hidden className="tl-mono mb-1.5 hidden grid-cols-2 gap-3 px-4 text-[10.5px] font-semibold text-ink-2 sm:grid">
            <span>What was said</span>
            <span>What came back</span>
          </p>
          <ol className="flex flex-1 flex-col justify-between gap-2">
            {MOMENTS.map((m, i) => (
              <li
                key={m.name}
                className={`border-2 border-ink bg-paper px-2.5 py-2 transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none sm:px-3.5 ${
                  step > i ? 'translate-x-0 opacity-100' : 'translate-x-3 opacity-0'
                }`}
              >
                <p className="tl-mono text-[10px] font-semibold text-ink-2">
                  {i + 1}. {m.name}
                </p>
                <div className="sm:grid sm:grid-cols-2 sm:gap-3">
                  <p className="text-[14.5px] leading-snug text-ink sm:text-[16px]">{m.say}</p>
                  <p
                    className="text-[14.5px] font-semibold leading-snug text-ink motion-reduce:![clip-path:none] sm:text-[16px]"
                    style={printStyle(step > i, 0.4)}
                  >
                    <span className="bg-peach px-1">{m.hear}</span>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div
        className={`mt-3 border-2 border-ink bg-butter p-3.5 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
          done ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
        }`}
      >
        <p className="text-[15.5px] font-semibold leading-snug text-ink sm:text-[17px]">
          The needle work was perfect and nobody was rude. Five short sentences did the damage.
        </p>
      </div>
      <p className="mt-3 text-[11px] leading-snug text-ink-2">An invented visit, built from the problems covered in this guide.</p>
    </div>
  )
}

const BOTTOM = 372
const STEP_H = 46

/** A blood tube that fills one mark per moment, then gets stamped for a repeat. */
function Tube({ level, done }: { level: number; done: boolean }) {
  return (
    <div className="relative self-center">
      <svg viewBox="0 0 150 410" className="block w-full" role="img" aria-label="A blood collection tube that fills as the visit goes on, then is stamped for a repeat">
        <defs>
          <clipPath id="tube-body">
            <path d="M34 78 V340 a41 41 0 0 0 82 0 V78 Z" />
          </clipPath>
        </defs>
        <path d="M34 78 V340 a41 41 0 0 0 82 0 V78 Z" fill="var(--color-sheet)" />
        <g clipPath="url(#tube-body)">
          <rect
            x="30"
            y={BOTTOM - 230}
            width="90"
            height="260"
            fill="var(--color-stamp-red)"
            className="transition-transform duration-700 ease-out motion-reduce:transition-none"
            style={{ transform: `translateY(${240 - level * STEP_H}px)` }}
          />
        </g>
        <path d="M34 78 V340 a41 41 0 0 0 82 0 V78" fill="none" stroke="var(--color-ink)" strokeWidth="6" />
        <rect x="22" y="22" width="106" height="58" fill="var(--color-sky)" stroke="var(--color-ink)" strokeWidth="6" />
        <path d="M46 36 V66 M64 36 V66 M86 36 V66 M104 36 V66" stroke="var(--color-ink)" strokeWidth="4" />
        <rect x="46" y="110" width="58" height="104" fill="var(--color-sheet)" stroke="var(--color-ink)" strokeWidth="4" />
        <path d="M56 130 H94 M56 146 H84" stroke="var(--color-ink)" strokeWidth="5" />
        <path d="M58 168 V200 M66 168 V200 M72 168 V200 M82 168 V200 M88 168 V200 M93 168 V200" stroke="var(--color-ink)" strokeWidth="3" />
      </svg>
      <span
        className="tl-stamp absolute left-1/2 top-[66%] -ml-[40px] bg-sheet text-[10px] text-stamp-red sm:-ml-[62px] sm:text-[13px]"
        style={{ ...stampStyle(done, 0.1, '-9deg'), mixBlendMode: 'normal' }}
      >
        Repeat it
      </span>
    </div>
  )
}
