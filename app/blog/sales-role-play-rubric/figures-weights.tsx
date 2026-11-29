'use client'

import { useState } from 'react'
import { Figure, Segmented, type Segment, StackedBar, useInView } from '@/components/blog/figures'

// ------------------------------------------------------------------------------
// published weights from three collegiate sales competition rubrics
// ------------------------------------------------------------------------------
type Rubric = 'icsc' | 'discovery' | 'presenting'

const C = {
  open: 'bg-butter',
  needs: 'bg-sky',
  review: 'bg-sky-soft',
  present: 'bg-mint',
  objection: 'bg-peach',
  commit: 'bg-[var(--color-flame)]',
  overall: 'bg-paper',
}

const RUBRICS: Record<Rubric, { name: string; note: string; segments: Segment[] }> = {
  icsc: {
    name: 'ICSC, Round 1 role play',
    note: 'First meeting: almost half the score is discovery.',
    segments: [
      { label: 'Meeting opening', value: 5, colorClass: C.open },
      { label: 'Needs identification', value: 45, colorClass: C.needs },
      { label: 'Presentation', value: 10, colorClass: C.present },
      { label: 'Overcoming objections', value: 15, colorClass: C.objection },
      { label: 'Gains commitment', value: 10, colorClass: C.commit },
      { label: 'Communication, credibility', value: 15, colorClass: C.overall },
    ],
  },
  discovery: {
    name: 'NCSC 2026, need discovery',
    note: 'Discovery call: needs identification leads again.',
    segments: [
      { label: 'Approach', value: 10, colorClass: C.open },
      { label: 'Needs identification', value: 40, colorClass: C.needs },
      { label: 'Presenting solutions', value: 20, colorClass: C.present },
      { label: 'Handling objections', value: 10, colorClass: C.objection },
      { label: 'Gaining commitment', value: 15, colorClass: C.commit },
      { label: 'Overall', value: 5, colorClass: C.overall },
    ],
  },
  presenting: {
    name: 'NCSC 2026, presenting solutions',
    note: 'Second call: the weight moves to the solution.',
    segments: [
      { label: 'Approach', value: 10, colorClass: C.open },
      { label: 'Review of previous call', value: 20, colorClass: C.review },
      { label: 'Presenting solutions', value: 40, colorClass: C.present },
      { label: 'Handling objections', value: 10, colorClass: C.objection },
      { label: 'Gaining commitment', value: 15, colorClass: C.commit },
      { label: 'Overall', value: 5, colorClass: C.overall },
    ],
  },
}

export function WeightsFigure() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [r, setR] = useState<Rubric>('icsc')
  const rubric = RUBRICS[r]

  return (
    <Figure
      title="Where the points go in three published sales role play rubrics"
      caption="Weights as printed on each judging form, in percent of the total score. ICSC communication (10) and credibility (5) are combined into one segment."
      source="International Collegiate Sales Competition, Florida State University, Round 1 and Wild Card assessment form (2026); National Collegiate Sales Competition, Need Discovery and Presenting Solutions rubrics (January 2026)."
    >
      <div ref={ref}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Rubric>
            label="Rubric"
            value={r}
            onChange={setR}
            options={[
              { value: 'icsc', label: 'ICSC first meeting' },
              { value: 'discovery', label: 'NCSC discovery' },
              { value: 'presenting', label: 'NCSC presenting' },
            ]}
          />
        </div>
        <p className="mb-1 text-sm font-semibold text-ink">{rubric.name}</p>
        <p className="mb-3 text-xs text-ink-2">{rubric.note}</p>
        <StackedBar segments={rubric.segments} start={inView} format={(n) => `${Math.round(n)}%`} scaleMax={100} />
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// vague labels vs anchored levels: three raters, one clip
// ------------------------------------------------------------------------------
type Mode = 'vague' | 'anchored'

const LABELS: Record<Mode, string[]> = {
  vague: ['Poor', 'Fair', 'Good', 'Excellent'],
  anchored: ['Argues or gives in at once', 'Answers without asking why', 'Asks before answering', 'Asks, answers, confirms'],
}

// Example scores from three raters for the same clip, on a 1 to 4 scale.
const RATERS: { name: string; fill: string; scores: Record<Mode, number> }[] = [
  { name: 'Manager A', fill: 'bg-sky', scores: { vague: 3, anchored: 1 } },
  { name: 'Manager B', fill: 'bg-butter', scores: { vague: 1, anchored: 1 } },
  { name: 'Manager C', fill: 'bg-mint', scores: { vague: 4, anchored: 2 } },
]

export function AnchorsFigure() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [mode, setMode] = useState<Mode>('vague')
  const scores = RATERS.map((x) => x.scores[mode])
  const spread = Math.max(...scores) - Math.min(...scores)

  return (
    <Figure
      title="Three managers score the same objection, with and without level descriptions"
      caption="Example scores, to show the mechanism rather than measured data. The clip: the buyer says the price is too high, and the rep offers 15% off at once. With adjectives, each manager imagines a different standard; with descriptions, they are reading the same one."
      source="Rater training and descriptions improving agreement: Oakleaf (2009), Journal of the American Society for Information Science and Technology; HEQCO, Guide to Developing Valid and Reliable Rubrics."
    >
      <div ref={ref}>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Mode>
            label="Level labels"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'vague', label: 'Adjectives only' },
              { value: 'anchored', label: 'Described levels' },
            ]}
          />
          <p className="text-sm text-ink-2">
            Spread: <span className="font-mono text-lg font-bold text-ink">{spread}</span> {spread === 1 ? 'level' : 'levels'}
          </p>
        </div>
        <div className="space-y-3">
          {RATERS.map((x, i) => (
            <div key={x.name} className="grid grid-cols-[84px_1fr] items-center gap-3">
              <span className="tl-mono text-[10px] font-semibold text-ink-2">{x.name}</span>
              <div className="relative h-8 border-2 border-ink bg-paper">
                <div className="absolute inset-0 grid grid-cols-4">
                  {[0, 1, 2, 3].map((c) => (
                    <span key={c} className="border-r border-ink/20 last:border-r-0" />
                  ))}
                </div>
                <span
                  className={`absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 border-2 border-ink ${x.fill} transition-[left] duration-700 ease-out motion-reduce:transition-none`}
                  style={{ left: inView ? `${(x.scores[mode] - 0.5) * 25}%` : '0%', transitionDelay: `${i * 120}ms` }}
                />
              </div>
            </div>
          ))}
          <div className="grid grid-cols-[84px_1fr] gap-3">
            <span />
            <div className="grid grid-cols-4 gap-1">
              {LABELS[mode].map((l, i) => (
                <span key={l} className="text-center text-[10.5px] leading-tight text-ink-2">
                  <span className="font-mono font-semibold text-ink">{i + 1}</span>
                  <span className="block">{l}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Figure>
  )
}
