'use client'

import { useState } from 'react'
import { Figure, Segmented, SliderField, StackedBar, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// follow-up hours next to the workshop they protect
// ------------------------------------------------------------------------------
type Partner = 'manager' | 'other'

const WORKSHOP_H = 16
const PRACTICE_MIN = 15
const CLIP_MIN = 10
const hours = (n: number) => `${n < 0.05 ? 0 : n < 10 ? n.toFixed(1) : Math.round(n)} h`
const count = (n: number) => `${n}`

export function FollowUpHours() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [reps, setReps] = useState(8)
  const [weeks, setWeeks] = useState(8)
  const [partner, setPartner] = useState<Partner>('other')

  const sessions = reps * weeks
  const practice = (sessions * PRACTICE_MIN) / 60
  const clip = (sessions * CLIP_MIN) / 60
  const workshop = reps * WORKSHOP_H
  const managerPractice = partner === 'manager' ? practice : 0
  const followUp = practice + clip + clip + managerPractice
  const managerWeekly = (clip + managerPractice) / weeks
  const scale = Math.max(workshop, followUp)

  return (
    <Figure
      title="What eight weeks of follow-up costs in hours, next to the workshop"
      caption="Our plan’s inputs: a two-day workshop of 16 hours, then 15 minutes of practice and one 10-minute clip review per rep per week. Hours only, with no prices."
    >
      <div ref={ref} className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <SliderField label="Reps on the team" value={reps} min={3} max={20} step={1} onChange={setReps} format={count} />
          <SliderField label="Weeks of follow-up" value={weeks} min={4} max={12} step={1} onChange={setWeeks} format={count} />
        </div>
        <Segmented<Partner>
          label="Who plays the buyer"
          value={partner}
          onChange={setPartner}
          options={[
            { value: 'other', label: 'A peer or AI plays the buyer' },
            { value: 'manager', label: 'The manager plays every buyer' },
          ]}
        />
        <div className="grid gap-5">
          <div>
            <p className="mb-2 text-sm font-semibold text-ink">The workshop</p>
            <StackedBar start={inView} format={hours} scaleMax={scale} segments={[{ label: 'Reps in the room', value: workshop, colorClass: 'bg-sky' }]} />
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold text-ink">The {weeks} weeks after it</p>
            <StackedBar
              start={inView}
              format={hours}
              scaleMax={scale}
              segments={[
                { label: 'Reps practicing', value: practice, colorClass: 'bg-butter' },
                { label: 'Reps reviewing a clip', value: clip, colorClass: 'bg-sky-soft' },
                { label: 'Manager reviewing clips', value: clip, colorClass: 'bg-mint' },
                { label: 'Manager playing the buyer', value: managerPractice, colorClass: 'bg-peach' },
              ]}
            />
          </div>
        </div>
        <p className="border-2 border-ink bg-paper p-3.5 text-[15px] leading-snug text-ink">
          The manager spends <strong>{hours(managerWeekly)} a week</strong> on it. All the follow-up together takes{' '}
          <strong>{Math.round((followUp / workshop) * 100)}%</strong> of the hours the workshop did.
        </p>
      </div>
    </Figure>
  )
}
