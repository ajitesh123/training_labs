import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { PracticeClock } from './figures-clock'
import { FivePasses } from './figures-passes'

// ------------------------------------------------------------------------------
// the lesson, the evidence, the handover, the cost, AI callers
// ------------------------------------------------------------------------------
export function LessonSection() {
  return (
    <Section id="lesson" title="How to teach one call">
      <p>
        A live call asks a beginner to do two hard things at the same time: talk to a stranger and drive unfamiliar software. Separate them, and
        hand over one at a time.
      </p>
      <FivePasses />
      <p>
        The second and third passes feel slow. Do not skip them. Watch a new hire on their first full call and you will see why: they go silent
        while they hunt for a field, then talk while they type and get the order number wrong. After a few rounds of only typing, their fingers
        know the way and their head is free for the customer.
      </p>
      <p>Here is the same moment before and after.</p>
      <DataTable
        columns={['The customer says', 'Day one', 'Day five']}
        rows={[
          ['“It said Tuesday. It’s Thursday.”', '“Okay. Um. One second.” Eleven seconds of silence.', '“That’s two days late, I’m sorry. I’m opening it now. It’s at the depot in Reading.”'],
          ['“So when do I get it?”', '“It should be soon.”', '“It’s on tomorrow’s van. If it isn’t there by six, call us and we’ll send another one.”'],
        ]}
        note="Invented lines. On day five the rep talks about the parcel because the screen is no longer the hard part."
      />
    </Section>
  )
}

export function EvidenceSection() {
  return (
    <Section id="evidence" title="Watching somebody else is not practice">
      <p>
        Most classes do have role play, usually on the last afternoon. One person takes the call at the front, and the rest follow along. In a
        class of twelve, that is one person practicing.
      </p>
      <p>
        Researchers tested the difference with <ExtLink href={SRC.murthy}>new agents at a package delivery company</ExtLink>. Everyone sat
        through the same lessons. Then one group had the usual session, with an instructor playing the customer and trainees taking turns. The
        others put on headsets and worked through the same five calls by themselves on a simulator: watch, do part of it, do all of it. Both
        groups had an hour and a half.
      </p>
      <PracticeClock />
      <p>
        The simulator is from 2008 and you do not need one like it. What you need is the thing it guaranteed, which is that everybody did every
        call, with their own hands on the keys, and was corrected on the spot. Pairs can do that. So can a supervisor with a second headset. A
        row of chairs facing the front cannot.
      </p>
      <p>
        Then keep going. A study of a <ExtLink href={SRC.sauermann}>Dutch phone company’s call center</ExtLink> found that a one-week course made
        agents 10% better, and that the gain partly wore off. The same center’s new hires improved by 64% over their first year, by learning
        on the job. A short session every few weeks suits that better than one large course.
      </p>
    </Section>
  )
}

export function HandoverSection() {
  return (
    <Section id="handover" title="What about the calls they haven’t learned?">
      <p>
        This is the usual objection, and it is the right one. If someone can only take order calls, what happens when a caller wants to cancel?
        You need two things before day six.
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>A filter.</strong> Ask whoever runs your phone system for skills-based routing. Many can do it. The menu option for orders goes to
          new hires first, and everything else goes to people who know it.
        </li>
        <li>
          <strong>A handover line.</strong> The filter will leak, because people press the wrong button. Teach the line on day one and practice it
          like any other call.
        </li>
      </ul>
      <p>
        The weak version is “That’s not my department.” A better one: “I want you to have someone who does this every day. Stay with me, and I’ll
        tell them what’s happened so you don’t have to say it twice.” Then do tell them, while the customer can hear.
      </p>
      <p>
        Count the handovers as well. If one kind of call keeps leaking through, it belongs higher up your list, and it has just told you what to
        teach next.
      </p>
    </Section>
  )
}

export function CostSection() {
  return (
    <Section id="cost" title="What does call center training cost?">
      <p>
        Mostly wages. The median for US customer service representatives was <ExtLink href={SRC.bls}>$21.53 an hour in May 2025</ExtLink>. Twenty
        classroom days at that rate is about $3,445 for one person who has not yet spoken to a customer. With the first live call on day six, it
        is about $861.
      </p>
      <p>
        Outside courses are cheaper than that, and they do a narrower job. These two publish their prices, and we read both pages in December
        2026:
      </p>
      <DataTable
        columns={['Course', 'Price per person', 'What you get']}
        rows={[
          [
            <ExtLink key="b" href={SRC.benchmark}>BenchmarkPortal, agent certification</ExtLink>,
            '$349, or $3,250 for ten',
            'Up to three hours online: the agent’s role, service skills, handling complaints',
          ],
          [
            <ExtLink key="h" href={SRC.hdi}>HDI, customer service representative</ExtLink>,
            '$449 self-study, $549 online, $999 live',
            'A general course, an exam, and a certificate that does not expire',
          ],
        ]}
      />
      <p>
        Buy one if you want a certificate, or if nobody in the building can teach phone manners. No outside course knows your screens or your
        refund rule, so it cannot get anyone ready for day six.
      </p>
    </Section>
  )
}

export function AiPracticeSection() {
  return (
    <Section id="ai-practice" title="Where an AI caller helps">
      <Disclosure />
      <p>
        The weak spot in this plan is people. Five in a row, for twelve new hires, on five kinds of call, is at least 300 practice calls, and
        somebody has to be the customer. A supervisor can do a good job of the first twenty.
      </p>
      <p>
        An AI caller can do the rest, at any hour, and be just as annoyed the fortieth time. <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> is
        the one we make: you write the caller and the pass mark, and each new hire practices alone and gets a score. As of December 2026 a team
        plan is $299 a month for 15 seats and 2,990 minutes. Use it for the fourth and fifth passes. Keep a human for the first three, because
        they happen on your screens, and for the last check before someone goes live.
      </p>
      <p>
        Tell new hires what is recorded and who hears it before they start. Our{' '}
        <Link href="/blog/ai-privacy-checklist" className={LINK}>
          AI privacy checklist
        </Link>{' '}
        has a note you can copy.
      </p>
    </Section>
  )
}
