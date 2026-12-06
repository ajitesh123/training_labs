'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, StackedBar, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// a three-criterion rubric that scores in
// ------------------------------------------------------------------------------
// Criteria and level wording condensed from the Cross Academy rubric (adapted from NSTA).
const CRITERIA = [
  {
    name: 'Preparedness',
    levels: ['Does not know the role', 'Knows some of the role', 'Knows most of the role', 'Knows every part of the role'],
  },
  {
    name: 'Participation',
    levels: ['Does not take part', 'Speaks more than once, adds nothing new', 'Speaks more than once, adds something new each time', 'Speaks several times, new evidence each time'],
  },
  {
    name: 'Active listening',
    levels: ['Talks over others or repeats them', 'Listens, but barely responds', 'Responds thoughtfully, few questions', 'Responds to specific points and asks questions'],
  },
] as const

type Student = 'maya' | 'dev'

const STUDENTS: Record<Student, { label: string; scores: [number, number, number]; note: string }> = {
  maya: {
    label: 'Maya, shop owner',
    scores: [4, 3, 2],
    note: 'Knew her role cold and made three new points, but talked over the parent twice.',
  },
  dev: {
    label: 'Dev, parent',
    scores: [2, 2, 4],
    note: 'Unsure of the parent’s facts and repeated one point, but asked the shop owner two real questions.',
  },
}

export function RubricScorer() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [who, setWho] = useState<Student>('maya')
  const live = useReplay(inView, who)
  const s = STUDENTS[who]
  const total = s.scores.reduce((a, b) => a + b, 0)

  return (
    <Figure
      title="Scoring one role play: three criteria, 4 points each"
      caption="The two students and their scores are invented examples. The criteria and level descriptions are condensed from the rubric in the Cross Academy role play guide."
      source="K. Patricia Cross Academy, Teaching Technique 23: Role Play, rubric adapted from the National Science Teachers Association (read December 2026)."
    >
      <div ref={ref}>
        <Segmented<Student>
          label="Choose a student"
          value={who}
          onChange={setWho}
          options={(Object.keys(STUDENTS) as Student[]).map((v) => ({ value: v, label: STUDENTS[v].label }))}
        />
        <div className="mt-5 space-y-4">
          {CRITERIA.map((c, ci) => {
            const score = s.scores[ci]
            return (
              <div key={c.name}>
                <div className="mb-1.5 flex items-center gap-2">
                  <p className="tl-mono w-28 shrink-0 text-[10.5px] font-semibold text-ink sm:w-36">{c.name}</p>
                  <div className="grid flex-1 grid-cols-4 gap-1.5">
                    {[1, 2, 3, 4].map((lvl) => {
                      const hit = live && lvl === score
                      return (
                        <div
                          key={lvl}
                          className={`border-2 border-ink py-1.5 text-center font-mono text-sm font-bold transition-colors duration-500 motion-reduce:transition-none ${
                            hit ? 'bg-butter shadow-[3px_3px_0_var(--color-ink)]' : 'bg-paper text-ink-2'
                          }`}
                          style={{ transitionDelay: `${ci * 250}ms` }}
                        >
                          {lvl}
                        </div>
                      )
                    })}
                  </div>
                </div>
                <p className="text-[13px] leading-snug text-ink-2 motion-reduce:![clip-path:none] sm:pl-[9.5rem]" style={printStyle(live, 0.2 + ci * 0.25)}>
                  {c.levels[score - 1]}
                </p>
              </div>
            )
          })}
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t-2 border-ink pt-4">
          <p className="max-w-md text-[13.5px] leading-snug text-ink">{s.note}</p>
          <div className="flex items-center gap-3">
            <p className="font-mono text-3xl font-bold text-ink">
              <CountUp value={live ? total : 0} start={inView} /> / 12
            </p>
            <span className={`tl-stamp text-[10px] ${total >= 9 ? 'text-stamp-green' : 'text-stamp-red'}`} style={stampStyle(live, 1.1, '-5deg')}>
              {total >= 9 ? 'Secure' : 'Replay it'}
            </span>
          </div>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// the evidence: one pooled effect, and who it was measured on
// ------------------------------------------------------------------------------
const ES = 0.818
const LOW = 0.6
const HIGH = 1.035
const AXIS = 1.2
const pct = (v: number) => `${(v / AXIS) * 100}%`

export function EvidenceScale() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <Figure
      title="What the 2025 meta-analysis found, and who was in it"
      caption="The band is the 95% confidence interval (0.600 to 1.035) around the pooled effect size of 0.818 for role play compared with control groups. 821 of the 907 participants were university students."
      source="Effectiveness of Role-play Method: A Meta-analysis, International Journal of Instruction (2025); Cambridge Journal of Education 55(3) (2025). Both read December 2026."
    >
      <div ref={ref} className="space-y-6">
        <div>
          <p className="tl-mono mb-3 text-[10.5px] text-ink-2">Pooled effect size, 12 studies, 22 effect sizes</p>
          <div className="relative h-14 border-b-2 border-ink">
            <div className="absolute bottom-0 left-0 top-0 border-l-2 border-dashed border-ink" />
            <div
              className="absolute bottom-3 h-5 border-2 border-ink bg-sky transition-[width] delay-200 duration-1000 ease-out motion-reduce:transition-none"
              style={{ left: pct(LOW), width: inView ? `${((HIGH - LOW) / AXIS) * 100}%` : '0%' }}
            />
            <div
              className={`absolute bottom-1 h-9 w-[3px] -translate-x-1/2 bg-ink transition-opacity delay-700 duration-300 ${inView ? 'opacity-100' : 'opacity-0'}`}
              style={{ left: pct(ES) }}
            />
            <span
              className="tl-stamp absolute -top-4 -translate-x-1/2 text-[11px] text-stamp-green"
              style={{ left: pct(ES), ...stampStyle(inView, 1.2, '-4deg') }}
            >
              ES <CountUp value={ES} start={inView} format={(n) => n.toFixed(3)} />
            </span>
          </div>
          <div className="tl-mono mt-1.5 flex justify-between text-[10px] text-ink-2">
            <span>0 · no effect</span>
            <span>0.6</span>
            <span>1.2</span>
          </div>
        </div>
        <div>
          <p className="tl-mono mb-2 text-[10.5px] text-ink-2">Who the 907 participants were</p>
          <StackedBar
            start={inView}
            format={(n) => Math.round(n).toLocaleString('en-US')}
            segments={[
              { label: 'University students', value: 821, colorClass: 'bg-sky' },
              { label: 'Secondary school students', value: 86, colorClass: 'bg-butter' },
            ]}
          />
        </div>
        <div className="border-2 border-dashed border-ink bg-paper p-3">
          <p className="tl-mono mb-2 text-[10px] text-ink-2">Language classrooms: 32 studies, 2000 to 2023</p>
          <div className="flex flex-wrap gap-x-4 gap-y-3 pt-1">
            {['Fluency', 'Pronunciation', 'Vocabulary'].map((o, i) => (
              <span key={o} className="tl-stamp text-[10px] text-stamp-green" style={stampStyle(inView, 1.5 + i * 0.3, i % 2 ? '4deg' : '-4deg')}>
                {o} up
              </span>
            ))}
          </div>
        </div>
      </div>
    </Figure>
  )
}
