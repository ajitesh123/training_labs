import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { RewindChecklist } from './figures-rewind'
import { TrioRotation } from './figures-rotation'
import { TurnsCalculator } from './figures-turns'

// ------------------------------------------------------------------------------
// running the exercise, the debrief, grading, practice at home
// ------------------------------------------------------------------------------
export function RunItSection() {
  return (
    <Section id="run-it" title="How to run role play exercises so every student talks">
      <p>
        The usual way is the fishbowl: two volunteers act at the front while everyone watches. It feels efficient. Count the turns, though,
        and almost nobody practices, and the shyest students, who need it most, never stand up.
      </p>
      <TurnsCalculator />
      <p>
        With 30 students and a 50-minute period, a fishbowl gives five students one turn each. Pairs give everyone two or three. Trios give
        about 1.7 speaking turns each, plus rounds as the observer, listening for the pass mark. That is our default: seat students in threes
        and rotate every round so each plays card A, card B and the observer once.
      </p>
      <TrioRotation />
      <p>
        Give each round a hard stop; the{' '}
        <ExtLink href={SRC.aach}>Academy of Communication in Healthcare’s guide to running role plays</ExtLink> recommends three to five
        minutes. Say out loud that mistakes are the point, and let anyone call a time-out. If a group starts laughing, the guide suggests
        asking why we are laughing, which is usually because the moment is awkward in real life too.
      </p>
      <DataTable
        columns={['Format', 'Turns per student (30 students, 50 min)', 'Use it for', 'Watch out for']}
        rows={[
          ['Fishbowl', '0.2 (5 of 30 speak)', 'Modeling a new exercise once', 'Most of the class watches; volunteers play for laughs'],
          ['Pairs', '2.5', 'Fast repetition of one skill', 'Nobody is listening for the pass mark'],
          ['Trios with an observer', '1.7, plus 1.7 rounds observing', 'Skill practice with feedback', 'Needs a pass mark the observer can tick by ear'],
          ['Back to back', 'Same as pairs', 'Phone calls (exercises 6 and 12)', 'Noise; spread pairs around the room'],
          ['AI partner at home', 'As many as the student chooses', 'Repetition, and students too anxious to start in class', 'Needs a device, and a pass mark the student can see'],
        ]}
        note="Turn counts come from the calculator above with its default inputs: four minutes of play, three of debrief, ten for briefing and wrap-up."
      />
    </Section>
  )
}

export function DebriefSection() {
  return (
    <Section id="debrief" title="Debrief, then rewind the moment that went wrong">
      <p>
        A role play without a debrief is just a skit. The AACH guide sets an order that protects the student in the hot seat: ask them first
        what they would change, then the partner, then the observers with one or two points each, and the teacher last. Starting with the
        speaker stops a pile-on.
      </p>
      <p>
        Then do the part most classes skip. The guide calls rewind and replay possibly the most important thing to remember. Go back to the
        line where it went wrong, ask what the student was trying to say, and let them say it again.
      </p>
      <RewindChecklist />
      <p>
        A weak debrief says “good job, maybe more eye contact.” A stronger one names one ticked item and one missed item, and replays the
        missed one within the same minute, so the student leaves having said the better line, not just having heard about it.
      </p>
      <p>
        For exercises with a number at stake, such as a price or a job offer, post every pair’s result on the board before the debrief; our{' '}
        <Link href="/blog/negotiation-exercises-for-students" className={LINK}>
          negotiation exercises for students
        </Link>{' '}
        show how.
      </p>
    </Section>
  )
}

export function GradeSection() {
  return (
    <Section id="grade" title="How to grade a role play exercise">
      <p>
        Grade what the pass mark says, and grade the second attempt. Grading the first try teaches students to avoid volunteering; grading
        the attempt after a rewind teaches them that the replay is where the points are.
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Participation:</strong> did the student play all three seats? Pass or not yet. This protects nervous students who try.
        </li>
        <li>
          <strong>Skill:</strong> how many pass-mark items did the observer tick on the second attempt? Three of four is a pass.
        </li>
        <li>
          <strong>Reflection:</strong> one sentence on an exit ticket: “Next time I will…” It shows whether the debrief landed.
        </li>
      </ul>
      <p>
        For a longer rubric with levels and weights, see the grading section of our{' '}
        <Link href="/blog/role-play-in-teaching" className={LINK}>
          role play in teaching guide
        </Link>
        . For these short exercises, the pass mark is enough.
      </p>
    </Section>
  )
}

export function AtHomeSection() {
  return (
    <Section id="at-home" title="Practice at home with a recording or an AI partner">
      <Disclosure />
      <p>
        Class time gives each student two or three turns, and phone calls and interviews need more. Two options cost nothing: a student can
        record themselves playing card A and check it against the pass mark, or practice with a family member reading card B.
      </p>
      <p>
        An AI partner is the third option. <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink>, from the team that publishes this blog, lets a
        student talk by voice with an AI playing the other side, such as the café manager in exercise 6 or the recruiter in exercise 12, and
        read an analysis of the call afterward. As of December 2026 its pricing page lists 25 free minutes, students get 50% off the Starter
        plan for their first year, which makes it $10 a month for 150 minutes, and schools can ask about credit packages. Use it for homework
        repetition, not to replace the trio: the observer’s ear is still the part students learn the most from.
      </p>
    </Section>
  )
}
