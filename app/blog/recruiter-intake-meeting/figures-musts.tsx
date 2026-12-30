'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// the wish list, two questions, and what each must-have does to the pool
// ------------------------------------------------------------------------------
type Bucket = 'must' | 'teach' | 'drop'
type Item = { said: string; reject: boolean; learn: boolean; bucket: Bucket; note: string; share: number }

// Example shares of applicants who meet each item. Made up for the figure, not data.
const ITEMS: Item[] = [
  { said: 'Bachelor’s degree', reject: false, learn: false, bucket: 'drop', note: 'His best lead, Juan, had none', share: 0.45 },
  { said: '5+ years in dispatch', reject: false, learn: false, bucket: 'drop', note: 'Juan had three', share: 0.35 },
  { said: 'Has led a shift of 5+ people', reject: true, learn: false, bucket: 'must', note: 'Screen: crew size and one hard night', share: 0.5 },
  { said: 'Works 6 p.m. to 4:30 a.m., four nights', reject: true, learn: false, bucket: 'must', note: 'Screen: first question, yes or no', share: 0.4 },
  { said: 'Calm under pressure', reject: true, learn: false, bucket: 'must', note: 'Rewritten: has handled a bad night alone', share: 0.6 },
  { said: 'Knows McLeod, our dispatch software', reject: false, learn: true, bucket: 'teach', note: 'Any dispatch software will do', share: 0.15 },
  { said: 'Knows hours-of-service rules', reject: false, learn: true, bucket: 'teach', note: 'Covered in the first two weeks', share: 0.55 },
]

const APPLICANTS = 200
const pool = (items: Item[]) => Math.round(items.reduce((n, i) => n * i.share, APPLICANTS))
const POOL_WISH = pool(ITEMS)
const POOL_TESTED = pool(ITEMS.filter((i) => i.bucket === 'must'))

const BADGE: Record<Bucket, { label: string; cls: string; fill: string }> = {
  must: { label: 'Must-have', cls: 'text-stamp-green', fill: 'bg-mint' },
  teach: { label: 'Teach it', cls: 'text-ink', fill: 'bg-butter' },
  drop: { label: 'Drop it', cls: 'text-stamp-red', fill: 'bg-sheet' },
}

type View = 'wish' | 'tested'

function YesNo({ yes, show }: { yes: boolean; show: boolean }) {
  return (
    <span
      className={`inline-block w-9 border-2 border-ink text-center font-mono text-[10px] font-bold transition-opacity duration-300 ${
        yes ? 'bg-ink text-sheet' : 'bg-sheet text-ink'
      } ${show ? 'opacity-100' : 'opacity-0'}`}
    >
      {yes ? 'Yes' : 'No'}
    </span>
  )
}

export function WishListSorter() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  const [view, setView] = useState<View>('tested')
  const step = useStepper(inView && view === 'tested', ITEMS.length, 420, view)
  const tested = view === 'tested'
  const shown = tested ? POOL_TESTED : POOL_WISH

  return (
    <Figure
      title="Seven requirements, two questions. Watch what each one does to the pool"
      caption="A made-up wish list for the night dispatch supervisor. The shares of applicants who meet each item are example inputs, and the pool treats them as independent, which real requirements are not. The point is the multiplication: every must-have shrinks the pool by its own share."
    >
      <div ref={ref}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Segmented<View>
            label="Which list to show"
            value={view}
            onChange={setView}
            options={[
              { value: 'wish', label: 'As written' },
              { value: 'tested', label: 'After two questions' },
            ]}
          />
          <p className="text-sm text-ink-2">
            <CountUp value={shown} start={inView} className="font-mono text-2xl font-bold text-ink" /> of {APPLICANTS} applicants
            left
          </p>
        </div>

        <div className="mt-4 border-2 border-ink">
          <div className="tl-mono grid grid-cols-[minmax(0,1fr)_44px_44px] gap-2 border-b-2 border-ink bg-paper px-2.5 py-1.5 text-[9px] font-bold text-ink-2 sm:grid-cols-[minmax(0,1fr)_88px_88px_112px] sm:text-[10px]">
            <span>Manager’s list</span>
            <span className="text-center">
              <span className="sm:hidden">Reject?</span>
              <span className="hidden sm:inline">Reject without?</span>
            </span>
            <span className="text-center">
              <span className="sm:hidden">Learn?</span>
              <span className="hidden sm:inline">Learn in 90 days?</span>
            </span>
            <span className="hidden sm:block">Result</span>
          </div>
          {ITEMS.map((it, i) => {
            const on = tested && step > i
            const b = BADGE[it.bucket]
            return (
              <div
                key={`${view}-${it.said}`}
                className={`grid grid-cols-[minmax(0,1fr)_44px_44px] items-center gap-2 border-b border-ink/25 px-2.5 py-2 transition-colors duration-500 last:border-b-0 sm:grid-cols-[minmax(0,1fr)_88px_88px_112px] ${
                  on ? b.fill : 'bg-sheet'
                }`}
              >
                <div className="min-w-0">
                  <p
                    className={`text-[13px] font-semibold leading-snug text-ink ${on && it.bucket === 'drop' ? 'line-through decoration-stamp-red decoration-2' : ''}`}
                  >
                    {it.said}
                  </p>
                  <p className={`text-[11.5px] leading-snug text-ink-2 transition-opacity duration-500 ${on ? 'opacity-100' : 'opacity-0'}`}>
                    {it.note}
                  </p>
                  <span className={`tl-stamp mt-1.5 sm:hidden ${b.cls}`} style={stampStyle(on, 0.2, '-3deg')}>
                    {b.label}
                  </span>
                </div>
                <div className="text-center">
                  <YesNo yes={it.reject} show={on} />
                </div>
                <div className="text-center">{!it.reject && <YesNo yes={it.learn} show={on} />}</div>
                <div className="hidden sm:block">
                  <span className={`tl-stamp ${b.cls}`} style={stampStyle(on, 0.2, i % 2 ? '4deg' : '-4deg')}>
                    {b.label}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
        <p className="mt-3 text-[13px] leading-snug text-ink-2">
          {tested
            ? 'Three must-haves left, each with a screen question. Two items move to training, two leave the ad.'
            : 'Seven requirements, all marked required. Nobody in the example pool meets all of them.'}
        </p>
      </div>
    </Figure>
  )
}
