'use client'

import { useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: the first minute of a bad-news call, turn by turn, with the clock running
// ------------------------------------------------------------------------------
type Turn =
  | { kind: 'say'; t: string; who: 'Clinician' | 'Patient'; text: string; stamp?: string }
  | { kind: 'pause'; t: string; label: string; stamp?: string }

const TURNS: Turn[] = [
  {
    kind: 'say',
    t: '0:00',
    who: 'Clinician',
    text: '“Hello, this is Dr. Rao from your surgeon’s office. Am I speaking with Maria? Can you confirm your date of birth?”',
    stamp: 'Right person',
  },
  { kind: 'say', t: '0:12', who: 'Patient', text: '“Yes, it’s Maria. March 4, 1971.”' },
  {
    kind: 'say',
    t: '0:16',
    who: 'Clinician',
    text: '“I’m calling about your biopsy. Is this a good time, and are you somewhere you can talk privately?”',
    stamp: 'Safe to talk',
  },
  { kind: 'say', t: '0:25', who: 'Patient', text: '“I’m at home. My husband is here.”' },
  {
    kind: 'say',
    t: '0:28',
    who: 'Clinician',
    text: '“I’m afraid the results are not what we hoped for.”',
    stamp: 'Warning shot',
  },
  { kind: 'pause', t: '0:31', label: 'Silence. Let it sit.' },
  { kind: 'say', t: '0:36', who: 'Clinician', text: '“The biopsy shows breast cancer.”', stamp: 'Plain words' },
  { kind: 'pause', t: '0:39', label: 'Silence. Nothing to see, so listen.' },
  { kind: 'say', t: '0:52', who: 'Clinician', text: '“I’m still here. Take your time.”', stamp: 'Stay on the line' },
]

const CLOCK = ['0:00', ...TURNS.map((x) => x.t), '1:00']
const STEP_MS = 1300

export function FirstMinuteHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const step = useStepper(inView, TURNS.length + 1, STEP_MS, 'hero')
  const clock = CLOCK[Math.min(step, CLOCK.length - 1)]

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-5 pt-5 shadow-[7px_7px_0_var(--color-ink)] sm:px-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ The first minute of a bad-news call ]</p>
        <p className="border-2 border-ink bg-butter px-2.5 py-1 font-mono text-[18px] font-bold tabular-nums text-ink" aria-live="off">
          {clock}
        </p>
      </div>
      <ol className="mt-4 space-y-2.5 border-2 border-ink bg-paper p-3 sm:p-4">
        {TURNS.map((x, i) => {
          const on = step > i
          return (
            <li key={i} className="grid grid-cols-[2.6rem_1fr] gap-2 sm:grid-cols-[3rem_1fr]">
              <span className={`tl-mono pt-1 text-[10.5px] font-semibold text-ink-2 transition-opacity duration-300 ${on ? 'opacity-100' : 'opacity-0'}`}>
                {x.t}
              </span>
              {x.kind === 'pause' ? (
                <div className={`transition-opacity duration-300 ${on ? 'opacity-100' : 'opacity-0'}`}>
                  <div className="h-3 border-2 border-dashed border-ink bg-sheet">
                    <div
                      className="h-full bg-sky transition-[width] duration-[1200ms] ease-linear motion-reduce:transition-none"
                      style={{ width: on ? '100%' : '0%' }}
                    />
                  </div>
                  <p className="tl-mono mt-1 text-[10px] text-ink-2">{x.label}</p>
                </div>
              ) : (
                <div className="flex flex-wrap items-start gap-x-3 gap-y-1.5">
                  <p
                    className={`min-w-0 flex-1 basis-56 text-[14px] leading-snug ${x.who === 'Clinician' ? 'font-medium text-ink' : 'text-ink-2'}`}
                    style={printStyle(on, 0)}
                  >
                    <span className={`tl-mono mr-1.5 border border-ink px-1 text-[9px] font-bold text-ink ${x.who === 'Clinician' ? 'bg-sky' : 'bg-peach'}`}>
                      {x.who}
                    </span>
                    {x.text}
                  </p>
                  {x.stamp && (
                    <span className="tl-stamp text-[10px] text-stamp-green" style={stampStyle(on, 0.7, i % 2 ? '3deg' : '-3deg')}>
                      {x.stamp}
                    </span>
                  )}
                </div>
              )}
            </li>
          )
        })}
      </ol>
      <p className="mt-3 text-[13px] leading-snug text-ink">
        Sixty seconds in, nobody has mentioned treatment. That comes when the patient asks, or after you ask what they understood.
      </p>
      <p className="mt-2 text-[11px] leading-snug text-ink-2">
        An example call written for this post; names and timings are invented. Check identity the way your organization requires.
      </p>
    </div>
  )
}
