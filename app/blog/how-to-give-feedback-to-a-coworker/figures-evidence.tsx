'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { hlStyle, printStyle, stampStyle, useStepper } from './fx'

// ------------------------------------------------------------------------------
// desire gap: how much givers think receivers want feedback, against what receivers say
// ------------------------------------------------------------------------------
const GAP = [
  { label: 'Givers, asked how much the other person wants it', value: 4.21, tone: 'bg-peach' },
  { label: 'Givers first asked “if you were them, would you want it?”', value: 5.75, tone: 'bg-butter' },
  { label: 'Receivers, asked how much they want it', value: 7.8, tone: 'bg-mint' },
]

export function DesireGap() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  return (
    <Figure
      title="How much do people want feedback? Givers guess low"
      caption="Average ratings on a 0 to 10 scale in Experiment 4, where people recalled real situations in which feedback could have been given. The middle bar is the perspective-taking prompt the researchers tested."
      source="Abi-Esber, Abel, Schroeder and Gino, “Just Letting You Know,” Journal of Personality and Social Psychology (2022)."
    >
      <div ref={ref} className="space-y-4">
        {GAP.map((g, i) => (
          <div key={g.label}>
            <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
              <span className={i === 2 ? 'font-semibold text-ink' : 'text-ink-2'}>{g.label}</span>
              <CountUp value={g.value} start={inView} format={(n) => n.toFixed(2)} className="shrink-0 font-mono font-semibold text-ink" />
            </div>
            <div className="relative h-5 border-2 border-ink bg-paper">
              <div
                className={`h-full border-r-2 border-ink transition-[width] duration-1000 ease-out motion-reduce:transition-none ${g.tone}`}
                style={{ width: inView ? `${g.value * 10}%` : '0%', transitionDelay: `${i * 250}ms` }}
              />
            </div>
          </div>
        ))}
        <div className="flex flex-wrap items-center gap-3 border-t-2 border-ink pt-4">
          <span className="font-mono text-3xl font-bold text-ink">
            <CountUp value={2.6} start={inView} format={(n) => `${n.toFixed(1)}%`} />
          </span>
          <span className="max-w-md text-[13px] leading-snug text-ink-2">
            of people in the pilot field study told a survey administrator they had food or lipstick on their face.
          </span>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// rewrite builder: a vague comment rebuilt move by move
// ------------------------------------------------------------------------------
type Vague = 'team' | 'late' | 'negative' | 'great'
type Build = { label: string; vague: string; parts: [string, string][] }

const BUILDS: Record<Vague, Build> = {
  team: {
    label: '“Not a team player”',
    vague: '“You’re not really a team player.”',
    parts: [
      ['Ask', '“Can I share something from the planning meeting?”'],
      ['Moment', '“When we split the tasks, you took the two easiest and left before we’d covered the migration.”'],
      ['Effect', '“Priya and I stayed an hour to finish it, and we missed our own deadline.”'],
      ['Request', '“Next time, could we agree the split together before anyone leaves? What do you think?”'],
    ],
  },
  late: {
    label: '“Always late”',
    vague: '“You’re always late to our calls.”',
    parts: [
      ['Ask', '“Got two minutes about this morning’s stand-up?”'],
      ['Moment', '“You joined at 9:12, and it was the third time this week.”'],
      ['Effect', '“We repeated the updates for you, and the stand-up ran to 9:30.”'],
      ['Request', '“If 9:00 clashes with something, can we move it? Or can you message me when you’ll be late?”'],
    ],
  },
  negative: {
    label: '“Too negative”',
    vague: '“You’re so negative in meetings.”',
    parts: [
      ['Ask', '“Can I give you some feedback on the launch review?”'],
      ['Moment', '“When Sam proposed the pilot, your first words were ‘that won’t work’.”'],
      ['Effect', '“Sam didn’t speak again, and we never heard your actual concern, which I suspect was valid.”'],
      ['Request', '“Could you lead with the concern itself next time, like ‘I’m worried about support load’? How does that land?”'],
    ],
  },
  great: {
    label: '“Great job!”',
    vague: '“Great job on the presentation!”',
    parts: [
      ['Ask', '“Quick one about your presentation to finance.”'],
      ['Moment', '“You put the three options on one slide with the cost of each.”'],
      ['Effect', '“The CFO picked one in ten minutes. That usually takes two meetings.”'],
      ['Request', '“I’m going to borrow that format. Keep doing it.”'],
    ],
  },
}

export function RewriteBuilder() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [key, setKey] = useState<Vague>('team')
  const b = BUILDS[key]
  const step = useStepper(inView, b.parts.length + 1, 1100, key)

  return (
    <Figure
      title="Rebuild a vague comment, one move at a time"
      caption="Example rewrites. Each keeps one moment, one effect and one request, and the critical ones end with a question."
    >
      <div ref={ref}>
        <Segmented<Vague>
          label="Pick a vague comment"
          value={key}
          onChange={setKey}
          options={(Object.keys(BUILDS) as Vague[]).map((k) => ({ value: k, label: BUILDS[k].label }))}
        />
        <div className="mt-4 flex flex-wrap items-center gap-3 border-2 border-dashed border-ink bg-paper p-3">
          <p className={`text-[14px] text-ink-2 ${step > 0 ? 'line-through decoration-stamp-red decoration-2' : ''}`}>{b.vague}</p>
          <span key={`x-${key}`} className="tl-stamp text-stamp-red" style={stampStyle(step > 0, 0.1, '-5deg')}>
            {key === 'great' ? 'Nice, but empty' : 'Verdict'}
          </span>
        </div>
        <div className="mt-3 space-y-2">
          {b.parts.map(([tag, text], i) => {
            const on = step > i + 1
            return (
              <div key={`${key}-${tag}`} className="grid grid-cols-[76px_minmax(0,1fr)] items-start gap-2">
                <span
                  className={`tl-mono border-2 border-ink px-1.5 py-1 text-center text-[10px] font-bold transition-colors duration-300 ${
                    on ? 'bg-butter text-ink' : 'bg-paper text-ink-2'
                  }`}
                >
                  {tag}
                </span>
                <p className="tl-line text-[14px] leading-snug text-ink" style={printStyle(on, 0.05)}>
                  <span className="tl-mark" style={hlStyle(on && tag === 'Moment', 0.8)}>
                    {text}
                  </span>
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </Figure>
  )
}
