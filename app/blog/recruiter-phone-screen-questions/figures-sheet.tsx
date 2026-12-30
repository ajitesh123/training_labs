'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { MUSTS, type MustKey } from './content'
import { hlStyle, printStyle, stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// the score sheet: knockouts, three 1-to-4 scores, and the decision rule
// ------------------------------------------------------------------------------
type PassFail = 'pass' | 'fail'
type Score = '1' | '2' | '3' | '4'
type Decision = 'advance' | 'hold' | 'decline'

const KNOCKOUTS = [
  { key: 'schedule', label: 'Nights, yard and pay range work' },
  { key: 'auth', label: 'Authorized to work in the US' },
] as const
type KnockKey = (typeof KNOCKOUTS)[number]['key']

const SCORE_OPTS: { value: Score; label: string }[] = ['1', '2', '3', '4'].map((v) => ({ value: v as Score, label: v }))

function decide(knocks: Record<KnockKey, PassFail>, scores: Record<MustKey, Score>): { d: Decision; why: string } {
  const vals = Object.values(scores).map(Number)
  const total = vals.reduce((a, b) => a + b, 0)
  if (Object.values(knocks).includes('fail')) return { d: 'decline', why: 'A knockout failed. No score can make up for it.' }
  if (total <= 6) return { d: 'decline', why: `${total} of 12 is below the floor of 7.` }
  if (total >= 9 && !vals.includes(1)) return { d: 'advance', why: `${total} of 12, every knockout passed, no score of 1.` }
  if (vals.includes(1)) return { d: 'hold', why: 'A score of 1 needs a second look before the panel sees this person.' }
  return { d: 'hold', why: `${total} of 12 sits between the floor and the bar. Check the weakest answer with one more question.` }
}

const STAMP: Record<Decision, { label: string; cls: string }> = {
  advance: { label: 'Advance', cls: 'text-stamp-green' },
  hold: { label: 'Hold: one check', cls: 'text-ink' },
  decline: { label: 'Do not advance', cls: 'text-stamp-red' },
}

export function ScoreSheet() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [knocks, setKnocks] = useState<Record<KnockKey, PassFail>>({ schedule: 'pass', auth: 'pass' })
  const [scores, setScores] = useState<Record<MustKey, Score>>({ crew: '4', night: '3', record: '2' })
  const total = Object.values(scores).reduce((a, b) => a + Number(b), 0)
  const { d, why } = decide(knocks, scores)
  const live = useReplay(inView, `${d}`)
  const s = STAMP[d]

  return (
    <Figure
      title="Fill in the sheet. The decision follows the rule, not the mood"
      caption="An example rule for the night dispatch screen: every knockout must pass; advance at 9 or more out of 12 with no score of 1; do not advance at 6 or below. Agree your own cut-offs with the hiring manager at intake, and adjust them after the first 20 screens."
    >
      <div ref={ref} className="grid gap-5 md:grid-cols-[minmax(0,1fr)_200px]">
        <div className="space-y-3">
          {KNOCKOUTS.map((k) => (
            <div key={k.key} className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/25 pb-2.5">
              <p className="text-[13.5px] font-semibold text-ink">
                <span className="tl-mono mr-2 text-[9.5px] text-ink-2">Knockout</span>
                {k.label}
              </p>
              <Segmented<PassFail>
                label={k.label}
                value={knocks[k.key]}
                onChange={(v) => setKnocks((p) => ({ ...p, [k.key]: v }))}
                options={[
                  { value: 'pass', label: 'Pass' },
                  { value: 'fail', label: 'Fail' },
                ]}
              />
            </div>
          ))}
          {MUSTS.map((m) => (
            <div key={m.key} className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/25 pb-2.5 last:border-b-0">
              <p className="text-[13.5px] font-semibold text-ink">
                <span className="tl-mono mr-2 text-[9.5px] text-ink-2">1 to 4</span>
                {m.tab}
              </p>
              <Segmented<Score> label={m.tab} value={scores[m.key]} onChange={(v) => setScores((p) => ({ ...p, [m.key]: v }))} options={SCORE_OPTS} />
            </div>
          ))}
        </div>
        <div className="flex flex-col items-start gap-3 self-start border-2 border-ink bg-paper p-3 shadow-[5px_5px_0_var(--color-ink)]">
          <p className="tl-mono text-[10px] font-bold text-ink-2">Must-have total</p>
          <p className="font-mono text-4xl font-bold text-ink">
            <CountUp value={total} start={inView} durationMs={500} />
            <span className="text-lg text-ink-2"> / 12</span>
          </p>
          <span key={d} className={`tl-stamp ${s.cls}`} style={stampStyle(live, 0.1, '-5deg')}>
            {s.label}
          </span>
          <p className="text-[12.5px] leading-snug text-ink-2">{why}</p>
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// never ask: the question that slips out, and the job-related one to ask instead
// ------------------------------------------------------------------------------
type Topic = 'citizen' | 'kids' | 'health' | 'pay' | 'arrest'
type Swap = { key: Topic; tab: string; dont: string; instead: string; why: string }

const SWAPS: Swap[] = [
  {
    key: 'citizen',
    tab: 'Citizenship',
    dont: '“Are you a U.S. citizen?”',
    instead: '“Are you legally authorized to work in the United States?”',
    why: 'The EEOC says most employers should not ask about citizenship before an offer. Identity and work eligibility are checked on Form I-9 after hire.',
  },
  {
    key: 'kids',
    tab: 'Children',
    dont: '“Do you have kids? Who watches them at night?”',
    instead: '“The shift is 6 p.m. to 4:30 a.m., four nights a week. Can you work that schedule?”',
    why: 'The EEOC lists number of children and child care arrangements among questions that may be taken as evidence of intent to discriminate.',
  },
  {
    key: 'health',
    tab: 'Health',
    dont: '“Any health issues that would make nights hard?”',
    instead: '“The job means ten-hour shifts on the phones. Would you need an accommodation to do that?”',
    why: 'Before a conditional offer, the EEOC allows asking whether someone needs an accommodation for a specific duty, not about a condition.',
  },
  {
    key: 'pay',
    tab: 'Past pay',
    dont: '“What are you making now?”',
    instead: '“The range is $68,000 to $78,000. Where in it do you need to land?”',
    why: '18 states and D.C. bar private employers from asking about past pay, as of December 2026. Stating the range first works everywhere.',
  },
  {
    key: 'arrest',
    tab: 'Arrests',
    dont: '“Have you ever been arrested?”',
    instead: 'Nothing on the screen. Leave records to the background check, at the stage your local law allows.',
    why: 'The EEOC says an employer cannot refuse to hire someone simply because they were arrested, and some states bar asking until later.',
  },
]

export function NeverAskSwap() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const [key, setKey] = useState<Topic>('kids')
  const s = SWAPS.find((x) => x.key === key) ?? SWAPS[0]
  const live = useReplay(inView, key)

  return (
    <Figure
      title="The friendly question that slips out, and what to ask instead"
      caption="US federal guidance plus the state salary history count; state and city rules add more. Ask about the job’s requirements, never about the part of someone’s life you guess might get in the way."
      source="EEOC pre-employment inquiry pages, read December 2026; salary history count from OneTwo Resume’s tracker, checked December 22, 2026."
    >
      <div ref={ref}>
        <Segmented<Topic> label="Topic" value={key} onChange={setKey} options={SWAPS.map((x) => ({ value: x.key, label: x.tab }))} />
        <div key={key} className="mt-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-2 border-ink bg-peach px-3 py-2.5">
            <p className={`text-[14.5px] leading-snug text-ink transition-[text-decoration-color] duration-500 ${live ? 'line-through decoration-stamp-red decoration-2' : ''}`}>
              {s.dont}
            </p>
            <span className="tl-stamp text-stamp-red" style={stampStyle(live, 0.35, '5deg')}>
              Never ask
            </span>
          </div>
          <div className="border-2 border-ink bg-mint px-3 py-2.5 shadow-[5px_5px_0_var(--color-ink)]">
            <p className="tl-mono mb-1 text-[9.5px] font-bold text-ink-2">Ask instead</p>
            <p className="tl-line text-[14.5px] font-semibold leading-snug text-ink" style={printStyle(live, 0.8)}>
              {s.instead}
            </p>
          </div>
          <p className="text-[13px] leading-snug text-ink-2">
            <span className="tl-mark" style={hlStyle(live, 1.7)}>
              {s.why}
            </span>
          </p>
        </div>
      </div>
    </Figure>
  )
}
