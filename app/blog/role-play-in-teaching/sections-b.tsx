import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { EvidenceScale, RubricScorer } from './figures-evidence'

// ------------------------------------------------------------------------------
// grading, evidence, problems, teachers
// ------------------------------------------------------------------------------
export function GradingSection() {
  return (
    <Section id="grading" title="How do you assess a role play?">
      <p>
        Decide before the lesson whether the role play is graded, practice or a check for understanding, and tell
        students which. The{' '}
        <ExtLink href={SRC.cross}>K. Patricia Cross Academy guide at the University of Alabama</ExtLink> suggests scoring
        it live with a checklist or rubric, or recording it, and notes that a role play can also work as a pre and post
        assessment of the same unit. Its sample rubric, adapted from the National Science Teachers Association, uses
        three criteria scored 1 to 4.
      </p>
      <RubricScorer />
      <p>
        Two things make a rubric like this fair. First, score listening as well as talking. The loudest student is not
        the best role player, and the rubric above rewards the student who responds to a specific point and asks a
        question. Second, grade what students learned, not only how they performed. A two-line exit ticket (“what did
        your character want, and which fact from the unit did you use?”) gives you evidence from every student,
        including the ones who observed.
      </p>
      <p>
        If you already use rubrics for speaking or presentations, the same rules apply: three to five criteria, each
        level described as something you can see or hear. Our guide to{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          role play rubrics
        </Link>{' '}
        was written for sales teams, but its section on anchoring levels to observable behavior transfers directly to
        a classroom.
      </p>
    </Section>
  )
}

export function EvidenceSection() {
  return (
    <Section id="evidence" title="Does role play work? What the research says">
      <p>
        The best recent summary is a{' '}
        <ExtLink href={SRC.meta}>2025 meta-analysis in the International Journal of Instruction</ExtLink>. It pooled
        22 effect sizes from 12 studies with 907 participants and found that teaching with role play had a positive
        effect compared with control groups, an effect size of 0.818, with the largest effect on skills.
      </p>
      <EvidenceScale />
      <p>
        Read that with one caveat in mind. Of the 907 participants, 821 were university students and only 86 were in
        secondary school, so the evidence for younger classes rests on far fewer students. The{' '}
        <ExtLink href={SRC.glasgow}>Glasgow guide</ExtLink> makes a related point: outside medical education, it found
        no systematic reviews of role play in higher education. In one study it cites, a minority of students said they
        learned little, possibly because they were underprepared; in another, students named anxiety as a challenge.
      </p>
      <p>
        The pattern across the sources is consistent. Role play works when it is designed for a learning goal, students
        have the content first, and there is time to debrief. It does not work as a reward activity on a Friday
        afternoon. The{' '}
        <ExtLink href={SRC.cambridge}>Cambridge review</ExtLink> names structure, agency, the teacher’s role and student
        engagement as the factors that change results.
      </p>
    </Section>
  )
}

export function ProblemsSection() {
  return (
    <Section id="problems" title="Advantages and disadvantages of role play in teaching">
      <p>
        The advantages are well documented. Teaching guides from{' '}
        <ExtLink href={SRC.niu}>Northern Illinois University</ExtLink> and{' '}
        <ExtLink href={SRC.serc}>Carleton College’s SERC</ExtLink> list the same core benefits: students apply content
        in a real context, see a problem from another person’s side, practice skills like negotiation and persuasion,
        and give the teacher immediate evidence of what they understood. The disadvantages are just as predictable, and
        each has a fix.
      </p>
      <DataTable
        columns={['Problem', 'What it looks like', 'Fix']}
        rows={[
          ['The first attempt flops', 'Giggling, frozen players, a scene that ends in 30 seconds', 'Joyce and Weil note role play is rarely effective the first time. Run a 2-minute silent or low-stakes warm-up scene first'],
          ['Anxious or shy students', 'The same four students volunteer every time', 'Start shy students as observers with a specific job, then in pairs, never alone in front of the class'],
          ['Stereotyped portrayals', 'A “parent” or “immigrant” played as a caricature', 'Write role cards with goals and facts, not personalities, and never let classmates choose who plays whom'],
          ['It eats the lesson', 'A 20-minute scene and no time to discuss it', 'Stop the enactment as soon as the problem is clear; protect the debrief'],
          ['Content gets lost', 'A fun scene that never uses the unit’s facts', 'Require each player to use two facts from the reading, and ask about them in the exit ticket'],
        ]}
      />
      <p>
        A weak setup assigns roles by pointing at students and says “go”. A stronger one gives every student a role card
        or an observer task, a time limit and the debrief question before the scene starts. The second version takes
        three more minutes to prepare and saves the lesson.
      </p>
    </Section>
  )
}

export function TeachersSection() {
  return (
    <Section id="teachers" title="Role play for teachers themselves">
      <Disclosure />
      <p>
        The same method is how teachers practice the hardest parts of their own job. A parent who disputes a grade, a
        student who refuses an instruction, a colleague who undermines a plan: these are conversations you can rehearse
        with the nine phases, playing the other person, swapping roles and debriefing what worked. We have written
        scenario sets for{' '}
        <Link href="/blog/parent-teacher-conference-role-play-scenarios" className={LINK}>
          parent-teacher conferences
        </Link>
        , for{' '}
        <Link href="/blog/classroom-management-role-play-scenarios" className={LINK}>
          classroom management
        </Link>{' '}
        and for{' '}
        <Link href="/blog/de-escalation-training-for-teachers" className={LINK}>
          de-escalation
        </Link>
        , each with scripts and scoring.
      </p>
      <p>
        The hard part in a school is finding a partner who will play the angry parent at 4 p.m. on a Tuesday. That is
        where an AI partner helps. <ExtLink href={SRC.ttaiK12}>Tough Tongue AI</ExtLink> lets a teacher rehearse with an
        AI parent or student built from a scenario the school writes, and score the conversation on the school’s own
        rubric. It starts with 25 free minutes, and individual plans start at $20 a month for 150 minutes, per its{' '}
        <ExtLink href={SRC.ttai}>pricing page</ExtLink> in December 2026. A colleague in a staff meeting works too; what
        matters is the replay and the debrief.
      </p>
    </Section>
  )
}
