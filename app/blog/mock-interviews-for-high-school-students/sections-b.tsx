import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { VolunteerPlanner } from './figures-planning'

// ------------------------------------------------------------------------------
// run sheet, volunteers, rubric, practice between events
// ------------------------------------------------------------------------------
export function RunSheetSection() {
  return (
    <Section id="run-sheet" title="A 20-minute run sheet for each student">
      <p>Published school formats range from 10 to 25 minutes a student. They differ mostly in how much time is left for feedback:</p>
      <DataTable
        columns={['Program', 'Per student', 'How it runs']}
        rows={[
          [<ExtLink key="o" href={SRC.okTemplate}>Oklahoma CareerTech template</ExtLink>, '8 min + 2 to rotate', 'Blocks scheduled by class period'],
          [<ExtLink key="c" href={SRC.careerClutch}>Career Clutch station model</ExtLink>, '8 to 10 min + 2 of feedback', 'Same rubric at every station; one strength, one next step'],
          [<ExtLink key="f" href={SRC.forsyth}>Forsyth County, Georgia</ExtLink>, '10 to 15 min', 'Chamber and Rotary volunteers with a script; all eight high schools'],
          [<ExtLink key="e" href={SRC.edutopia}>Edutopia teacher, seniors</ExtLink>, '25 min', 'Scored on a rubric, written feedback, resume review'],
        ]}
        note="Pages read December 25, 2026. Forsyth’s page is dated May 2024 and the Edutopia article November 2022."
      />
      <p>
        Short slots let you interview a whole grade in a morning. The cost is the retry: at 10 minutes, nobody answers a question twice.
        We suggest 20 minutes, because the retry is where students learn the most:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>Greet, 2 minutes.</strong> Handshake or wave, name, and the job posting on the table. The volunteer reads the student’s
          goal from the sheet.
        </li>
        <li>
          <strong>Interview, 12 minutes.</strong> Five or six questions: the core set plus one or two from the student’s goal. No coaching
          mid-answer.
        </li>
        <li>
          <strong>Feedback, 4 minutes.</strong> One strength, one fix, named in the student’s own words: “Your teamwork answer had a real
          example. Your why-hire-you answer didn’t.”
        </li>
        <li>
          <strong>Retry, 2 minutes.</strong> The student answers the weakest question again, right away. The volunteer marks whether it
          passed.
        </li>
      </ol>
    </Section>
  )
}

export function VolunteersSection() {
  return (
    <Section id="volunteers" title="How many volunteers do you need?">
      <p>
        The arithmetic is simple and still trips up every first-year coordinator: event minutes divided by slot length gives students per
        volunteer, and students divided by that gives interviewers. Slide the inputs to match your school.
      </p>
      <VolunteerPlanner />
      <p>
        Recruit from the chamber of commerce, service clubs, parents and alumni. Forsyth County tells volunteers they do not need
        interviewing experience because the district gives them a script, which is the right promise to make. Then give them a one-page
        briefing:
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>Ask the questions on the sheet, in order, and one follow-up: “Tell me about one time.”</li>
        <li>Do not rescue a student who freezes. Wait five seconds, then offer to come back to the question.</li>
        <li>Score each row before the next student sits down, not at the end of the day.</li>
        <li>End with one strength, one fix and the retry.</li>
        <li>
          Skip anything a real employer should not ask. The <ExtLink href={SRC.eeoc}>EEOC</ExtLink> says pre-employment questions should
          stick to what shows whether someone can do the job, and pre-offer questions about disability are prohibited. That rules out
          health, religion, where a student’s family is from and plans for children.
        </li>
      </ul>
    </Section>
  )
}

export function RubricSection() {
  return (
    <Section id="rubric" title="A mock interview rubric for high school students">
      <p>
        Volunteers are not trained assessors, so the rubric has to work on first read. Four rows, three anchors each, and every anchor
        describes something the volunteer heard, not a feeling:
      </p>
      <DataTable
        columns={['Row', '1: Not yet', '2: Almost', '3: Ready']}
        rows={[
          ['Example in each answer', 'Adjectives only (“hard worker”)', 'An example, but a habit (“I always help”)', 'One real situation, what they did, the result'],
          ['Linked to the job', 'No link to the posting', 'A link when asked', 'Points at the job unprompted'],
          ['Delivery', 'Hard to hear, no eye contact', 'Clear, but rushed or flat', 'Clear, steady pace, looks up'],
          ['Asked a question back', 'None', 'A generic one (“Is it fun?”)', 'One about the work itself'],
        ]}
        note="Rubric written for this post. Add a row for dress or punctuality only if you teach it beforehand."
      />
      <p>
        End the sheet with three boxes: the strength, the fix, and whether the retry passed. That last box is the one to track across the
        year. A student who moves from “almost” to “ready” on the retry has learned the skill; a higher first score may only mean an easier
        volunteer. Our{' '}
        <Link href="/blog/role-play-exercises-for-students" className={LINK}>
          role play exercises for students
        </Link>{' '}
        include warm-ups that build the delivery row before the event.
      </p>
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice" title="Practice between mock interview days">
      <Disclosure />
      <p>
        The rounds before and after the event are where the repetitions come from, and they do not need a volunteer. Pair students and
        swap roles with the same question sheet. Record answers on a phone and have students score their own playback with the rubric.
        Have each student retry their weakest question at home the week after.
      </p>
      <p>
        AI interviewers can carry some of that load, especially for students who freeze in front of a stranger and want private practice
        first. Tough Tongue AI is one option: a counselor can build an interviewer from the school’s own question sheet and rubric, and
        students practice by voice. It has{' '}
        <ExtLink href={SRC.ttai}>25 free minutes, and students get half off the $20 monthly plan for a year</ExtLink> (December 2026). Our
        sister site compares{' '}
        <ExtLink href={SRC.ttPlatforms}>AI mock interview platforms</ExtLink> side by side. Whatever you use, keep the human round: a
        volunteer from the community is still the best rehearsal for a real stranger across the table.
      </p>
      <p>
        For students with disabilities, these practice rounds can count toward transition work. Texas lists{' '}
        <ExtLink href={SRC.texasPreEts}>workplace readiness training</ExtLink> as a pre-employment transition service; ask your vocational
        rehabilitation counselor whether mock interviews qualify locally.
      </p>
    </Section>
  )
}
