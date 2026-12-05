import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { SevenInSevenCalendar } from './figures-calendar'
import { PracticeLadder } from './figures-plan'
import { CallingWindow } from './figures-window'

// ------------------------------------------------------------------------------
// rules, courses, the practice plan
// ------------------------------------------------------------------------------
export function UsRulesSection() {
  return (
    <Section id="us-rules" title="What US collectors must say, and when they may call">
      <p>
        In the US, the Fair Debt Collection Practices Act and the CFPB’s Regulation F set the lines an agent must hit on
        every call. Five of them belong in training because an agent has to act on them in the moment:
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>The disclosure.</strong> In the first communication, say that you are attempting to collect a debt and
          that any information obtained will be used for that purpose. In every later one, say the call is from a debt
          collector, in the same language as the rest of the call (
          <ExtLink href={SRC.regDisclose}>§1006.18(e)</ExtLink>).
        </li>
        <li>
          <strong>The hours.</strong> Before 8:00 a.m. and after 9:00 p.m. at the consumer’s location is presumed
          inconvenient, and so is any time the agent knows is inconvenient (<ExtLink href={SRC.regTimes}>§1006.6(b)</ExtLink>).
        </li>
        <li>
          <strong>Third parties.</strong> Talk about the debt only with the consumer and the few people the rule allows
          (<ExtLink href={SRC.regTimes}>§1006.6(d)</ExtLink>).
        </li>
        <li>
          <strong>Channels.</strong> Do not use a medium the person has asked you not to use (
          <ExtLink href={SRC.regFreq}>§1006.14(h)</ExtLink>).
        </li>
        <li>
          <strong>Frequency.</strong> The 7-in-7 presumption in <ExtLink href={SRC.regFreq}>§1006.14(b)</ExtLink>,
          which the next figure lets you test.
        </li>
      </ul>
      <p>
        Under the frequency rule, a collector is presumed to comply if it calls a person about a particular debt no more
        than seven times in seven consecutive days, and not at all within seven days after a phone conversation about
        that debt. Calls placed with the person’s prior consent, within seven days of getting it, do not count.
      </p>
      <SevenInSevenCalendar />
      <p>
        If your dialer already enforces the count, why train it? Because agents control the part a dialer cannot see. A manual
        callback “just to check” after a conversation on Monday is a call inside the seven-day window. And the presumption
        cuts both ways: staying under seven calls does not protect a pattern of calls meant to wear someone down.
      </p>
    </Section>
  )
}

export function IndiaRulesSection() {
  return (
    <Section id="india-rules" title="India’s recovery agent rules from January 2027">
      <p>
        India is tightening the same lines. On August 6, 2026 the RBI issued{' '}
        <ExtLink href={SRC.rbi2027}>amendment directions for NBFCs</ExtLink> that take effect on January 1, 2027, and
        per <ExtLink href={SRC.sonex}>Sonex Labs’ summary</ExtLink> it issued matching directions for other lenders the
        same day. For a calling team, the changes that matter are these. Agents may contact or visit a borrower only
        between 08:00 and 19:00 hours unless the borrower asked otherwise, and must honor a request to avoid a particular
        time. They may discuss the dues only with the borrower or guarantor. Lenders must log the time and number of calls,
        record them, keep the recordings for six months, and tell the borrower the call is recorded. Excessive calling and
        calls outside the hours are listed as harsh practices, without a number for “excessive.”
      </p>
      <CallingWindow />
      <p>
        Two practical consequences for training. First, every call is now evidence, so a scored practice program and
        the quality team are looking at the same thing: the recording. Second, the directions require recovery agents
        engaged through agencies to hold the IIBF Debt Recovery Agent certificate, with one year for agents already in
        place. Under <ExtLink href={SRC.iibfFaq}>IIBF’s rules</ExtLink>, that means 50 hours of training for graduates or
        100 for undergraduates before the exam, roughly 8 to 30 days of class depending on the batch.
      </p>
    </Section>
  )
}

