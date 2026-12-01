'use client'

import { useState } from 'react'
import { CountUp, Figure, Segmented, useInView } from '@/components/blog/figures'
import { stampStyle, useReplay } from './fx'

// ------------------------------------------------------------------------------
// who clinicians rate as difficult: relative risk against a 1.0 baseline
// ------------------------------------------------------------------------------
const RISKS = [
  { label: 'Personality disorder', value: 2.2 },
  { label: 'Anxiety', value: 2.1 },
  { label: 'Depression', value: 1.9 },
  { label: 'Chronic pain', value: 1.9 },
]
const RISK_MAX = 2.5

export function DifficultyRiskFigure() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const base = (1 / RISK_MAX) * 100

  return (
    <Figure
      title="How much more often clinicians rate a visit as difficult, by patient condition"
      caption="Relative risk compared with patients without the condition; 1.0 means no difference. Pooled from studies in nonpsychiatric clinics, most using a clinician questionnaire. The review rates the strength of evidence for most of these links as low."
      source="Jackson et al., Annals of Internal Medicine, published online January 2026 (PubMed abstract)."
    >
      <div ref={ref} className="relative">
        <div className="space-y-3.5">
          {RISKS.map((r, i) => (
            <div key={r.label}>
              <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
                <span className="text-ink">{r.label}</span>
                <CountUp
                  value={r.value}
                  start={inView}
                  format={(n) => `${n.toFixed(1)}x`}
                  className="font-mono font-semibold text-ink"
                />
              </div>
              <div className="relative h-5 border-2 border-ink bg-paper">
                <div
                  className="h-full origin-left border-r-2 border-ink bg-peach transition-transform duration-1000 ease-out motion-reduce:transition-none"
                  style={{
                    width: `${(r.value / RISK_MAX) * 100}%`,
                    transform: inView ? 'scaleX(1)' : 'scaleX(0)',
                    transitionDelay: `${0.15 + i * 0.15}s`,
                  }}
                />
                <span
                  aria-hidden
                  className="absolute -bottom-1 -top-1 border-l-2 border-dashed border-ink"
                  style={{ left: `${base}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <p className="tl-mono mt-3 text-[10px] text-ink-2" style={{ paddingLeft: `calc(${base}% - 1rem)` }}>
          ↑ 1.0 = same as other patients
        </p>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// first move picker: weak vs stronger opening for each conversation
// ------------------------------------------------------------------------------
type Kind = 'news' | 'anger' | 'refusal' | 'request' | 'error' | 'goals'

type Move = {
  weak: string
  why: string
  strong: string
  mark: string
  then: string[]
  basis: string
}

const MOVES: Record<Kind, Move> = {
  news: {
    weak: '“The biopsy showed some abnormal cells, so oncology will discuss next steps at some point.”',
    why: 'Jargon and a vague timeline. The patient leaves unsure whether it is cancer.',
    strong: '“I’m afraid I have some serious news. The biopsy shows cancer.”',
    mark: 'serious news',
    then: ['Stop talking and let the silence work.', 'Respond to the emotion before any numbers.', 'Ask what they want to know next, then plan.'],
    basis: 'SPIKES; University of Michigan anesthesia guide',
  },
  anger: {
    weak: '“We’re very busy today. Everyone has to wait.”',
    why: 'Defends the clinic and argues with the feeling.',
    strong: '“You’ve waited two hours and nobody told you why. That’s frustrating.”',
    mark: 'That’s frustrating.',
    then: ['Ask what matters most to them today.', 'Offer a choice for next time.', 'Agree the plan for this visit.'],
    basis: 'American Family Physician, Table 5',
  },
  refusal: {
    weak: '“This is the standard of care. You really need to take it.”',
    why: 'Repeats the recommendation louder. The real objection stays hidden.',
    strong: '“Help me understand what worries you about starting it.”',
    mark: 'what worries you',
    then: ['Find the disagreement: risk, cost, trust or a past experience.', 'Lay out the options, including waiting.', 'If it is still no, check they know the risks, then accept it.'],
    basis: 'PracticeLink, Oct 2026; Pharmaceutical Journal five A’s',
  },
  request: {
    weak: '“Antibiotics don’t work on viruses, you know.”',
    why: 'Lectures, and leaves the patient with nothing.',
    strong: '“What I’m hearing is the cough is keeping you up at night.”',
    mark: 'keeping you up',
    then: ['Give the good news: no antibiotic needed.', 'Offer specific relief for the symptoms.', 'Say when they should feel better and when to come back.'],
    basis: 'AHRQ antibiotic communication guide',
  },
  error: {
    weak: '“There was an issue with the medication, but it was a system problem.”',
    why: 'Vague, and blames “the system”.',
    strong: '“You were given twice the dose that was ordered. I’m sorry.”',
    mark: 'I’m sorry.',
    then: ['Say what is known. Do not guess.', 'Explain what happens now for their health.', 'Name a contact and book the follow-up talk.'],
    basis: 'AHRQ CANDOR disclosure checklist',
  },
  goals: {
    weak: '“Do you want us to do everything?”',
    why: 'A yes or no question about machines, not about the person.',
    strong: '“Given this news, what is most important to you now?”',
    mark: 'most important to you',
    then: ['Expect emotion and respond to it.', 'Say back what you heard matters.', 'Recommend care that fits those things.'],
    basis: 'VitalTalk REMAP; Ariadne Labs guide',
  },
}

const OPTIONS: { value: Kind; label: string }[] = [
  { value: 'news', label: 'Serious news' },
  { value: 'anger', label: 'Anger' },
  { value: 'refusal', label: 'Refusal' },
  { value: 'request', label: 'Request' },
  { value: 'error', label: 'Error' },
  { value: 'goals', label: 'Goals of care' },
]

function Marked({ text, mark, live }: { text: string; mark: string; live: boolean }) {
  const at = text.indexOf(mark)
  if (at < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, at)}
      <span
        className="bg-no-repeat transition-[background-size] delay-500 duration-700 ease-out motion-reduce:transition-none"
        style={{
          backgroundImage: 'linear-gradient(transparent 52%, var(--color-butter) 52% 94%, transparent 94%)',
          backgroundSize: live ? '100% 100%' : '0% 100%',
        }}
      >
        {mark}
      </span>
      {text.slice(at + mark.length)}
    </>
  )
}

export function FirstMovePicker() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [kind, setKind] = useState<Kind>('news')
  const live = useReplay(inView, kind)
  const m = MOVES[kind]

  return (
    <Figure
      title="Pick a conversation: the opening that shuts it down, and the one that opens it"
      caption="Example lines written for this post to show each move. The moves themselves come from the guides named under each card."
      source={`Basis for this card: ${m.basis}.`}
    >
      <div ref={ref}>
        <Segmented<Kind> label="Conversation type" value={kind} onChange={setKind} options={OPTIONS} />
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <div className="border-2 border-dashed border-ink bg-paper p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <p className="tl-mono text-[10.5px] font-semibold text-ink-2">Weak opening</p>
              <span className="tl-stamp px-1.5 py-1 text-[9.5px] text-stamp-red" style={stampStyle(live, 0.2, '5deg')}>
                Shuts it down
              </span>
            </div>
            <p className="text-[15px] leading-snug text-ink-2 line-through decoration-stamp-red/50">{m.weak}</p>
            <p className="mt-3 text-[13px] leading-snug text-ink-2">{m.why}</p>
          </div>
          <div className="border-2 border-ink bg-sheet p-4 shadow-[5px_5px_0_var(--color-ink)]">
            <div className="mb-3 flex items-center justify-between gap-2">
              <p className="tl-mono text-[10.5px] font-semibold text-ink-2">Stronger opening</p>
              <span className="tl-stamp px-1.5 py-1 text-[9.5px] text-stamp-green" style={stampStyle(live, 0.5, '-5deg')}>
                Opens it
              </span>
            </div>
            <p className="text-[15px] font-medium leading-snug text-ink">
              <Marked text={m.strong} mark={m.mark} live={live} />
            </p>
            <ol className="mt-3 space-y-1.5">
              {m.then.map((t, i) => (
                <li
                  key={t}
                  className={`flex gap-2 text-[13px] leading-snug text-ink ${live ? 'blog-fade-up' : 'opacity-0'}`}
                  style={{ animationDelay: `${0.9 + i * 0.25}s` }}
                >
                  <span className="tl-mono shrink-0 border-2 border-ink bg-mint px-1 text-[10px] font-bold leading-4">{i + 1}</span>
                  {t}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </Figure>
  )
}
