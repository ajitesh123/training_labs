'use client'

import { useEffect, useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { useStepper } from './fx'

// ------------------------------------------------------------------------------
// the exam as fifty squares: how many you can miss on each certification
// ------------------------------------------------------------------------------
type Exam = 'ahip' | 'nabip'

const QUESTIONS = 50

const EXAMS: Record<Exam, { name: string; pass: number; need: number; facts: [string, string][] }> = {
  ahip: {
    name: 'AHIP',
    pass: 90,
    need: 45,
    facts: [
      ['Price', '$175, often $125 through a carrier or agency link'],
      ['Attempts', 'Three on the links we checked'],
      ['Time limit', 'Two hours'],
      ['CE credits', 'Extra charge, varies by state'],
    ],
  },
  nabip: {
    name: 'NABIP',
    pass: 85,
    need: 43,
    facts: [
      ['Price', '$100 plus a $3 service fee'],
      ['Attempts', 'Six'],
      ['Time limit', 'None listed on the course page'],
      ['CE credits', 'Included; check your state'],
    ],
  },
}

// Which squares show as missed: spread out, so the grid reads like a real answer sheet.
const MISSED = [7, 13, 21, 28, 34, 41, 47]

export function MissesGrid() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [exam, setExam] = useState<Exam>('ahip')
  const [touched, setTouched] = useState(false)
  const e = EXAMS[exam]
  const misses = QUESTIONS - e.need
  const step = useStepper(inView, QUESTIONS, 45, exam)
  const missed = MISSED.slice(0, misses)
  const done = step >= QUESTIONS

  // Shows the second exam once on its own after the first sheet is marked.
  useEffect(() => {
    if (!done || touched || exam === 'nabip') return
    const id = window.setTimeout(() => setExam('nabip'), 3200)
    return () => window.clearTimeout(id)
  }, [done, touched, exam])

  return (
    <Figure
      title="Fifty questions: how many can you miss and still pass?"
      caption="Peach squares are the misses each pass mark allows. 85% of 50 is 42.5, so NABIP needs 43 right. Check that your carriers accept NABIP before you pay for it."
      source="AHIP course page; PSM Brokerage (September 2026) for the AHIP discount, attempts and time limit; NABIP course page. All read December 2026."
    >
      <div ref={ref}>
        <Segmented<Exam>
          label="Certification"
          value={exam}
          onChange={(v) => {
            setTouched(true)
            setExam(v)
          }}
          options={[
            { value: 'ahip', label: 'AHIP' },
            { value: 'nabip', label: 'NABIP' },
          ]}
        />
        <div className="mt-4 grid gap-5 md:grid-cols-[1.1fr_1fr]">
          <div>
            <div className="grid grid-cols-10 gap-1" role="img" aria-label={`${e.need} of 50 needed to pass`}>
              {Array.from({ length: QUESTIONS }, (_, i) => {
                const on = step > i
                const miss = missed.includes(i)
                return (
                  <span
                    key={i}
                    className={`flex aspect-square items-center justify-center border-2 border-ink font-mono text-[11px] font-bold text-ink transition-colors duration-200 sm:text-[13px] ${
                      on ? (miss ? 'bg-peach' : 'bg-mint') : 'bg-paper'
                    }`}
                  >
                    {on ? (miss ? '✗' : '✓') : ''}
                  </span>
                )
              })}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-center">
              <div className="border-2 border-ink bg-mint p-2">
                <p className="tl-mono text-[9.5px] font-semibold text-ink">Pass mark</p>
                <CountUp value={e.pass} start={inView} format={(n) => `${Math.round(n)}%`} className="font-mono text-2xl font-bold text-ink" />
              </div>
              <div className="border-2 border-ink bg-peach p-2">
                <p className="tl-mono text-[9.5px] font-semibold text-ink">You can miss</p>
                <CountUp value={misses} start={inView} className="font-mono text-2xl font-bold text-ink" />
              </div>
            </div>
          </div>
          <dl className="divide-y-2 divide-ink border-2 border-ink bg-paper">
            {e.facts.map(([k, v]) => (
              <div key={k} className="px-3 py-2.5">
                <dt className="tl-mono text-[10px] font-semibold text-ink-2">{k}</dt>
                <dd className="mt-0.5 text-[14px] font-medium leading-snug text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Figure>
  )
}
