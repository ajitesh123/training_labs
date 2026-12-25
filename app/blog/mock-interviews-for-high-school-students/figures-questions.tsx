'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { printStyle, stampStyle, useReplay, useStepper } from './fx'

// ------------------------------------------------------------------------------
// question deck: two to four questions that fit the student's goal
// ------------------------------------------------------------------------------
type Goal = 'job' | 'college' | 'cte'
type Card = { q: string; tests: string; source: string }

const DECK: Record<Goal, Card[]> = {
  job: [
    { q: 'A customer asks where something is and you don’t know. What do you do?', tests: 'Honesty, asking for help', source: 'Any time they didn’t know and asked' },
    { q: 'How would you get here for a 4 p.m. shift?', tests: 'A real transport plan', source: 'Bus route, a parent’s schedule, a bike' },
    { q: 'Tell me about a time you followed directions with several steps.', tests: 'Following a process', source: 'A recipe, a lab, a team drill' },
    { q: 'What would you do if a coworker kept leaving work for you?', tests: 'Staying calm, speaking up', source: 'A group project where someone coasted' },
  ],
  college: [
    { q: 'Why this school or program, specifically?', tests: 'Research beyond the brochure', source: 'A class, a professor, a visit' },
    { q: 'Tell me about something you learned outside class.', tests: 'Curiosity', source: 'A hobby, a book, a job, a family task' },
    { q: 'Describe a setback and what you did next.', tests: 'Resilience, honesty', source: 'A grade, a tryout, a lost election' },
    { q: 'How would you contribute to our campus?', tests: 'A specific plan', source: 'A club they would join or start' },
  ],
  cte: [
    { q: 'Why this trade or program?', tests: 'Real exposure, not a guess', source: 'A job shadow, a relative, a class build' },
    { q: 'Tell me about something you built or fixed.', tests: 'Hands-on evidence', source: 'A bike, a deck, a robot, a phone screen' },
    { q: 'A safety step feels slow. What do you do?', tests: 'Judgment', source: 'Shop class rules, a coach’s rule' },
    { q: 'Early starts and long days: how will you manage?', tests: 'Reliability', source: 'Practice, a paper route, morning care duties' },
  ],
}

