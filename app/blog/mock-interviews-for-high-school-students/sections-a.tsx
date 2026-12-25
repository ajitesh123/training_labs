import Link from 'next/link'
import { AnimatedBars, Figure } from '@/components/blog/figures'
import { Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { HoursCheck } from './figures-planning'
import { AnswerBeforeAfter, QuestionDeck } from './figures-questions'

// ------------------------------------------------------------------------------
// why repetition, questions, answers without a job, the hours question
// ------------------------------------------------------------------------------
export function WhyPracticeSection() {
  return (
    <Section id="why-practice" title="Why one mock interview day is not enough">
      <p>
        For many students, the mock interview is the first interview of their lives, and the real one is close behind. The{' '}
        <ExtLink href={SRC.bls}>Bureau of Labor Statistics (August 2025)</ExtLink> found 53.1% of 16 to 24 year olds were employed in July
        2025, down from 54.5% a year earlier, with youth unemployment at 10.8%. A tighter summer market rewards the student who can answer
        the questions, not only the one who applied first.
      </p>
      <p>
        The best evidence on practice volume comes from job interview simulators used with transition-age youth with disabilities, in the
        same school programs that run mock interview days. In a{' '}
        <ExtLink href={SRC.vitRct}>randomized trial of 71 autistic students (2021)</ExtLink>, those who added virtual interview practice to
        their usual transition services improved their mock interview scores and had much higher odds of a job six months later. A{' '}
        <ExtLink href={SRC.dose}>follow-up analysis of 558 students in 47 schools</ExtLink> asked how much practice it takes.
      </p>
      <Figure
        title="How many practice interviews moved the needle, 558 students in 47 schools"
        caption="Most efficient dose: the point where extra interviews stopped buying much more chance of a job. Most effective dose: the count that maximized the chance of employment, which varied by student group. These are virtual interviews with transition-age youth with disabilities, not general high school data."
        source="Smith and others, Virtual Job Interview Training: A Dose Response to Improve Employment for Transition-Age Youth With Disabilities (PMC, read December 25, 2026)."
      >
        <AnimatedBars
          format="int"
          items={[
            { label: 'A typical school mock interview day', value: 1, note: 'Our count' },
            { label: 'Most efficient dose', value: 9, highlight: true },
            { label: 'Most effective dose', value: 38 },
          ]}
        />
      </Figure>
      <p>
        The lesson for an ordinary high school is not the exact number. It is that one interview with a volunteer is a check, not training.
        The day works best as the middle of a sequence: two or three rounds of practice in class before, the volunteer round as the
        rehearsal that counts, and a retry of the weakest answer before the student leaves the room.
      </p>
    </Section>
  )
}

export function QuestionsSection() {
  return (
    <Section id="questions" title="Mock interview questions for high school students, by goal">
      <p>Start every interview with the same core set, so volunteers can compare students fairly. Pick five or six:</p>
      <ol className="list-decimal space-y-1.5 pl-6">
        <li>Tell me about yourself.</li>
        <li>Why do you want this job or program?</li>
        <li>Tell me about a time you worked on a team.</li>
        <li>Tell me about a mistake you made. What did you do next?</li>
        <li>What days and hours can you work?</li>
        <li>Why should we hire you?</li>
        <li>What questions do you have for us?</li>
      </ol>
      <p>
        Then add one or two questions that match what the student is actually preparing for. A sophomore applying to a grocery store, a
        senior with a scholarship interview and a junior applying to a welding program need different practice.
      </p>
      <QuestionDeck />
      <p>
        If you need a longer bank, <ExtLink href={SRC.ori}>Ori Learning’s list of 42 questions (August 2026)</ExtLink> is a good source,
        including questions students can ask back and notes on disability disclosure. Its advice to use six to eight questions per
        interview, tied to a real entry-level posting, matches ours. Print the posting on the volunteer’s sheet: it gives every answer
        something to link to. The same core set works for middle school career days with the hours question removed.
      </p>
    </Section>
  )
}

export function NoWorkHistorySection() {
  return (
    <Section id="no-work-history" title="How to answer interview questions with no work experience">
      <p>
        This is where most teen answers break. Asked about teamwork, a student who has never had a job reaches for an adjective: “I’m a
        team player.” The volunteer cannot check an adjective. The fix is to treat school, sports, clubs, home and volunteering as work
        history, because for the interviewer they are. Babysitting two kids three afternoons a week is evidence of reliability. So is
        running the stats sheet for a team all season.
      </p>
      <p>Teach one shape for every behavioral answer, in four short parts:</p>
      <AnswerBeforeAfter />
      <p>
        Notice what the strong versions do. Each names one real situation, not a habit. Each says what the student did, in the first
        person. Each ends with a sentence that points at the job, which is the part even prepared students skip. The mistake answer is
        the hardest for teens, because they think admitting one loses the job. A small, true mistake with a clear fix is what interviewers
        want to hear.
      </p>
      <p>
        In class, have students write three stories before the event: one about a team, one about a mistake and one about responsibility.
        Most questions can be answered with one of the three. The college version of this guide,{' '}
        <Link href="/blog/mock-interviews-for-college-students" className={LINK}>
          mock interviews for college students
        </Link>
        , uses the same idea with resume projects instead.
      </p>
    </Section>
  )
}

export function AvailabilitySection() {
  return (
    <Section id="availability" title="The hours question most students get wrong">
      <p>
        “What days and hours can you work?” sounds like small talk. For a 14 or 15 year old it has a legal answer, and a vague one (“I’m
        pretty flexible”) can promise hours the employer is not allowed to schedule. Under{' '}
        <ExtLink href={SRC.dol1415}>the Department of Labor’s federal rules</ExtLink>, 14 and 15 year olds can work only outside school
        hours, no more than 3 hours on a school day or 18 hours in a school week, and only between 7 a.m. and 7 p.m. outside summer.
      </p>
      <HoursCheck />
      <p>
        For 16 and 17 year olds, <ExtLink href={SRC.youthGov}>federal law sets no hour limit</ExtLink> for nonhazardous jobs, but many states
        do, so check yours before the event and give volunteers the local rule. Either way, the strong answer is specific: days, times and
        what the student will not move, such as practice. Have every student write theirs on an index card before they sit down.
      </p>
    </Section>
  )
}
