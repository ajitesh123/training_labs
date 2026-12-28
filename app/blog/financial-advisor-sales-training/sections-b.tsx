import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { ReferralAskChart } from './figures-numbers'
import { ClientReadyRubric } from './figures-rubric'
import { ComplianceCheck } from './figures-talk'

// ------------------------------------------------------------------------------
// compliance, referrals, programs, the plan, practice tools
// ------------------------------------------------------------------------------
export function ComplianceSection() {
  return (
    <Section id="compliance" title="What can a financial advisor not say to a client?">
      <p>
        Anything that promises or predicts performance, and anything that sounds like a recommendation made for your
        benefit rather than the client’s. Two rules do most of the work, and every advisor should be able to say them
        in their own words.
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <ExtLink href={SRC.finra2210}>FINRA Rule 2210</ExtLink> bans “false, exaggerated, unwarranted, promissory or
          misleading” statements in communications with the public, requires balanced treatment of risks and
          benefits, and bars predicting performance or implying past performance will recur.
        </li>
        <li>
          <ExtLink href={SRC.finraInvestor}>Regulation Best Interest</ExtLink> requires a broker-dealer making a
          recommendation to a retail customer not to put its own interests ahead of the customer’s, including when
          recommending an IRA rollover or a type of account. FINRA notes the standard cannot be satisfied through
          disclosure alone.
        </li>
      </ul>
      <p>
        Rule 2210 is written for emails, letters, texts and other written communications, but most firms train spoken
        lines to the same standard, because the line an advisor rehearses is the line that ends up in the follow-up
        email. Try the figure below before reading the verdicts.
      </p>
      <ComplianceCheck />
      <p>
        The useful lesson is not a list of banned phrases. It is that every failing line reaches for certainty the
        advisor does not have, and every passing line offers certainty about something the advisor controls: the fee,
        the review schedule, the plan’s assumptions. Train that swap and the specific phrases follow. Insurance teams
        face the same problem with illustrations and guarantees, which our{' '}
        <Link href="/blog/insurance-sales-training" className={LINK}>
          insurance sales training guide
        </Link>{' '}
        covers.
      </p>
    </Section>
  )
}

export function ReferralsSection() {
  return (
    <Section id="referrals" title="Should financial advisors ask for referrals?">
      <p>
        Not the way most sales training teaches it. The classic advice is to ask every happy client for names. The
        Kitces data points the other way: practices that never proactively asked had the highest median
        referral-driven client growth, and those asking more than once a year had the lowest.
      </p>
      <ReferralAskChart />
      <p>
        What did help was clarity. Practices with a clear niche got referred clients for $0.06 of marketing per $1 of
        new revenue, against $0.23 for practices without one, and grew slightly faster from referrals, 5.0% against
        4.5%. The explanation in the report is simple: a client who can say who you help can spot the right friend.
      </p>
      <p>
        So the referral conversation to train is the one in the sixth tab of the figure above. When a client thanks
        you, say once, in one sentence, who you work with best. Do not ask for a list of names. Practice it until it
        sounds like a fact about your work rather than a request, because a rehearsed version of that sentence is
        the difference between a client who mentions you and one who does not know how. Our guide on{' '}
        <Link href="/blog/how-to-ask-for-referrals-financial-advisor" className={LINK}>
          how to ask for referrals as a financial advisor
        </Link>{' '}
        has scripts for each referral moment and the rules on thanking clients.
      </p>
    </Section>
  )
}

