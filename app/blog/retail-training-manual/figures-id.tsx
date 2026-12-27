'use client'

import { useEffect, useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// ID check: today's cut-off dates for tobacco, and a sample ID to check against them
// ------------------------------------------------------------------------------
type Sample = 'tomorrow' | 'today' | 'age25' | 'age31' | 'custom'
type Ymd = { y: number; m: number; d: number }

const SAMPLES: { value: Exclude<Sample, 'custom'>; label: string }[] = [
  { value: 'tomorrow', label: 'Turns 21 tomorrow' },
  { value: 'today', label: 'Turned 21 today' },
  { value: 'age25', label: 'Age 25' },
  { value: 'age31', label: 'Age 31' },
]

const toYmd = (dt: Date): Ymd => ({ y: dt.getFullYear(), m: dt.getMonth() + 1, d: dt.getDate() })
const yearsAgo = (t: Ymd, n: number, dayShift = 0): Ymd => toYmd(new Date(t.y - n, t.m - 1, t.d + dayShift))
const fmt = (v: Ymd) => new Date(v.y, v.m - 1, v.d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
const iso = (v: Ymd) => `${v.y}-${String(v.m).padStart(2, '0')}-${String(v.d).padStart(2, '0')}`

/** Whole years between a birth date and today; the birthday counts on its own date. */
function ageOn(today: Ymd, dob: Ymd): number {
  const before = today.m < dob.m || (today.m === dob.m && today.d < dob.d)
  return today.y - dob.y - (before ? 1 : 0)
}

function sampleDob(today: Ymd, s: Exclude<Sample, 'custom'>): Ymd {
  switch (s) {
    case 'tomorrow':
      return yearsAgo(today, 21, 1)
    case 'today':
      return yearsAgo(today, 21)
    case 'age25':
      return yearsAgo(today, 25, -40)
    case 'age31':
      return yearsAgo(today, 31, -100)
  }
}

export function IdDateCheck() {
  const { ref, inView } = useInView<HTMLDivElement>()
  // the date is read after mount so the server and browser render the same first frame
  const [today, setToday] = useState<Ymd | null>(null)
  useEffect(() => setToday(toYmd(new Date())), [])
  // one observed wrapper for both states, so the observer never watches a node that unmounts
  return (
    <div ref={ref}>
      {today ? <IdCheckBody today={today} inView={inView} /> : <div className="my-8 h-[520px] border-2 border-ink bg-sheet" />}
    </div>
  )
}

function IdCheckBody({ today, inView }: { today: Ymd; inView: boolean }) {
  const [sample, setSample] = useState<Sample>('tomorrow')
  const [custom, setCustom] = useState<Ymd | null>(null)
  const live = useReplay(inView, `${sample}-${custom ? iso(custom) : ''}`)

  const dob = sample === 'custom' && custom ? custom : sampleDob(today, sample === 'custom' ? 'tomorrow' : sample)
  const age = ageOn(today, dob)
  const sell = age >= 21
  const mustCheck = age < 30

  const onDate = (v: string) => {
    const [y, m, d] = v.split('-').map(Number)
    if (!y || !m || !d) return
    setCustom({ y, m, d })
    setSample('custom')
  }

  return (
    <Figure
      title="The ID check page, written as today’s date: who can buy tobacco and who must show ID"
      caption="Uses today’s date on your device. Federal rule for cigarettes, smokeless tobacco and covered tobacco products including e-cigarettes; states and cities can set stricter rules, and alcohol follows state law. Sample IDs are made up."
      source="FDA, Tobacco 21 (updated February 2026) and the final rule effective September 30, 2024, read December 27, 2026."
    >
      <div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="border-2 border-ink bg-butter p-3">
            <p className="tl-mono text-[10px] font-bold text-ink-2">Can buy: 21 or older</p>
            <p className="mt-1 text-[13px] text-ink">Born on or before</p>
            <p className="font-mono text-xl font-bold text-ink">{fmt(yearsAgo(today, 21))}</p>
          </div>
          <div className="border-2 border-ink bg-sky-soft p-3">
            <p className="tl-mono text-[10px] font-bold text-ink-2">Must show photo ID: under 30</p>
            <p className="mt-1 text-[13px] text-ink">Born after</p>
            <p className="font-mono text-xl font-bold text-ink">{fmt(yearsAgo(today, 30))}</p>
          </div>
        </div>

        <div className="mb-4 mt-5 flex flex-wrap items-end gap-3">
          <Segmented<Sample>
            label="Sample ID"
            value={sample}
            onChange={(v) => {
              setCustom(null)
              setSample(v)
            }}
            options={SAMPLES}
          />
          <label className="flex items-center gap-2 text-xs text-ink-2">
            Or a date of birth
            <input
              type="date"
              value={sample === 'custom' && custom ? iso(custom) : ''}
              onChange={(e) => onDate(e.target.value)}
              className="border-2 border-ink bg-sheet px-2 py-1 font-mono text-[12px] text-ink"
            />
          </label>
        </div>

        <div className="grid items-center gap-4 sm:grid-cols-[1fr_1.2fr]">
          <div
            key={iso(dob)}
            className="blog-fade-up relative border-2 border-ink bg-paper p-3 shadow-[5px_5px_0_var(--color-ink)]"
          >
            <p className="tl-mono text-[10px] font-bold text-ink-2">Photo ID</p>
            <div className="mt-2 flex gap-3">
              <div className="tl-dots h-16 w-12 shrink-0 border-2 border-ink bg-sheet" />
              <div>
                <p className="text-[11px] text-ink-2">Date of birth</p>
                <p className="font-mono text-lg font-bold text-ink">{fmt(dob)}</p>
                <p className="text-[12px] text-ink-2">Age today: {age}</p>
              </div>
            </div>
            <span
              className={`tl-stamp absolute -right-2 -top-3 ${sell ? 'text-stamp-green' : 'text-stamp-red'}`}
              style={stampStyle(live, 0.45, sell ? '-6deg' : '6deg')}
            >
              {sell ? 'Sell' : 'Do not sell'}
            </span>
          </div>
          <div className="border-2 border-dashed border-ink bg-sheet p-3 text-[13.5px] leading-snug text-ink">
            {sell ? (
              <p>
                Old enough. {mustCheck ? 'Under 30, so the ID check was required; it was the right call to ask.' : 'Over 30, so federal rules do not require the check, but your store policy may.'}
              </p>
            ) : (
              <p>
                Say: “I’m sorry, I can’t sell this to you. The law says 21, and I go by the date on the ID.” Then stop: no argument, no
                “maybe next week,” and a manager if they push.
              </p>
            )}
          </div>
        </div>
      </div>
    </Figure>
  )
}
