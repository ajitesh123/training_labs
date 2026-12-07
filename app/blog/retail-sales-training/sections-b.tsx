import Link from 'next/link'
import { AnimatedBars, Figure } from '@/components/blog/figures'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { PracticeCostCalculator } from './figures-cost'
import { FloorReadyRubric } from './figures-moments'

// ------------------------------------------------------------------------------
// programs, plan, practice cost, managers
// ------------------------------------------------------------------------------
export function ProgramsSection() {
  return (
    <Section id="programs" title="Retail sales training programs and what they cost">
      <p>
        Few retail training providers publish a price, but enough do to anchor a budget. These are the ones we could read
        on the provider’s own page in December 2026:
      </p>
      <DataTable
        columns={['Program', 'Published price', 'What you get']}
        rows={[
          [
            <ExtLink key="r" href={SRC.risePrices}>NRF Foundation micro-credential</ExtLink>,
            '$35',
            'Customer Conflict De-Escalation or Welcoming Customers With Disabilities',
          ],
          [
            <ExtLink key="i" href={SRC.riseInd}>NRF RISE Up Retail Industry Fundamentals</ExtLink>,
            '$99 (individual, online)',
            'Five to seven hours of self-paced lessons, quizzes and a credential',
          ],
          [
            <ExtLink key="c" href={SRC.risePrices}>NRF RISE Up Customer Service and Sales</ExtLink>,
            '$120 online course and exam ($60 exam only)',
            'Selling and service course with a proctored credential exam',
          ],
          [
            <ExtLink key="m" href={SRC.mohr}>MOHR Retail sales training program</ExtLink>,
            '$550 per participant ($850 with the DiSC module)',
            'Three 2.5-hour live virtual sessions, guides and a 90-day reinforcement app',
          ],
          [
            <ExtLink key="s" href={SRC.retailDocGood}>The Retail Doctor, SalesRX</ExtLink>,
            '$590 a month for up to 5 users',
            'Online retail sales training library; enterprise discounts at 75+ employees',
          ],
        ]}
        note="NRF Foundation prices took effect August 1, 2026. MOHR quotes custom onsite programs for 150 or more associates."
      />
      <Figure
        title="Published retail sales training prices, per person"
        caption="One-time prices for one learner. SalesRX is left out because it is a monthly subscription for up to five users, not a per-person price."
        source="NRF Foundation and MOHR Retail pages, read December 2026."
      >
        <AnimatedBars
          format="usd"
          items={[
            { label: 'NRF micro-credential', value: 35 },
            { label: 'RISE Up Retail Industry Fundamentals', value: 99 },
            { label: 'RISE Up Customer Service and Sales', value: 120 },
            { label: 'MOHR Retail, three live sessions', value: 550, highlight: true, note: '7.5 live hours' },
            { label: 'MOHR Retail with DiSC module', value: 850 },
          ]}
        />
      </Figure>
      <p>
        The cheap options teach the steps well and are good value for a new hire’s first week. None of them can make an
        associate comfortable saying “was it this exact one?” to a stranger, because a self-paced lesson has nobody
        pushing back. The live option buys practice with a facilitator: MOHR’s $550 works out to about $73 per live hour,
        shared across a virtual group. Whichever you buy, budget for the part that happens in the store, which is the
        rest of this guide.
      </p>
    </Section>
  )
}