export function CoursesSection() {
  return (
    <Section id="courses" title="Debt collection training courses and what they cost">
      <p>
        Prices for the courses most teams compare, as listed in December 2026. Most are cheap. The question is what they
        test.
      </p>
      <DataTable
        columns={['Course', 'Format', 'Price', 'How it checks you']}
        rows={[
          [<ExtLink key="a" href={SRC.acaIntro}>ACA International, The Bigger Picture</ExtLink>, '30-minute eLearning for new collectors', '$36.75 member, $73.50 non-member', 'Final quiz'],
          [<ExtLink key="b" href={SRC.acaSkills}>ACA International, Essential Collection Skills and Techniques</ExtLink>, 'About 2 hours, self-paced', '$73.50 member, $147 non-member', 'Certificate of completion'],
          [<ExtLink key="c" href={SRC.acaCompliance}>ACA International, Introduction to Collection Industry Compliance</ExtLink>, '3 hours, self-paced', '$150 member, $300 non-member', 'Course credit'],
          [<ExtLink key="d" href={SRC.rmai}>RMAI, CRCP designation</ExtLink>, '24 education credits plus background check', '$250 member, $350 non-member, plus $100 first-time fee', 'Credits and screening'],
          [<ExtLink key="e" href={SRC.iibfRules}>IIBF, Debt Recovery Agent certificate (India)</ExtLink>, '50 or 100 hours of training, then an exam', '₹1,200 exam fee plus charges and taxes; training fee set by the institute', 'Exam'],
          [<ExtLink key="f" href={SRC.rbCompliance}>RB Compliance, FCA Debt Collection Online Course (UK)</ExtLink>, '18 lessons online', '£36', 'Final exam'],
          [<ExtLink key="g" href={SRC.openElms}>Open eLMS, Debt Collector</ExtLink>, '27 eLearning modules', '£599.97 a year, unlimited users', 'Not stated on the page'],
        ]}
        note="RMAI requires the CRCP of the chief compliance officer at a certified business; for frontline collectors it is voluntary."
      />
      <p>
        The courses in the table check knowledge with a quiz, an exam or a completion record. None of them listens to
        the agent ask for money. The exception we found is{' '}
        <ExtLink href={SRC.arum}>Arum’s Good Outcomes course in the UK</ExtLink>, which assesses each agent’s call
        recordings 30 to 60 days after training before granting accreditation. That is the right instinct.{' '}
        <ExtLink href={SRC.kaizen}>Kaizen’s guide to collection training</ExtLink> makes the same point from the other
        side: passing a quiz does not show that someone can handle a live account. Buy a course for the rules. Build the
        practice yourself.
      </p>
    </Section>
  )
}

export function PracticePlanSection() {
  return (
    <Section id="practice-plan" title="A four-week practice plan before live accounts">
      <Disclosure />
      <p>
        The plan below gives a new class four weeks of scored practice, one layer at a time. Each week has three
        scenarios and a pass mark. Agents who clear it move on; agents who do not repeat the week’s scenarios. If you run
        a BPO with a nesting period, this sits before nesting, and our{' '}
        <Link href="/blog/bpo-training-program" className={LINK}>
          BPO training program guide
        </Link>{' '}
        covers nesting exit rules.
      </p>
      <PracticeLadder />
      <p>
        Score every practice call on one sheet with two parts. The compliance items (right party first, disclosure said,
        nothing to third parties, dispute logged, channel request honored) are pass or fail, and one miss fails the call.
        The skill items (the ask, the pause, the question about why, the read-back) are scored 1 to 4. Our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          role play rubric guide
        </Link>{' '}
        shows how to write levels a second rater would score the same way.
      </p>
      <p>
        Who plays the consumer? A trainer can, but at four calls a day for a class of twelve, that is 48 role plays a day.
        This is where an AI consumer helps. In Tough Tongue AI, for example, you can build a borrower who lost a job, one
        who disputes the debt and one who says “stop calling,” and score each session against your sheet; the{' '}
        <ExtLink href={SRC.ttai}>Business plan</ExtLink> is $299 a month for 15 seats and 2,990 minutes (December 2026).
        Keep a person in the loop for the final graded calls in week four, and have your compliance team sign off on the
        scenario wording before agents practice it.
      </p>
    </Section>
  )
}
