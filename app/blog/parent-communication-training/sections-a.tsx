import { AnimatedBars, Figure } from '@/components/blog/figures'
import { Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { SRC } from './content'
import { ThreeMinuteCall } from './figures-call'
import { RoleMap } from './figures-roles'

// ------------------------------------------------------------------------------
// why train, who answers what, the call home, the front office call
// ------------------------------------------------------------------------------
export function WhyTrainSection() {
  return (
    <Section id="why-train" title="Does talking to parents more actually help students?">
      <p>
        It does, and small contacts count. In a <ExtLink href={SRC.kraftRogers}>randomized study by Matthew Kraft and Todd Rogers</ExtLink>,
        teachers of <ExtLink href={SRC.edweek}>435 high school students</ExtLink> in a summer credit recovery program sent parents one short,
        personal message a week. Fewer students failed to earn their credit, mostly because fewer dropped out.
      </p>
      <Figure
        title="Students who did not earn summer course credit"
        caption="Share of students, by whether their parents received one short message a week from the teacher. One program in one large urban district, so read it as evidence that the habit works, not as a promise of the size."
        source="Kraft and Rogers, Economics of Education Review, 2015; sample size via Education Week, May 2015."
      >
        <AnimatedBars
          format="pct1"
          max={20}
          items={[
            { label: 'No messages', value: 15.8 },
            { label: 'One message a week', value: 9.3, highlight: true },
          ]}
        />
      </Figure>
      <p>
        The messages that told parents what the student needed to improve had the largest estimated effect, more than praise alone, though
        the study was too small to be sure of the gap. That is a useful correction for schools that only teach staff to “be positive.” Calls
        help as well: an <ExtLink href={SRC.kraftDougherty}>earlier experiment</ExtLink> found that frequent calls home raised the odds of
        completed homework by 40%. And when a <ExtLink href={SRC.ies}>federal study of 26,000 elementary students</ExtLink> tested texts
        about attendance, chronic absence fell by 2 to 7 percentage points. For children with a history of missing school, texts from real
        school staff beat automated ones.
      </p>
      <p>
        Few people are trained for it. NAFSCE, the family engagement association, reports that{' '}
        <ExtLink href={SRC.nafsce}>fewer than 40% of family-facing professionals</ExtLink> say their training fully covered the skills they
        need. In <ExtLink href={SRC.utah}>Utah’s 2024 educator survey</ExtLink>, 79.7% felt prepared to deal with parents, against 90.9% for
        working with other professionals at school. That survey covers educators only, not the office staff and drivers many parents meet first.
      </p>
    </Section>
  )
}

export function ByRoleSection() {
  return (
    <Section id="by-role" title="Who answers what: a map for every role">
      <p>
        A parent does not know your org chart. They ask the person in front of them, so every role needs three answers ready: what I can
        answer, what I pass on, and what I pass on today, before I go home. The weak version of this is a sentence like “you’ll have to call
        the office.” The stronger version keeps the parent’s question moving without making them carry it.
      </p>
      <RoleMap />
      <p>
        Notice what the “pass it on” lines have in common. They name a person, and they give a time. “Someone will get back to you” has
        neither, and it is the sentence that produces a second, angrier call. If your school cannot promise a time, agree on one first.
        Montgomery County Public Schools in Maryland, for example, asks staff to{' '}
        <ExtLink href={SRC.mcps}>answer family calls, emails and messages within 48 hours</ExtLink>.
      </p>
      <p>
        The last two rows deserve the most practice, because they arrive disguised as small talk. “He says he’s scared to come to school” is
        often said to a coach or a driver, on the way to the car. Every adult should know the same rule: thank the parent, and tell the
        counselor or an administrator the same day.
      </p>
    </Section>
  )
}

export function CallHomeSection() {
  return (
    <Section id="call-home" title="For teachers: the three-minute call home">
      <p>
        Teachers put off calls home because they picture a long, tense conversation. Most do not need one. A call that opens with safety,
        gives one real strength, states one fact and asks one question fits in three minutes, and the parent does a good share of the talking.
      </p>
      <ThreeMinuteCall />
      <p>Compare two ways to open the same call:</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Weak.</strong> “Hi, I’m calling because Eli has been struggling and I’m a little concerned about his attitude.” The parent
          hears a verdict. They will spend the call defending him.
        </li>
        <li>
          <strong>Stronger.</strong> “Eli is fine. He explained the density lab better than I did on Tuesday. Three of his last five homework
          sets are missing, and I’d like to know what weeknights look like.” The parent hears a person who knows their child and has a
          question they can answer.
        </li>
      </ul>
      <p>
        <strong>Pass mark for practice:</strong> the listener can repeat the strength, the count and the next step without notes, and the
        teacher stayed quiet after the question until the parent had finished.
      </p>
    </Section>
  )
}

export function FrontOfficeSection() {
  return (
    <Section id="front-office" title="For the front office: take the question once">
      <p>
        Office staff handle the hardest version of this job. They answer while a student is bleeding, a delivery is waiting and two lines
        are ringing. When Montgomery County gathered feedback from 350 front office staff in August and October 2025, the{' '}
        <ExtLink href={SRC.mcps}>challenges listed in its workbook</ExtLink> included too few people, trouble reaching administrators and
        hard-to-find information about whom to call. Training cannot add staff. It can take away the guesswork.
      </p>
      <p>Four steps cover most calls, and each can be practiced in under a minute:</p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>Slow the start.</strong> “Lincoln Middle, this is Dana. How can I help?” Then let them finish, even when you know the answer
          by the fourth word.
        </li>
        <li>
          <strong>Write it as a question.</strong> “So you’d like to know whether Eli can retake Thursday’s quiz. Did I get that right?” Now
          it fits on a slip, and the teacher can read it in five seconds.
        </li>
        <li>
          <strong>Name the owner and the time.</strong> “Ms. Ortiz decides retakes. She’ll call you by 4 today, at this number.”
        </li>
        <li>
          <strong>Hand over the notes with the call.</strong> The teacher opens with the parent’s own question, so the parent never starts
          again.
        </li>
      </ol>
      <p>
        If the caller speaks a language you don’t, the same workbook gives two rules worth copying: get an interpreter on the line quickly,
        and never use a child as one. <strong>Pass mark:</strong> the caller hangs up knowing a name and a time, and has told the story once.
      </p>
    </Section>
  )
}
