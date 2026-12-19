import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { LessonMinutes, RolePlayKinds } from './figures-kinds'

// ------------------------------------------------------------------------------
// kinds, method, examples, timing
// ------------------------------------------------------------------------------
export function KindsSection() {
  return (
    <Section id="three-kinds" title="What kinds of role play can you use in class?">
      <p>
        “Role play” covers very different activities, and mixing them up is the most common reason a lesson misfires. A
        useful sorting comes from Rao and Stupans (2012), summarized in the{' '}
        <ExtLink href={SRC.glasgow}>University of Glasgow’s active learning guide</ExtLink>. They found three kinds, and
        each reaches a different level of Miller’s pyramid of competence.
      </p>
      <RolePlayKinds />
      <p>
        A <strong>role switch</strong> helps students understand something from the inside: a molecule, a historical
        figure, a planet in orbit. Glasgow cites a biology class that acted out DNA translation; test scores rose, dropped
        over the following weeks, and stayed above where they started. <strong>Acting</strong> builds a skill
        inside a scenario, which is why it is so common in language teaching. <strong>Almost real life</strong> rehearses the
        work itself, the way medical students practice with simulated patients.
      </p>
      <p>
        Pick the kind before you write the scenario. A weak plan says “let’s act out the French Revolution” and gets
        costumes and giggles. A stronger plan says “students will argue for or against the king’s execution from the
        position of one assigned faction, using two facts from Tuesday’s reading”. That is a role switch with a clear
        content target, and you can grade it.
      </p>
    </Section>
  )
}

export function NineStepsSection() {
  return (
    <Section id="nine-steps" title="How do you run a role play? The nine-step method">
      <p>
        The most widely taught structure comes from Fannie and George Shaftel, whose{' '}
        <ExtLink href={SRC.shaftel}>1970 booklet for elementary teachers</ExtLink> walks through the sequence, and from
        Joyce, Weil and Calhoun’s <em>Models of Teaching</em>, which includes it as one of its models. A{' '}
        <ExtLink href={SRC.ijrp}>2016 study in the International Journal of Role-Playing</ExtLink> lists the nine phases
        used in the hero above:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>Warm up the group.</strong> Present a problem story that stops at a dilemma. Ask what might happen next.
        </li>
        <li>
          <strong>Select participants.</strong> Use volunteers, or choose students who reacted to the story. Do not let
          classmates nominate players: it can stereotype a student or put them on the spot, a warning repeated in{' '}
          <ExtLink href={SRC.joyce}>this summary of the Joyce and Weil model</ExtLink>.
        </li>
        <li>
          <strong>Set the stage.</strong> Say where and when the scene happens and restate each role in one line.
        </li>
        <li>
          <strong>Prepare the observers.</strong> Give everyone who is not acting a job: watch one player, note one choice.
        </li>
        <li>
          <strong>Enact.</strong> Run the scene only until the problem and the roles are clear, then stop it.
        </li>
        <li>
          <strong>Discuss and evaluate.</strong> Was it realistic? What did each person want? What else could they try?
        </li>
        <li>
          <strong>Reenact.</strong> Play it again with the new idea, often with different students in the roles.
        </li>
        <li>
          <strong>Discuss and evaluate</strong> the second version against the first.
        </li>
        <li>
          <strong>Share experiences and generalize.</strong> Connect the scene to students’ own lives or to the unit’s big
          idea.
        </li>
      </ol>
      <p>
        Phase four is the one teachers skip, and it is the one that keeps a class of 30 involved while four students act.
        The IJRP authors call it a unique advantage of the model: an observer told to watch one player has something to
        report in phase six, which a student who is simply “in the room” does not. Phases seven and eight do the teaching.
        The first enactment shows the problem; the replay shows a better way through it, and the comparison is what
        students remember.
      </p>
    </Section>
  )
}

export function ExamplesSection() {
  return (
    <Section id="examples" title="Role play examples for different subjects">
      <p>
        Every example below has the same three parts: a scenario that starts at a moment of tension, roles with
        conflicting goals, and one debrief question that ties the scene back to the content. Adapt the grade level by
        changing how much the students must research before they play.
      </p>
      <DataTable
        columns={['Subject', 'Scenario', 'Roles', 'Debrief question']}
        rows={[
          ['English as a second language', 'Returning a faulty phone; the clerk refuses at first', 'Customer, clerk, manager', 'Which phrase moved the clerk, and what would you say next time?'],
          ['History', 'The 1787 debate over how states are represented in Congress', 'Delegates from a large state, a small state, and a compromise broker', 'Why could both sides accept the compromise?'],
          ['Science', 'Acting out DNA translation, then a mutation', 'mRNA, ribosome, tRNA, amino acids', 'What happened to the protein when one tRNA was wrong?'],
          ['Civics or social studies', 'A town council vote on paving a park for parking', 'Chair, shop owner, parent, teenager', 'Whose need did nobody address in the first round?'],
          ['Math or economics', 'Pricing cupcakes for a school bake sale', 'Treasurer, baker, two buyers with different budgets', 'Which price raised the most money, and how do you know?'],
          ['Health or PSHE', 'A friend pressures you to try a dare after school', 'Friend, student, bystander', 'Which words let you say no and keep the friendship?'],
        ]}
        note="Scenarios written for this post. The DNA example follows the biology class cited by the University of Glasgow."
      />
      <p>
        Language classes get the most from short, repeated scenes. The{' '}
        <ExtLink href={SRC.cambridge}>2025 Cambridge Journal of Education review</ExtLink> of 32 studies found that
        role play reliably improved fluency, pronunciation and vocabulary, and that longer, well-structured sessions built
        into the curriculum did better than one-off activities. In content subjects, the scene is a way to use facts, so
        give students the facts first. As{' '}
        <ExtLink href={SRC.harvard}>Harvard’s ABLConnect</ExtLink> notes, students need a basic grasp of the material
        before they can take on a role in it. For communication skills on their own, such as asking for help or making
        a phone call, see our{' '}
        <Link href="/blog/role-play-exercises-for-students" className={LINK}>
          role play exercises for students
        </Link>
        , with role cards and pass marks.
      </p>
    </Section>
  )
}

export function TimingSection() {
  return (
    <Section id="timing" title="How long should a classroom role play take?">
      <p>
        Less acting than you think. The{' '}
        <ExtLink href={SRC.ubc}>UBC community of practice guide</ExtLink> says the action should be kept fairly short,
        until a role is clear, a viewpoint has been expressed or the scene reaches an impasse. In most classrooms that
        means three to six minutes per enactment. The time goes into setting up and talking afterward.
      </p>
      <LessonMinutes />
      <p>
        In the 45-minute version, students act for 10 minutes and spend 27 minutes warming up, discussing, generalizing
        and writing an exit ticket. That ratio looks wrong to teachers new to the method, and it is the point. The{' '}
        <ExtLink href={SRC.cambridge}>Cambridge review</ExtLink> singles out preparation and reflective debriefing as what
        turns an activity into learning. If time is short, cut the second replay before you cut the discussion. For
        more scenarios built to this timing, see our{' '}
        <Link href="/blog/classroom-management-role-play-scenarios" className={LINK}>
          classroom management role play scenarios
        </Link>
        , written for teacher training but easy to adapt.
      </p>
    </Section>
  )
}
