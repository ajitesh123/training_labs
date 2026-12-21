import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { ReachPlanner } from './figures-reach'
import { RecordCard } from './figures-record'

// ------------------------------------------------------------------------------
// privacy, upset parents, courses, monthly plan, AI practice
// ------------------------------------------------------------------------------
export function PrivacySection() {
  return (
    <Section id="privacy" title="What school staff can and cannot share">
      <p>
        Friendly people overshare. In the US, the federal student privacy law, FERPA, does not stop a school from{' '}
        <ExtLink href={SRC.ferpaPhone}>discussing a student’s record by phone</ExtLink>, but it does require reasonable steps to confirm who
        is calling. It also gives{' '}
        <ExtLink href={SRC.ferpaDivorce}>custodial and noncustodial parents the same rights</ExtLink> unless the school has a court order or
        similar document that says otherwise. And when a record mentions more than one child, a parent may hear{' '}
        <ExtLink href={SRC.ferpaOthers}>only the part about their own</ExtLink>.
      </p>
      <RecordCard />
      <p>
        The practice point is tone. “I can’t tell you that” ends a conversation. “I can’t discuss the other student, and here is what I can
        tell you about yours” keeps it open. Have staff say the second sentence out loud until it stops sounding like a script, because the
        parent of a child who was hurt will ask at least twice.
      </p>
    </Section>
  )
}

export function UpsetParentsSection() {
  return (
    <Section id="upset-parents" title="What should staff do when a parent is upset?">
      <p>
        Most upset parents are frightened or have already been passed around. The order of your reply matters more than the wording: feeling
        first, facts second, choices third. Two replies to “This is the third time I’ve called about this!” show the difference.
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Weak.</strong> “I understand, but I don’t have any record of that.” It argues with the parent in the first five seconds.
        </li>
        <li>
          <strong>Stronger.</strong> “Three calls is too many. Tell me the short version and I’ll stay on this until you have an answer.
          Would you rather hold while I find Mr. Reed, or have him call you at lunch?”
        </li>
      </ul>
      <p>
        Give staff one more thing: permission to stop. Write down when a person may end a call or step away from the desk, who comes to help,
        and what they say (“I want to help, and I can’t while you’re shouting. I’m getting Mr. Reed.”). If threats or physical safety are part
        of the picture at your school, you need more than this section. Our guide to{' '}
        <Link href="/blog/de-escalation-training-for-teachers" className={LINK}>
          de-escalation training for teachers
        </Link>{' '}
        compares free and paid programs.
      </p>
    </Section>
  )
}

export function CoursesSection() {
  return (
    <Section id="courses" title="Parent communication training courses and what they cost">
      <p>
        These are courses and materials that US schools can use today, with the prices their own pages showed in December 2026. The last column
        is the one we would check first: does anyone practice out loud, or does everyone watch?
      </p>
      <DataTable
        columns={['Option', 'Built for', 'Published price', 'Format']}
        rows={[
          [<ExtLink key="m" href={SRC.mcps}>Montgomery County workbook</ExtLink>, 'Front office teams', 'Free PDF', 'Worksheets, a de-escalation guide and sample lines; no practice sessions'],
          [<ExtLink key="v" href={SRC.virversity}>Virversity, Parent-Teacher Communication</ExtLink>, 'Teachers', '$9.95 once', '16 self-paced lessons with quizzes, about 5 hours'],
          [<ExtLink key="r" href={SRC.region16}>Region 16 ESC, Texas</ExtLink>, 'Any school staff', '$35', 'Online customer service module with activities'],
          [<ExtLink key="t" href={SRC.masterTeacher}>The Master Teacher, support staff library</ExtLink>, 'Office and support staff', '$49 per user a year, $25 at 100 or more', '39 self-paced courses, 10 to 20 minutes each, with a posttest'],
          [<ExtLink key="c" href={SRC.cft}>Credits for Teachers</ExtLink>, 'Teachers who need credit', '$199 for 3 credits, plus any university fee', 'Self-paced coursework over up to 6 months'],
          [<ExtLink key="n" href={SRC.nspra}>NSPRA Academy, customer service track</ExtLink>, 'District communicators and office staff', '$599 member, $799 non-member; modules $199 or $249', 'Four two-hour virtual modules with recordings'],
          [<ExtLink key="o" href={SRC.onflo}>Onflo workshops</ExtLink>, 'Whole district teams', 'Quoted', 'Three-hour interactive sessions for up to 85 people'],
        ]}
        note="Read December 21, 2026. Prices change, and districts often negotiate group rates."
      />
      <p>
        Match the option to the gap. If nobody has agreed who answers what, a free workbook and one meeting will do more than any course. If
        your office team is new, the short library courses give everyone the same vocabulary. If the problem is district-wide, with slow
        replies and no standards, the NSPRA track is the one aimed at systems rather than sentences. None of these pages describes repeated,
        scored practice of a call, so budget time for that yourself.
      </p>
    </Section>
  )
}

export function PlanSection() {
  return (
    <Section id="plan" title="A practice plan that takes twenty minutes a month">
      <p>
        One training day in August is easy to forget by October. A short session at the end of a regular meeting holds up better, and it can include people
        who never attend teacher training. Run one topic a month:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>Month 1, the map.</strong> Fill in the five-question map for your school, by role. Argue about who owns what here, not in
          front of a parent.
        </li>
        <li>
          <strong>Month 2, the three-minute call.</strong> Pairs: one teacher, one parent with a card. Two rounds each, then swap.
        </li>
        <li>
          <strong>Month 3, take it once.</strong> Office staff, aides and coaches take the calls. Teachers play the parents, which teaches
          them what good notes look like.
        </li>
        <li>
          <strong>Month 4, the other child.</strong> Practice the privacy line with a parent who asks three times.
        </li>
        <li>
          <strong>Month 5, the third call.</strong> The upset parent, with an administrator joining halfway.
        </li>
      </ol>
      <p>
        Then repeat with new cards. Each session runs the same way: two minutes to read, six minutes of practice, two minutes of feedback on
        one pass mark, and the same again with roles swapped. Between sessions, teachers can work through their own list.
      </p>
      <ReachPlanner />
      <p>
        A class of 28 takes seven weeks at twenty minutes a week. A secondary teacher with 130 students would need most of a school year to
        call everyone, which is why the study above matters: one sentence, sent by text or email, is a real contact if it says something
        specific. Save the calls for families you have not reached, and make the first one good news.
      </p>
    </Section>
  )
}

export function AiPracticeSection() {
  return (
    <Section id="ai-practice" title="Can staff practice parent conversations with AI?">
      <Disclosure />
      <p>
        Yes, and it solves a specific problem. Colleagues are too kind when they play the parent, and an aide or a driver rarely gets a
        partner at all. An AI parent can be as worried or as sharp as you set it, says the same opening to everyone, and does not mind being
        asked to start again.
      </p>
      <p>
        Tough Tongue AI is one option. You describe the parent and the situation, add your pass marks as the rubric, and staff talk to it
        from a browser. It starts with 25 free minutes, and team plans start at $299 a month for 15 seats, per its{' '}
        <ExtLink href={SRC.ttai}>pricing page</ExtLink> in December 2026. Use invented names and details in any practice tool, never a real
        student’s record. And keep a person in the loop: a colleague who knows your families should still give the feedback on the calls that
        matter most. If your staff are new to role play, our guide to{' '}
        <Link href="/blog/role-play-in-teaching" className={LINK}>
          role play in teaching
        </Link>{' '}
        shows how to run it so people don’t dread it.
      </p>
    </Section>
  )
}
