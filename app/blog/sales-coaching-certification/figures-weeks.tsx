'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useReplay, useStepper } from './fx'

// ------------------------------------------------------------------------------
// the same coaching model, taught over 13 weeks or in two days (Grant 2007), on a six-month ruler (Grant 2010)
// ------------------------------------------------------------------------------
type Format = 'spaced' | 'block'

const WEEKS = 26
const FORMATS: Record<Format, { label: string; weeks: number[]; people: number; skills: string; ei: string; eiOk: boolean }> = {
  spaced: {
    label: '13 weekly sessions',
    weeks: Array.from({ length: 13 }, (_, i) => i),
    people: 23,
    skills: 'Rose, by more',
    ei: 'Rose',
    eiOk: true,
  },
  block: {
    label: 'Two days, 3 weeks apart',
    weeks: [0, 3],
    people: 20,
    skills: 'Rose, by less',
    ei: 'No change',
    eiOk: false,
  },
}

export function SpacedVsBlock() {
  const { ref, inView } = useInView<HTMLDivElement>(0.35)
  const [format, setFormat] = useState<Format>('spaced')
  const f = FORMATS[format]
  const filled = useStepper(inView, f.weeks.length, format === 'spaced' ? 160 : 500, format)
  const done = filled >= f.weeks.length
  const live = useReplay(done, format) && done

  return (
    <Figure
      title="Same coaching model, taught two ways"
      caption="Each square is one week. The 13-week course met weekly for 2.5 hours with action learning between sessions; the two-day course had a three-week break between its days. The study compared participants before and after, without a control group, and did not measure long-term effects."
      source="Grant, Industrial and Commercial Training (2007); Grant, Journal of Change Management (2010), 99 managers."
    >
      <div ref={ref} className="space-y-4">
        <Segmented<Format>
          label="Course format"
          value={format}
          onChange={setFormat}
          options={[
            { value: 'spaced', label: FORMATS.spaced.label },
            { value: 'block', label: FORMATS.block.label },
          ]}
        />
        <div>
          <div className="grid grid-cols-[repeat(13,minmax(0,1fr))] gap-[3px]">
            {Array.from({ length: WEEKS }, (_, w) => {
              const idx = f.weeks.indexOf(w)
              const on = idx >= 0 && idx < filled
              return (
                <span key={w} className="relative h-6 border-2 border-ink bg-sheet sm:h-7">
                  <span
                    className={`absolute inset-0 bg-sky transition-transform duration-300 ease-[cubic-bezier(0.3,1.5,0.5,1)] motion-reduce:transition-none ${
                      on ? 'scale-100' : 'scale-0'
                    }`}
                  />
                </span>
              )
            })}
          </div>
          <div className="mt-2 border-2 border-ink bg-paper px-2 py-1.5">
            <div className="h-2.5 border-2 border-ink bg-sheet">
              <div
                className="h-full bg-butter transition-[width] duration-[1500ms] ease-out motion-reduce:transition-none"
                style={{ width: inView ? '100%' : '0%' }}
              />
            </div>
            <p className="mt-1 text-[12px] leading-snug text-ink-2">
              26 weeks: about how long the 2010 study found it took before managers felt coaching was worth what it cost them.
            </p>
          </div>
        </div>
        <div className="grid gap-2 sm:grid-cols-3">
          <Result label="People" value={`${f.people} participants`} />
          <Result label="Goal-focused coaching skills" value={f.skills} stamp={format === 'spaced' ? 'More' : 'Less'} ok={format === 'spaced'} on={live} />
          <Result label="Emotional intelligence" value={f.ei} stamp={f.eiOk ? 'Up' : 'Flat'} ok={f.eiOk} on={live} />
        </div>
      </div>
    </Figure>
  )
}

type ResultProps = { label: string; value: string; stamp?: string; ok?: boolean; on?: boolean }

function Result({ label, value, stamp, ok, on = false }: ResultProps) {
  return (
    <div className="flex min-h-[70px] items-center justify-between gap-2 border-2 border-ink bg-sheet px-3 py-2">
      <div>
        <p className="tl-mono text-[9.5px] font-semibold text-ink-2">{label}</p>
        <p className="text-[14.5px] font-semibold leading-snug text-ink">{value}</p>
      </div>
      {stamp && (
        <span
          className={`tl-stamp shrink-0 bg-sheet ${ok ? 'text-stamp-green' : 'text-stamp-red'}`}
          style={{ ...stampStyle(on, 0.1, ok ? '5deg' : '-5deg'), mixBlendMode: 'normal' }}
        >
          {stamp}
        </span>
      )}
    </div>
  )
}
