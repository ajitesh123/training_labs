'use client'

import { useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// hero: one practice call, two people, checked line by line
// ------------------------------------------------------------------------------
type Line = { label: string; text: string }

const CUSTOMER: Line[] = [
  { label: 'Name', text: 'Mrs. Alvarez' },
  { label: 'Voice', text: 'A computer’s' },
  { label: 'Problem', text: 'Her scan was canceled' },
  { label: 'Mood', text: 'Furious' },
]
const EMPLOYEE: Line[] = [
  { label: 'Name', text: 'Dana Reed' },
  { label: 'Voice', text: 'Ten minutes of it' },
  { label: 'Problem', text: 'Interrupted her twice' },
  { label: 'Score', text: '41 out of 100' },
]
// Each pair of lines is checked customer first, then employee. Two stamps follow.
const CHECKS = CUSTOMER.length * 2
const LAST = CHECKS + 2

export function WhoIsRealHero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const step = useStepper(inView, LAST, 520, 'hero')

  return (
    <div
      ref={ref}
      className="tl-dots relative mb-12 border-2 border-ink bg-sheet px-3 pb-4 pt-4 shadow-[7px_7px_0_var(--color-ink)] sm:px-6 sm:pb-6 sm:pt-5"
    >
      <p className="tl-mono text-[11.5px] font-semibold text-ink-2">[ One practice call. Who is it about? ]</p>
      <div className="mt-4 grid gap-5 sm:grid-cols-2">
        <Person title="The customer" lines={CUSTOMER} checked={Math.ceil(step / 2)} real={false} done={step > CHECKS} />
        <Person title="Your employee" lines={EMPLOYEE} checked={Math.floor(step / 2)} real done={step > CHECKS + 1} />
      </div>
      <p className="mt-5 text-[11px] leading-snug text-ink-2">Both people here are invented. In your practice calls, only one of them is.</p>
    </div>
  )
}

type PersonProps = { title: string; lines: Line[]; checked: number; real: boolean; done: boolean }

/** A record card. Invented lines are crossed out, real ones are highlighted. */
function Person({ title, lines, checked, real, done }: PersonProps) {
  const faded = done && !real
  return (
    <section
      className={`relative border-2 px-3.5 pb-3 pt-3 transition-[background-color,border-color,box-shadow] duration-500 sm:px-4 ${
        faded ? 'border-dashed border-ink/50 bg-transparent' : 'border-ink bg-sheet'
      } ${done && real ? 'shadow-[5px_5px_0_var(--color-ink)]' : ''}`}
    >
      <h3 className={`font-mono text-[18px] font-bold uppercase leading-none sm:text-[20px] ${faded ? 'text-ink-2' : 'text-ink'}`}>{title}</h3>
      <dl className="mt-3 border-t-2 border-ink/80">
        {lines.map((l, i) => (
          <div key={l.label} className="relative border-b border-ink/20 py-2">
            <span
              aria-hidden
              className={`absolute inset-y-[3px] -left-1.5 -right-1.5 origin-left bg-butter transition-transform duration-300 ease-out motion-reduce:transition-none ${
                real && checked > i ? 'scale-x-100' : 'scale-x-0'
              }`}
            />
            <dt className="tl-mono relative text-[10.5px] font-semibold text-ink-2">{l.label}</dt>
            <dd className="relative mt-0.5 flex items-baseline justify-between gap-2">
              <span className={`relative text-[16.5px] font-semibold leading-snug ${!real && checked > i ? 'text-ink-2' : 'text-ink'}`}>
                {l.text}
                <span
                  aria-hidden
                  className={`absolute left-0 right-0 top-[54%] h-[2px] origin-left bg-stamp-red transition-transform duration-300 ease-out motion-reduce:transition-none ${
                    !real && checked > i ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </span>
              <span
                className={`shrink-0 font-mono text-[12.5px] font-bold uppercase transition-opacity duration-300 ${
                  checked > i ? 'opacity-100' : 'opacity-0'
                } ${real ? 'text-ink' : 'text-stamp-red'}`}
              >
                {real ? 'Real' : 'Made up'}
              </span>
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-3 h-[38px]">
        <span
          className={`tl-stamp ml-1 bg-sheet text-[17px] sm:text-[19px] ${real ? 'text-stamp-red' : 'text-stamp-green'}`}
          style={{ ...stampStyle(done, 0.1, real ? '-3deg' : '3deg'), mixBlendMode: 'normal' }}
        >
          {real ? 'On file' : 'Nobody'}
        </span>
      </div>
    </section>
  )
}
