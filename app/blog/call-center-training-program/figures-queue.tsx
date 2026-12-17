'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { useStepper } from './fx'

// ------------------------------------------------------------------------------
// a hundred calls: each type a new hire learns colors in the ones they can take
// ------------------------------------------------------------------------------
type Center = 'shop' | 'power' | 'clinic'
type CallType = { name: string; share: number }

const CENTERS: Record<Center, { tab: string; types: CallType[] }> = {
  shop: {
    tab: 'Online shop',
    types: [
      { name: 'Where’s my order?', share: 34 },
      { name: 'I want to return this', share: 21 },
      { name: 'You charged me twice', share: 14 },
      { name: 'I’ve moved house', share: 10 },
      { name: 'I want to cancel', share: 8 },
    ],
  },
  power: {
    tab: 'Power company',
    types: [
      { name: 'I want to pay my bill', share: 28 },
      { name: 'Why is it so high?', share: 19 },
      { name: 'My power is out', share: 16 },
      { name: 'I’m moving in', share: 13 },
      { name: 'I can’t pay this month', share: 9 },
    ],
  },
  clinic: {
    tab: 'Clinic',
    types: [
      { name: 'I need an appointment', share: 38 },
      { name: 'I have to change mine', share: 22 },
      { name: 'Are my results in?', share: 12 },
      { name: 'What’s this bill?', share: 9 },
      { name: 'Do you take my plan?', share: 8 },
    ],
  },
}
const FILLS = ['bg-sky', 'bg-mint', 'bg-butter', 'bg-peach', 'bg-flame']
const HUNDRED = Array.from({ length: 100 }, (_, i) => i)

/** Running totals, so cell 40 knows it belongs to the second type. */
const totals = (types: CallType[]) => types.map((_, i) => types.slice(0, i + 1).reduce((sum, t) => sum + t.share, 0))

export function HundredCalls() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [center, setCenter] = useState<Center>('shop')
  const { types } = CENTERS[center]
  const auto = useStepper(inView, types.length, 1100, center)
  const [picked, setPicked] = useState<number | null>(null)
  const learned = picked ?? auto
  const sums = totals(types)
  const covered = learned === 0 ? 0 : sums[learned - 1]

  const choose = (c: Center) => {
    setPicked(null)
    setCenter(c)
  }

  return (
    <Figure
      title="A hundred calls from an ordinary Tuesday. How many can the new hire take?"
      caption="Invented mixes, to show the shape. Yours will differ, so count. Tap a call type to stop there."
    >
      <div ref={ref}>
        <Segmented<Center>
          label="Kind of call center"
          value={center}
          onChange={choose}
          options={(Object.keys(CENTERS) as Center[]).map((c) => ({ value: c, label: CENTERS[c].tab }))}
        />
        <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_1.05fr]">
          <div className="grid grid-cols-10 gap-[3px] border-2 border-ink bg-paper p-2" role="img" aria-label={`${covered} of 100 calls covered`}>
            {HUNDRED.map((n) => {
              const type = sums.findIndex((s) => n < s)
              const on = type >= 0 && type < learned
              return (
                <span
                  key={n}
                  className={`aspect-square border-[1.5px] border-ink transition-[background-color,transform] duration-300 motion-reduce:transition-none ${on ? FILLS[type] : 'scale-[0.82] bg-sheet'}`}
                  style={{ transitionDelay: on ? `${(n - (type === 0 ? 0 : sums[type - 1])) * 14}ms` : '0ms' }}
                />
              )
            })}
          </div>
          <div className="flex flex-col justify-between gap-3">
            <ol className="border-2 border-ink">
              {types.map((t, i) => (
                <li key={t.name} className="border-b-2 border-ink last:border-b-0">
                  <button
                    type="button"
                    aria-pressed={learned === i + 1}
                    onClick={() => setPicked(i + 1)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-2 px-2.5 py-[7px] text-left text-[15px] font-semibold leading-tight text-ink transition-colors duration-300 ${i < learned ? FILLS[i] : 'bg-sheet hover:bg-paper'}`}
                  >
                    <span>{t.name}</span>
                    <span className="font-mono">{t.share}</span>
                  </button>
                </li>
              ))}
            </ol>
            <p className="border-2 border-ink bg-sheet px-3 py-2.5 shadow-[4px_4px_0_var(--color-ink)]">
              <span className="font-mono text-[30px] font-bold leading-none text-ink">{covered}</span>
              <span className="ml-2 text-[15.5px] font-semibold text-ink">
                of 100, after learning {learned} {learned === 1 ? 'call' : 'calls'}
              </span>
            </p>
          </div>
        </div>
      </div>
    </Figure>
  )
}