export function QuestionDeck() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [goal, setGoal] = useState<Goal>('job')
  const live = useReplay(inView, goal)

  return (
    <Figure
      title="Goal questions: pick one or two that fit the student’s next real interview"
      caption="Questions written for this post. Use them after the core set; each card says what the question tests and where a student with no job can find an example."
    >
      <div ref={ref}>
        <div className="mb-4">
          <Segmented<Goal>
            label="Student goal"
            value={goal}
            onChange={setGoal}
            options={[
              { value: 'job', label: 'First job' },
              { value: 'college', label: 'College or scholarship' },
              { value: 'cte', label: 'Trade or CTE program' },
            ]}
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {DECK[goal].map((c, i) => (
            <div
              key={c.q}
              className={`border-2 border-ink bg-paper p-3 transition-all duration-500 ease-out ${
                live ? 'translate-y-0 rotate-0 opacity-100' : 'translate-y-4 -rotate-2 opacity-0'
              }`}
              style={{ transitionDelay: `${i * 110}ms` }}
            >
              <p className="tl-mono text-[10px] font-bold text-ink-2">Card {i + 1}</p>
              <p className="mt-1 text-[14px] font-semibold leading-snug text-ink">{c.q}</p>
              <div className="mt-2 grid gap-1 border-t-2 border-dashed border-ink/30 pt-2 text-[12px] leading-snug">
                <p>
                  <span className="tl-mono mr-1 bg-butter px-1 text-[9.5px] font-bold text-ink">Tests</span>
                  <span className="text-ink-2">{c.tests}</span>
                </p>
                <p>
                  <span className="tl-mono mr-1 bg-mint px-1 text-[9.5px] font-bold text-ink">Example from</span>
                  <span className="text-ink-2">{c.source}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Figure>
  )
}

// ------------------------------------------------------------------------------
// before and after: a claim versus an example, built in four parts
// ------------------------------------------------------------------------------
type Q = 'team' | 'mistake' | 'hire'
type View = 'weak' | 'strong'
type Part = { tag: string; fill: string; text: string }

const PART_TAGS = [
  { tag: 'Situation', fill: 'bg-sky' },
  { tag: 'What I did', fill: 'bg-butter' },
  { tag: 'Result', fill: 'bg-mint' },
  { tag: 'Link to the job', fill: 'bg-peach' },
]

const ANSWERS: Record<Q, { q: string; weak: string; strong: string[] }> = {
  team: {
    q: 'Tell me about a time you worked on a team.',
    weak: '“I’m a team player. I always do my part in group projects.”',
    strong: [
      'Our history group had a presentation due Monday, and one of the four dropped out on Thursday.',
      'I split her slides between the three of us and set up a call on Sunday night to run through it.',
      'We finished on time and got an A minus.',
      'If someone calls out at work, I’d do the same: ask what’s left and pick up a piece.',
    ],
  },
  mistake: {
    q: 'Tell me about a mistake you made.',
    weak: '“I don’t really make mistakes. I’m kind of a perfectionist.”',
    strong: [
      'Last spring I forgot I’d promised to keep stats at a soccer game.',
      'I texted the coach as soon as I realized, found a teammate to cover, and started putting everything in my phone calendar.',
      'I haven’t missed a commitment since.',
      'My shifts would go in that calendar the day I get the schedule.',
    ],
  },
  hire: {
    q: 'Why should we hire you?',
    weak: '“I’m a hard worker and I really need the money.”',
    strong: [
      'I babysit two kids three afternoons a week.',
      'I pick them up from school, do homework with them and have dinner started by six.',
      'Their parents have booked me every week for two years.',
      'So I show up on time and handle more than one thing at once, which a busy register needs.',
    ],
  },
}

export function AnswerBeforeAfter() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [q, setQ] = useState<Q>('team')
  const [view, setView] = useState<View>('strong')
  const key = `${q}-${view}`
  const step = useStepper(inView, 5, 520, key)
  const a = ANSWERS[q]
  const parts: Part[] = a.strong.map((text, i) => ({ ...PART_TAGS[i], text }))

  return (
    <Figure
      title="The same question, answered with a claim and with an example"
      caption="Example answers written for this post. None uses paid work: the examples come from school, sports and babysitting. The four parts are a plain version of the STAR method."
    >
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Q>
            label="Question"
            value={q}
            onChange={setQ}
            options={[
              { value: 'team', label: 'Teamwork' },
              { value: 'mistake', label: 'A mistake' },
              { value: 'hire', label: 'Why hire you' },
            ]}
          />
          <Segmented<View>
            label="Answer version"
            value={view}
            onChange={setView}
            options={[
              { value: 'weak', label: 'Claim' },
              { value: 'strong', label: 'Example' },
            ]}
          />
        </div>
        <div className={`border-2 border-ink bg-paper p-4 ${view === 'strong' ? 'shadow-[5px_5px_0_var(--color-ink)]' : ''}`}>
          <p className="text-[14px] font-semibold text-ink">Q: {a.q}</p>
          {view === 'weak' ? (
            <div className="mt-3">
              <p className="text-[15px] leading-relaxed text-ink-2" style={printStyle(step >= 1, 0)}>
                {a.weak}
              </p>
              <span className="tl-stamp mt-3 text-stamp-red" style={stampStyle(step >= 2, 0, '3deg')}>
                Claim, no example
              </span>
              <p className="mt-3 text-[12.5px] text-ink-2" style={printStyle(step >= 3, 0)}>
                What the volunteer hears: nothing they can check. Ask the student, “Tell me about one time.”
              </p>
            </div>
          ) : (
            <ol className="mt-3 space-y-2">
              {parts.map((p, i) => (
                <li key={p.tag} className="grid gap-1 sm:grid-cols-[118px_1fr] sm:gap-3">
                  <span className={`tl-mono self-start border-2 border-ink px-1.5 py-0.5 text-[9.5px] font-bold text-ink ${p.fill}`}>
                    {p.tag}
                  </span>
                  <span className="text-[14px] leading-snug text-ink" style={printStyle(step >= i + 1, 0)}>
                    {p.text}
                  </span>
                </li>
              ))}
              <li>
                <span className="tl-stamp mt-1 text-stamp-green" style={stampStyle(step >= 5, 0, '-4deg')}>
                  Real example
                </span>
              </li>
            </ol>
          )}
        </div>
      </div>
    </Figure>
  )
}
