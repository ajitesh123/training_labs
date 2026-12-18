'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// the if-then planner: a cue that already happens, one small task, blocks on the week
// ------------------------------------------------------------------------------
type Cue = 'standup' | 'lunch' | 'friday'
type Task = 'run' | 'retry' | 'replay'

const CUES: Record<Cue, { label: string; when: string; days: number[]; time: string }> = {
  standup: { label: 'After stand-up', when: 'the Tuesday or Thursday stand-up ends', days: [1, 3], time: '9:45' },
  lunch: { label: 'Back from lunch', when: 'I sit down after lunch on Monday or Wednesday', days: [0, 2], time: '1:30' },
  friday: { label: 'Friday wind-down', when: 'it is 4 p.m. on Friday', days: [4], time: '4:00' },
}

const TASKS: Record<Task, { label: string; then: string; minutes: number }> = {
  run: { label: 'One role play', then: 'I run the pricing call once, start to finish', minutes: 8 },
  retry: { label: 'Beat my last score', then: 'I retry the scenario with my lowest score', minutes: 10 },
  replay: { label: 'Replay a real call', then: 'I replay one of this week’s calls and redo the worst minute', minutes: 6 },
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']

export function IfThenPlanner() {
  const { ref, inView } = useInView<HTMLDivElement>(0.35)
  const [cue, setCue] = useState<Cue>('standup')
  const [task, setTask] = useState<Task>('run')
  const live = useReplay(inView, `${cue}-${task}`)
  const c = CUES[cue]
  const t = TASKS[task]
  const weekly = c.days.length * t.minutes

  return (
    <Figure
      title="Write the plan as “if this happens, then I do that”"
      caption="Example plans. Pick a moment that already happens every week and a task small enough to finish before anyone needs you. The minutes are our suggestions, not research findings."
      source="Gollwitzer and Sheeran, Advances in Experimental Social Psychology (2006): 94 tests, average effect d = .65."
    >
      <div ref={ref} className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className="tl-mono mb-1.5 text-[10.5px] font-semibold text-ink-2">If</p>
            <Segmented<Cue>
              label="Moment"
              value={cue}
              onChange={setCue}
              options={(Object.keys(CUES) as Cue[]).map((k) => ({ value: k, label: CUES[k].label }))}
            />
          </div>
          <div>
            <p className="tl-mono mb-1.5 text-[10.5px] font-semibold text-ink-2">Then</p>
            <Segmented<Task>
              label="Task"
              value={task}
              onChange={setTask}
              options={(Object.keys(TASKS) as Task[]).map((k) => ({ value: k, label: TASKS[k].label }))}
            />
          </div>
        </div>

        <div className="border-2 border-ink bg-paper p-3 sm:p-4">
          <p className="text-[16px] font-semibold leading-snug text-ink sm:text-[17px]">
            <span className="inline-block" style={printStyle(live, 0.05)}>
              If {c.when},
            </span>{' '}
            <span className="inline-block" style={printStyle(live, 0.8)}>
              then {t.then}.
            </span>
          </p>
        </div>

        <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
          {DAYS.map((d, i) => {
            const booked = c.days.includes(i)
            return (
              <div key={d} className="border-2 border-ink bg-sheet">
                <p className="tl-mono border-b-2 border-ink bg-paper py-1 text-center text-[10.5px] font-semibold text-ink">{d}</p>
                <div className="relative h-[74px] p-1">
                  {booked && (
                    <span
                      className="tl-stamp absolute inset-x-1 top-2 block whitespace-normal bg-butter px-1 py-1.5 text-center text-[10px] leading-tight text-ink"
                      style={{ ...stampStyle(live, 1.5 + c.days.indexOf(i) * 0.25, i % 2 ? '3deg' : '-3deg'), mixBlendMode: 'normal', outline: 'none' }}
                    >
                      {c.time}
                      <br />
                      {t.minutes} min
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
        <p className="text-[14px] text-ink-2">
          That is <strong className="font-mono text-ink">{weekly} minutes</strong> a week, small enough that “too busy” stops being true.
        </p>
      </div>
    </Figure>
  )
}