export function PlanSection() {
  return (
    <Section id="plan" title="A four-week retail sales training plan for new hires">
      <p>
        This plan keeps the usual onboarding (policies, till, product) and adds 15 minutes of rehearsed conversations a
        day. Each week adds moments, and each week ends with a scored practice visit. The structure matches the
        week-by-week plans in YOOBIC’s and Deputy’s guides; the daily drill and the pass marks are ours.
      </p>
      <DataTable
        columns={['Week', 'Moments', 'Daily 15-minute drill', 'Pass mark by Friday']}
        rows={[
          ['1', 'Greet', 'Five “just looking” openings with different shoppers: rushed, chatty, buying a gift', 'Greets within a minute with no yes or no question, five times in a row'],
          ['2', 'Discover, recommend', 'Shopper names a need; associate asks one question, then shows two or three options', 'Asks before showing on every attempt; never shows more than three'],
          ['3', 'Price, add-on', '“Cheaper online”, “more than I wanted”, “I’ll think about it”, then one add-on', 'Clarifies before answering; no discount offered first; one add-on with a reason'],
          ['4', 'Full visit, close', 'Three complete practice visits a day, ending at the till with the return policy', '10 of 12 on the floor-ready check, with no zero'],
        ]}
      />
      <p>
        The pass mark matters more than the content. Without one, week four is a date on a calendar and the new hire is
        “trained” because time passed. With one, a supervisor can say exactly which moment still needs work, and the
        associate knows what to practice. The check below scores one practice visit against the six moments. Switch
        between an early and a late attempt to see how the same associate moves from “practice again” to ready.
      </p>
      <FloorReadyRubric />
      <p>
        Score from a recording or with the shopper filling in the sheet, not from memory at the end of a shift. For more
        on building checks like this, see our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          sales role play rubric templates
        </Link>
        , which use the same 0, 1, 2 scale.
      </p>
    </Section>
  )
}

export function PracticeCostSection() {
  return (
    <Section id="practice-cost" title="How much does practice time cost per new hire?">
      <Disclosure />
      <p>
        Less than most courses, once you count it. Fifteen minutes a day for 20 working days is five hours of a new
        hire’s time. At the{' '}
        <ExtLink href={SRC.blsTable}>BLS median of $17.03 an hour</ExtLink> that is about $85, and it buys roughly 100
        three-minute practice conversations. The cost that grows is the other side of the role play. If a supervisor plays
        the shopper, their five hours cost about $116 at the{' '}
        <ExtLink href={SRC.blsRetail}>$23.18 median for first-line retail supervisors</ExtLink>, and they come out of the
        hours the store most needs them on the floor.
      </p>
      <PracticeCostCalculator />
      <p>
        With the default inputs, supervisor-led practice costs about $201 per new hire, or $2,413 a year for a store that
        hires twelve people. A coworker as the shopper is cheaper but pulls two people off the floor. An AI shopper, such
        as the ones in <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink>, costs about $30 of minutes per new hire at the
        Business plan rate, and the supervisor only listens to one recording a day. None of these replaces the supervisor
        watching a real interaction on the floor. They decide who carries the 100 repetitions before that happens.
      </p>
    </Section>
  )
}

export function ManagersSection() {
  return (
    <Section id="managers" title="Coaching on the floor: what store managers do each week">
      <p>
        Practice gets a new hire to ready. Coaching keeps them there. Three habits are enough for most stores:
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>A ten-minute huddle on one moment.</strong> Pick the moment the team missed most last week, show the
          weak line and the strong one, and have each person say theirs out loud once. ICSC’s advice to retailers is
          similar:{' '}
          <ExtLink href={SRC.icsc}>sessions on one topic, at least twice a month</ExtLink>, with 30 minutes usually
          enough.
        </li>
        <li>
          <strong>Watch one interaction per associate per shift.</strong> Say one thing they did well and one moment to
          change, using the words from the check, not “be more engaging”.
        </li>
        <li>
          <strong>Track the numbers associates control.</strong> Items per transaction and average sale move first. The
          Retail Doctor says to expect a lift in both{' '}
          <ExtLink href={SRC.retailDoc101}>after about three to six months</ExtLink> of a committed program, and YOOBIC
          reports a customer, UNTUCKit, lifting units per transaction from 2.0 to 2.3. Both are vendor-reported, so
          measure your own baseline first.
        </li>
      </ul>
      <p>
        If you also run hotel or front desk teams, the same pattern of one moment, one line and one pass mark appears in
        our guide to{' '}
        <Link href="/blog/hospitality-training-for-hotel-staff" className={LINK}>
          hospitality training for hotel staff
        </Link>
        . For brand-new salespeople outside a store, the{' '}
        <Link href="/blog/sales-training-for-beginners" className={LINK}>
          four-week plan for sales beginners
        </Link>{' '}
        uses the same weekly pass marks.
      </p>
    </Section>
  )
}
