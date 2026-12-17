'use client'

import { useEffect, useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { useReplay } from './fx'

// ------------------------------------------------------------------------------
// how long does each lesson wait before anyone uses it?
// ------------------------------------------------------------------------------
type Plan = 'subjects' | 'calls'
// Days are working days. `use` is the first day the lesson is needed on a live call.
type Lesson = { name: string; from: number; to: number; use: number }

const DAYS = 21
const PLANS: Record<Plan, { tab: string; lessons: Lesson[]; read: string }> = {
  subjects: {
    tab: 'Subject by subject',
    lessons: [
      { name: 'Checking ID', from: 1, to: 4, use: 21 },
      { name: 'Screens', from: 5, to: 8, use: 21 },
      { name: 'Rules', from: 9, to: 12, use: 21 },
      { name: 'What to say', from: 13, to: 16, use: 21 },
      { name: 'Writing notes', from: 17, to: 20, use: 21 },
    ],
    read: 'Everything is needed on the same morning. The first lesson has been sitting there for 17 working days.',
  },
  calls: {
    tab: 'Call by call',
    lessons: [
      { name: 'Where’s my order?', from: 1, to: 5, use: 6 },
      { name: 'I want to return this', from: 6, to: 8, use: 9 },
      { name: 'You charged me twice', from: 9, to: 12, use: 13 },
      { name: 'I’ve moved house', from: 13, to: 16, use: 17 },
      { name: 'I want to cancel', from: 17, to: 20, use: 21 },
    ],
    read: 'Every lesson is used the next working day. The new hire is on the phone from day six, and still learning in the afternoons.',
  },
}
const WAIT_MS = 4200
const left = (day: number) => `${((day - 1) / DAYS) * 100}%`
const averageWait = (lessons: Lesson[]) => Math.round(lessons.reduce((sum, l) => sum + (l.use - l.to), 0) / lessons.length)

export function LessonWait() {
  const { ref, inView } = useInView<HTMLDivElement>(0.35)
  const [plan, setPlan] = useState<Plan>('subjects')
  const [touched, setTouched] = useState(false)
  const live = useReplay(inView, plan)
  const { lessons, read } = PLANS[plan]
  const wait = averageWait(lessons)

  // Shows the usual order first, then the other one.
  useEffect(() => {
    if (!inView || touched || plan === 'calls') return
    const id = window.setTimeout(() => setPlan('calls'), WAIT_MS)
    return () => window.clearTimeout(id)
  }, [inView, touched, plan])

  const choose = (p: Plan) => {
    setTouched(true)
    setPlan(p)
  }

  return (
    <Figure
      title="Twenty training days. How long does each lesson wait to be used?"
      caption="Two example schedules of the same length. Blue is the lesson, red is the wait, and the dark square is the first live call that needs it."
    >
      <div ref={ref}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Segmented<Plan>
            label="Order of lessons"
            value={plan}
            onChange={choose}
            options={(Object.keys(PLANS) as Plan[]).map((p) => ({ value: p, label: PLANS[p].tab }))}
          />
          <p className={`border-2 border-ink px-3 py-1.5 font-mono text-[16px] font-bold leading-none text-ink transition-colors duration-500 ${plan === 'calls' ? 'bg-mint' : 'bg-peach'}`}>
            Average wait: {wait} {wait === 1 ? 'day' : 'days'}
          </p>
        </div>
        <ol className="mt-4 space-y-2.5 border-2 border-ink bg-paper p-3 sm:p-4">
          {lessons.map((l, i) => (
            <li key={`${plan}-${i}`}>
              <p className="text-[15px] font-semibold leading-tight text-ink">{l.name}</p>
              <div className="relative mt-1 h-6 border-2 border-ink/25 bg-sheet">
                <span
                  className="absolute -inset-y-0.5 origin-left border-2 border-ink bg-sky transition-transform duration-500 ease-out motion-reduce:transition-none"
                  style={{ left: left(l.from), width: `${((l.to - l.from + 1) / DAYS) * 100}%`, transform: `scaleX(${live ? 1 : 0})`, transitionDelay: `${i * 220}ms` }}
                />
                <span
                  className="absolute top-1/2 h-[5px] origin-left -translate-y-1/2 bg-stamp-red transition-transform duration-700 ease-out motion-reduce:transition-none"
                  style={{ left: left(l.to + 1), width: `${((l.use - l.to - 1) / DAYS) * 100}%`, scale: live ? '1 1' : '0 1', transitionProperty: 'scale', transitionDelay: `${i * 220 + 400}ms` }}
                />
                <span
                  className="absolute -inset-y-0.5 bg-ink transition-opacity duration-200"
                  style={{ left: left(l.use), width: `${100 / DAYS}%`, opacity: live ? 1 : 0, transitionDelay: `${i * 220 + 1000}ms` }}
                />
              </div>
            </li>
          ))}
          <li aria-hidden className="flex justify-between pt-0.5 font-mono text-[13px] font-semibold text-ink">
            <span>Day 1</span>
            <span>Day 11</span>
            <span>Day 21</span>
          </li>
        </ol>
        <p key={plan} className="blog-fade-up mt-3 min-h-[66px] text-[15.5px] leading-snug text-ink sm:min-h-[44px]">
          {read}
        </p>
      </div>
    </Figure>
  )
}
