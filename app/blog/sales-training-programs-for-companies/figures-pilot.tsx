'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// pilot: count one behavior on ten calls per rep, before and after, with a comparison team
// ------------------------------------------------------------------------------
type When = 'before' | 'after'

const TEAMS = [
  { name: 'Pilot team, in the program', before: [3, 2, 4, 1], after: [7, 5, 6, 4], fill: 'bg-mint' },
  { name: 'Comparison team, not yet', before: [3, 3, 2, 3], after: [3, 4, 2, 3], fill: 'bg-sky' },
] as const

const CALLS = 10
const sum = (xs: readonly number[]) => xs.reduce((s, x) => s + x, 0)

export function PilotBeforeAfter() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [when, setWhen] = useState<When>('before')
  const live = useReplay(inView, when)

  return (
    <Figure
      title="Count one behavior on real calls, before and after, next to a team that did not train"
      caption="Invented numbers to show the method. The behavior counted here is ‘agrees a dated next step before the call ends’, heard on ten recorded calls per rep. The comparison team rules out a good month."
    >
      <div ref={ref}>
        <Segmented<When>
          label="When"
          value={when}
          onChange={setWhen}
          options={[
            { value: 'before', label: 'Week 0, before' },
            { value: 'after', label: 'Week 6, after' },
          ]}
        />
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {TEAMS.map((t) => {
            const reps = t[when]
            return (
              <div key={t.name} className="border-2 border-ink bg-paper p-3">
                <p className="tl-mono mb-2 text-[10.5px] font-semibold text-ink">{t.name}</p>
                <div className="space-y-1.5">
                  {reps.map((heard, r) => (
                    <div key={r} className="flex items-center gap-2">
                      <span className="tl-mono w-10 text-[10px] text-ink-2">Rep {r + 1}</span>
                      <div className="grid flex-1 grid-cols-10 gap-[3px]">
                        {Array.from({ length: CALLS }, (_, c) => (
                          <span
                            key={c}
                            className={`aspect-square border-[1.5px] border-ink transition-colors duration-300 ${
                              live && c < heard ? t.fill : 'bg-sheet'
                            }`}
                            style={{ transitionDelay: `${r * 120 + c * 35}ms` }}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-sm text-ink-2">
                  <CountUp value={live ? sum(reps) : 0} start={inView} className="font-mono text-2xl font-bold text-ink" /> of{' '}
                  {reps.length * CALLS} calls
                </p>
              </div>
            )
          })}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <span
            className={`tl-stamp ${when === 'after' ? 'text-stamp-green' : 'text-ink'}`}
            style={stampStyle(live, 1.5, when === 'after' ? '-4deg' : '3deg')}
          >
            {when === 'after' ? 'Calls changed' : 'Baseline'}
          </span>
          <p className="max-w-md text-[13px] leading-snug text-ink-2">
            {when === 'after'
              ? 'The pilot team went from 10 to 22 calls with a dated next step; the comparison team went from 11 to 12.'
              : 'Count before anyone starts training, or you will have nothing to compare against.'}
          </p>
        </div>
      </div>
    </Figure>
  )
}
