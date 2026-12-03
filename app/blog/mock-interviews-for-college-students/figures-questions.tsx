'use client'

import { useState } from 'react'
import { Figure, Segmented, useInView } from '@/components/blog/figures'
import { useReplay } from './fx'

// ------------------------------------------------------------------------------
// four question sets, one per stage, each card says what it tests
// ------------------------------------------------------------------------------
type Stage = 'internship' | 'job' | 'grad' | 'technical'
type Card = { q: string; tests: string; listen: string }

// Example question sets written for this post.
const DECKS: Record<Stage, { who: string; cards: Card[] }> = {
  internship: {
    who: 'First or second year, first internship',
    cards: [
      { q: 'Tell me about yourself.', tests: 'A short story that links a class or project to this role', listen: 'Under two minutes, ends on why this role' },
      { q: 'Tell me about a time your team disagreed.', tests: 'Teamwork, told with STAR', listen: 'What they did, not what “we” did' },
      { q: 'Why this internship?', tests: 'Research on the company', listen: 'One detail you can’t get from the home page' },
      { q: 'What skill are you still building?', tests: 'Self-awareness', listen: 'A real gap and what they are doing about it' },
    ],
  },
  job: {
    who: 'Final year, full-time role',
    cards: [
      { q: 'Walk me through a project on your resume.', tests: 'Depth and their own part in it', listen: 'Numbers, decisions, what they would change' },
      { q: 'Tell me about a time you missed a deadline.', tests: 'Accountability', listen: 'Owns it in the first sentence' },
      { q: 'Why this company over others you applied to?', tests: 'Research and fit', listen: 'A reason tied to the work, not the brand' },
      { q: 'What do you want to learn in your first year?', tests: 'Fit with the role', listen: 'Specific to this job’s day-to-day' },
    ],
  },
  grad: {
    who: 'Graduate school or scholarship panel',
    cards: [
      { q: 'Why this program, and why now?', tests: 'Purpose and timing', listen: 'A link from past work to the program’s strengths' },
      { q: 'Describe an academic problem you solved.', tests: 'Thinking, told as a story', listen: 'The obstacle and the method, not just the grade' },
      { q: 'What will you add to the cohort?', tests: 'Contribution', listen: 'Something others will actually use' },
      { q: 'What will you do if your plan changes?', tests: 'Judgment', listen: 'A real second plan, said calmly' },
    ],
  },
  technical: {
    who: 'Technical or case round',
    cards: [
      { q: 'Explain a concept from your major to a non-expert.', tests: 'Clear explanation', listen: 'An example before the jargon' },
      { q: 'A client’s sales fell this quarter. How would you find out why?', tests: 'Structured problem solving', listen: 'A structure first, then questions' },
      { q: 'Walk me through how you would approach this task from the job post.', tests: 'Role readiness', listen: 'First steps, tools, how they check the work' },
      { q: 'What would you do differently on your last project?', tests: 'Reflection', listen: 'A concrete change with a reason' },
    ],
  },
}

export function QuestionDeck() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [stage, setStage] = useState<Stage>('internship')
  const live = useReplay(inView, stage)
  const deck = DECKS[stage]

  return (
    <Figure
      title="Mock interview questions for college students, by stage"
      caption="Example question sets written for this post. Each card says what the question tests and what a good answer has in it, so a volunteer interviewer knows what to listen for. Behavioral answers are scored for STAR: situation, task, action, result."
    >
      <div ref={ref}>
        <div className="mb-4">
          <Segmented<Stage>
            label="Student stage"
            value={stage}
            onChange={setStage}
            options={[
              { value: 'internship', label: 'First internship' },
              { value: 'job', label: 'Final-year job' },
              { value: 'grad', label: 'Grad school' },
              { value: 'technical', label: 'Technical or case' },
            ]}
          />
        </div>
        <p className="tl-mono mb-3 text-[10.5px] text-ink-2">{deck.who}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {deck.cards.map((c, i) => (
            <div
              key={`${stage}-${c.q}`}
              className={`flex flex-col border-2 border-ink bg-paper transition-all duration-500 motion-reduce:transition-none ${
                live ? 'translate-y-0 rotate-0 opacity-100' : 'translate-y-3 -rotate-1 opacity-0'
              }`}
              style={{ transitionDelay: live ? `${i * 140}ms` : '0ms' }}
            >
              <p className="border-b-2 border-ink bg-sky px-3 py-2 text-[14.5px] font-semibold leading-snug text-ink">
                <span className="tl-mono mr-1.5 text-[10px]">Q{i + 1}</span>
                {c.q}
              </p>
              <div className="flex-1 px-3 py-2.5">
                <p className="text-[13px] text-ink">
                  <span className="tl-mono mr-1 text-[9.5px] text-ink-2">Tests</span>
                  {c.tests}
                </p>
                <p className="mt-1.5 border-t-2 border-dashed border-ink/40 pt-1.5 text-[13px] text-ink">
                  <span className="tl-mono mr-1 text-[9.5px] text-ink-2">Listen for</span>
                  {c.listen}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Figure>
  )
}
