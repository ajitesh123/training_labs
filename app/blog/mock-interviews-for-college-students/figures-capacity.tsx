'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, SliderField, StackedBar, useInView } from '@/components/blog/figures'
import { capacity } from './content'

// ------------------------------------------------------------------------------
// how many students one staff member can give a mock interview, per year
// ------------------------------------------------------------------------------
type PerStudent = '1' | '2' | '3'
type Inputs = { students: number; minutes: number; hours: number; weeks: number }

const int = (n: number) => Math.round(n).toLocaleString('en-US')
const hrs = (n: number) => `${int(n)} h`

export function CapacityCalculator() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [i, setI] = useState<Inputs>({
    students: capacity.studentsPerStaff,
    minutes: capacity.minutesPerMock,
    hours: capacity.hoursPerWeek,
    weeks: capacity.weeksPerYear,
  })
  const [per, setPer] = useState<PerStudent>('1')
  const set = (k: keyof Inputs) => (v: number) => setI((p) => ({ ...p, [k]: v }))

  const neededHours = (i.students * Number(per) * i.minutes) / 60
  const availableHours = i.hours * i.weeks
  const mocksPossible = (availableHours * 60) / i.minutes
  const coverage = Math.min(100, (mocksPossible / (i.students * Number(per))) * 100)
  const gap = Math.max(0, neededHours - availableHours)
  const scale = Math.max(neededHours, availableHours)

  return (
    <Figure
      title="Can one career staff member give every student a mock interview?"
      caption="Defaults: 1,889 students per career staff member is the national average in NACE’s 2024-25 benchmarks, as summarized by the Pell Institute, and 45 minutes is the mock length NACE’s practitioners suggest. Ten staff hours a week on mocks and 30 weeks a year are example inputs; change them to match your office."
      source="NACE 2024-25 Career Services Benchmarks (February 2025) via Pell Institute (February 2026); NACE, Preparing students for, setting up mock interviews (January 2019)."
    >
      <div ref={ref} className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4">
          <SliderField label="Students per career staff member" value={i.students} min={300} max={3000} step={1} onChange={set('students')} format={int} hint="Default: NACE national average" />
          <SliderField label="Minutes per mock, with feedback" value={i.minutes} min={30} max={60} step={5} onChange={set('minutes')} format={(n) => `${n} min`} />
          <SliderField label="Staff hours a week on mocks" value={i.hours} min={1} max={30} step={1} onChange={set('hours')} format={(n) => `${n} h`} />
          <SliderField label="Weeks a year mocks run" value={i.weeks} min={10} max={45} step={1} onChange={set('weeks')} format={(n) => `${n} wk`} />
          <div>
            <p className="mb-1.5 text-sm text-ink-2">Mocks each student should get</p>
            <Segmented<PerStudent>
              label="Mocks per student"
              value={per}
              onChange={setPer}
              options={[
                { value: '1', label: 'One' },
                { value: '2', label: 'Two' },
                { value: '3', label: 'Three' },
              ]}
            />
          </div>
        </div>

        <div className="border-2 border-ink bg-paper p-5 shadow-[5px_5px_0_var(--color-ink)]">
          <p className="tl-mono text-[10.5px] text-ink-2">Share of needed mocks one person can run</p>
          <CountUp value={coverage} start={inView} format={(n) => `${Math.round(n)}%`} className="block font-mono text-5xl font-bold text-ink" />
          <p className="mb-5 text-sm text-ink-2">
            <CountUp value={mocksPossible} start={inView} format={int} className="font-semibold text-ink" /> mocks a year for{' '}
            {int(i.students)} students
          </p>

          <div className="space-y-4">
            <div>
              <p className="mb-1.5 text-xs font-semibold text-ink">Hours needed</p>
              <StackedBar
                start={inView}
                format={hrs}
                scaleMax={scale}
                legendCols={1}
                segments={[{ label: `${per} × ${i.minutes}-min mock for every student`, value: neededHours, colorClass: 'bg-peach' }]}
              />
            </div>
            <div>
              <p className="mb-1.5 text-xs font-semibold text-ink">Hours available</p>
              <StackedBar
                start={inView}
                format={hrs}
                scaleMax={scale}
                legendCols={1}
                segments={[{ label: `${i.hours} h a week × ${i.weeks} weeks`, value: availableHours, colorClass: 'bg-mint' }]}
              />
            </div>
          </div>

          <p className="mt-5 border-2 border-dashed border-ink bg-sheet p-3 text-sm text-ink-2">
            {gap > 0 ? (
              <>
                The gap is <CountUp value={gap} start={inView} format={hrs} className="font-bold text-ink" />, about{' '}
                <CountUp value={gap / 40} start={inView} format={int} className="font-bold text-ink" /> full-time weeks. It has
                to come from peers, alumni, faculty or software.
              </>
            ) : (
              <>Staff hours cover every mock at these settings.</>
            )}
          </p>
        </div>
      </div>
    </Figure>
  )
}