export function ProgramsSection() {
  return (
    <Section id="programs" title="Financial advisor sales training programs and what they cost">
      <p>
        Few programs publish a price. These were the published and quote-only options we could verify in December
        2026, from a self-study membership to a four-year mastermind:
      </p>
      <DataTable
        columns={['Program', 'Published price (Dec 2026)', 'What you get']}
        rows={[
          [
            <ExtLink key="r" href={SRC.roadmap}>AdvisorRoadmap (Bill Bachrach)</ExtLink>,
            '$2,500 a year or 12 payments of $300; a self-study tier is shown at $900 a year',
            'Values-Based Financial Planning model, scripts, demonstrations, interactive practice, monthly live coaching on the coached tier',
          ],
          [
            <ExtLink key="m" href={SRC.roadmap}>Committed Advisor Mastermind (Bill Bachrach)</ExtLink>,
            '$5,000 a month on a four-year commitment',
            'Long-term group coaching for established advisors',
          ],
          [<ExtLink key="t" href={SRC.tyson}>Tyson Group</ExtLink>, 'Quote only', 'Custom consultative selling, Adaptive Selling and account management programs'],
          [<ExtLink key="s" href={SRC.sbi}>SBI Growth</ExtLink>, 'Quote only', 'Custom program; content reviewed with the firm’s compliance team before delivery'],
          [<ExtLink key="b" href={SRC.blueeye}>BlueEye Advisory</ExtLink>, 'Quote only', '90-day program built from top producers’ conversations, with AI role play between sessions'],
        ]}
      />
      <p>
        Licensing is a separate budget line, and it is worth being clear about what it buys. FINRA lists the{' '}
        <ExtLink href={SRC.finraExams}>exam fees</ExtLink> below, and the CFP Board’s{' '}
        <ExtLink href={SRC.cfpHandbook}>October 2026 candidate handbook</ExtLink> prices the CFP exam at $825 to
        $1,025 depending on when you register.
      </p>
      <DataTable
        columns={['Exam', 'Fee per attempt', 'Length', 'Tests a client conversation?']}
        rows={[
          ['SIE', '$100', '1 h 45 min, 75 questions', 'No'],
          ['Series 7', '$395', '3 h 45 min, 125 questions', 'No'],
          ['Series 63', '$147', '1 h 15 min, 60 questions', 'No'],
          ['Series 65', '$187', '3 h, 130 questions', 'No'],
          ['Series 66 (Series 7 corequisite)', '$177', '2 h 30 min, 100 questions', 'No'],
          ['CFP exam', '$825 early, $925 standard, $1,025 late', 'Testing windows in March, July and October', 'No'],
        ]}
        note="FINRA qualification exam page and CFP Board Exam Candidate Handbook (October 2026), both read December 2026."
      />
      <p>
        Every exam in that table tests knowledge of products and rules. None of them asks an advisor to explain a fee
        to a nervous couple or take a call on a down day. That is the gap a sales program, or your own practice plan,
        has to fill. When you compare quotes, ask how many live practice repetitions each advisor gets and who plays
        the client. Our{' '}
        <Link href="/blog/how-much-does-sales-training-cost" className={LINK}>
          sales training cost guide
        </Link>{' '}
        has more questions to put to a vendor.
      </p>
    </Section>
  )
}

export function PlanSection() {
  return (
    <Section id="plan" title="A six-week practice plan for new advisors">
      <p>
        Three 20-minute sessions a week, one conversation at a time: five minutes saying the stronger line out loud,
        ten minutes of role play with someone playing the client, five minutes scoring against the pass mark. A
        manager listens to one recording a week instead of sitting in every session.
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li><strong>Week 1:</strong> the first meeting, with one or two decision makers.</li>
        <li><strong>Week 2:</strong> the fee, using three different balances so the dollar figure never becomes a script.</li>
        <li><strong>Week 3:</strong> the prospect who has an advisor, and the referral sentence.</li>
        <li><strong>Week 4:</strong> the rollover, with compliance reviewing the comparison language first.</li>
        <li><strong>Week 5:</strong> the market drop, with the client getting angrier each round.</li>
        <li><strong>Week 6:</strong> mixed sessions and the client-ready check below.</li>
      </ul>
      <ClientReadyRubric />
      <p>
        That is 18 sessions and six hours per advisor. At the BLS median of $50.51 an hour it costs about $303 of an
        advisor’s time, which is less than a single Series 7 attempt. Treat compliance as a gate rather than a score:
        one promissory line fails the session, because a pleasant meeting that ends in a guarantee is worse than an
        awkward one that does not. For scoring templates you can adapt, see our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          sales role play rubric
        </Link>
        .
      </p>
    </Section>
  )
}

export function PracticeToolsSection() {
  return (
    <Section id="practice-tools" title="Who plays the client?">
      <Disclosure />
      <p>
        The hardest part of the plan is not the content. It is finding someone to play an anxious retiree three times
        a week. Managers are the obvious choice and the scarcest. Peers work, but they go easy on each other and get
        tired of the same objection.
      </p>
      <p>
        An AI client fills the repetitions. In <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink>, you can write the
        client from your own playbook (the couple, the old 401(k), the worry about a falling market), score each
        session against your pass marks, and save managers for the weekly review. Pricing in December 2026 starts with
        25 free minutes; the Business plan is $299 a month for 15 seats and 2,990 minutes, roughly enough for ten
        advisors running this plan. The Enterprise tier lists SOC 2, HIPAA and zero data retention, which matters if
        your firm reviews vendors that way. Whatever tool you use, practice on made-up clients, never real client data.
      </p>
    </Section>
  )
}
