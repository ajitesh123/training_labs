'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { useReplay } from './fx'

// ------------------------------------------------------------------------------
// told, thought, heard: three lanes, one promotion chance
// ------------------------------------------------------------------------------
type Study = 'mba' | 'students' | 'good'

const STUDIES: Record<Study, { tab: string; told: number; thought: number; heard: number; read: string }> = {
  mba: {
    tab: 'Bad news, MBA class',
    told: 10,
    thought: 32,
    heard: 63,
    read: 'The employee’s chance was 10%. They walked out believing it was better than even. Observers who knew the real number and watched the recordings guessed the employee had heard 51%.',
  },
  students: {
    tab: 'Bad news, students',
    told: 10,
    thought: 37,
    heard: 51,
    read: 'The same slide in a larger group. Even the managers guessed the number had crept up on its way across the table. They guessed too low.',
  },
  good: {
    tab: 'Good news, students',
    told: 90,
    thought: 80,
    heard: 80,
    read: 'No gap between the two sides. Nobody has trouble saying pleasant things clearly.',
  },
}

export function ToldThoughtHeard() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [study, setStudy] = useState<Study>('mba')
  const live = useReplay(inView, study)
  const s = STUDIES[study]
  const lanes = [
    { label: 'The chance managers were told to get across', value: s.told, fill: 'bg-sheet' },
    { label: 'What managers thought the employee understood', value: s.thought, fill: 'bg-butter' },
    { label: 'What the employee understood', value: s.heard, fill: 'bg-sky' },
  ]

  return (
    <Figure
      title="“What are my chances of a promotion?” Watch the answer drift"
      caption="Average answers in face-to-face role plays, rounded. Managers were asked to get the chance across accurately without saying the number. 22 pairs of MBA students; 108 pairs of undergraduates, split between bad, middling and good news."
      source="Schaerer, Kern, Berger, Medvec and Swaab, Organizational Behavior and Human Decision Processes, 2018, Studies 2 and 3."
    >
      <div ref={ref}>
        <Segmented<Study>
          label="Study"
          value={study}
          onChange={setStudy}
          options={(Object.keys(STUDIES) as Study[]).map((k) => ({ value: k, label: STUDIES[k].tab }))}
        />
        <div className="relative mt-5 space-y-4">
          {lanes.map((lane, i) => (
            <div key={lane.label}>
              <p className="mb-1.5 text-[14.5px] font-semibold leading-snug text-ink">{lane.label}</p>
              <div className="relative h-12 border-2 border-ink bg-paper">
                <div
                  className="absolute inset-y-0 bg-peach transition-[left,width] duration-1000 ease-out motion-reduce:transition-none"
                  style={{
                    left: `${Math.min(s.told, live ? lane.value : s.told)}%`,
                    width: live ? `${Math.abs(lane.value - s.told)}%` : '0%',
                    transitionDelay: `${i * 350}ms`,
                  }}
                />
                <div className="absolute inset-y-0 border-l-[3px] border-dashed border-stamp-red" style={{ left: `${s.told}%` }} />
                <div
                  className={`absolute top-1/2 flex h-[54px] w-[62px] -translate-x-1/2 -translate-y-1/2 items-center justify-center border-2 border-ink transition-[left] duration-1000 ease-out motion-reduce:transition-none ${lane.fill}`}
                  style={{ left: `${live ? lane.value : s.told}%`, transitionDelay: `${i * 350}ms` }}
                >
                  <CountUp value={lane.value} start={inView} format={(n) => `${Math.round(n)}%`} className="font-mono text-[19px] font-bold text-ink" />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-1.5 flex justify-between font-mono text-[12px] text-ink-2">
          <span>0% no chance</span>
          <span>100% certain</span>
        </div>
        <p key={study} className="blog-fade-up mt-3 min-h-[88px] border-2 border-ink bg-paper px-3.5 py-2.5 text-[15px] leading-snug text-ink sm:min-h-[66px]">
          {s.read}
        </p>
      </div>
    </Figure>
  )
}
