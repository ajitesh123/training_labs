import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { GapFinder } from './figures-gap'
import { EffectiveThird } from './figures-rain'
import { TeamShapeFit } from './figures-shape'

// ------------------------------------------------------------------------------
// the gap, what programs sell, team shape, the 90 days after
// ------------------------------------------------------------------------------
export function GapSection() {
  return (
    <Section id="gap" title="Start with the gap on your calls, not a list of providers">
      <p>
        The usual way to choose goes like this: someone senior read a book, a peer company swears by a method, three providers get a demo,
        and the most convincing presenter wins. The program might be excellent. It just may not fix the thing your team gets wrong.
      </p>
      <p>
        A stronger way starts with ten recent recorded calls, two from each of five reps. Listen for one thing: the moment the deal goes soft.
        Write that moment down as a behavior, such as “offers a discount before the buyer asks” or “ends without a dated next step.” Then
        shortlist only the kind of program built to fix that behavior.
      </p>
      <GapFinder />
      <p>
        Two answers mean you should not buy training yet. <ExtLink href={SRC.revenueflow}>Revenueflow’s September 2026 guide</ExtLink> puts
        them plainly: a team whose method has decayed needs weekly coaching on real calls, not the method taught again, and a team whose list
        or offer is weak should buy no training at all. If reps can do the behavior in practice but do not do it on calls, the gap is usually
        tools, process or management, which is the line our guide to{' '}
        <Link href="/blog/sales-enablement-vs-sales-training" className={LINK}>
          sales enablement vs sales training
        </Link>{' '}
        draws with two simple counts.
      </p>
    </Section>
  )
}

export function KindsSection() {
  return (
    <Section id="kinds" title="What sales training programs for companies actually sell">
      <p>
        Lists of the best sales training programs mix very different products on one page. It helps to sort them by what you are paying for.
        These are the six kinds you will meet, with examples that publish a price where one exists.
      </p>
      <DataTable
        columns={['Kind of program', 'Examples', 'What you get', 'Published price']}
        rows={[
          ['Methodology house', 'Sandler, Challenger (Richardson), Korn Ferry', 'A shared deal language and trainers to install it', 'Not published'],
          ['Curriculum firm', 'RAIN Group, Richardson, Corporate Visions', 'Modules assembled for your team', 'Quoted; RAIN’s self-paced program is $199 a month'],
          ['Specialist skills course', 'MEDDIC Academy, Sales Gravy, The Black Swan Group', 'One skill, often self-paced', '$297 full MEDDPICC course; Sales Gravy team hub $899 per user a year'],
          ['Seat on an open course', 'Winning by Design, Integrity Solutions', 'A place in a public cohort with other companies', '$1,500 to $2,500 per person; $1,950 per person'],
          ['Private onsite', 'ASLAN, JB Sales', 'A trainer for your team only', 'ASLAN two-day $15,000 to $27,500; JB Sales teams $7,500 to $50,000'],
          ['Free catalogue', 'HubSpot Academy', 'Fundamentals and a certificate', 'Free'],
        ]}
        note="Prices from Kayvon Kay’s comparison of 23 programs (vendor prices as of July 2026); HubSpot from Durham Lane (October 2026). Not published means the provider quotes on request."
      />
      <p>
        <ExtLink href={SRC.kayvon}>Kayvon Kay’s comparison of 23 programs</ExtLink> found that 13 publish real pricing, from $195 per seat to
        $50,000 for a dedicated team engagement, and 9 publish none. His sharper finding is that price transparency runs inversely to company
        size: the small specialists publish ladders, the enterprise names quote. <ExtLink href={SRC.durhamLane}>Durham Lane’s October 2026
        list</ExtLink> adds the free end: HubSpot Academy’s Inbound Sales Certification. If you need the full cost picture, including the rep hours
        that never show up on an invoice, our guide to{' '}
        <Link href="/blog/how-much-does-sales-training-cost" className={LINK}>
          how much sales training costs
        </Link>{' '}
        builds a year-one budget.
      </p>
    </Section>
  )
}

export function ShapeSection() {
  return (
    <Section id="shape" title="Match the program’s shape to your team size">
      <p>
        Fit is mostly about shape, not quality. Some programs are sold per seat, some per cohort of up to twenty, and some only to
        organizations with fifty or more reps. A good program in the wrong shape is either overpriced or simply unavailable to you.
      </p>
      <TeamShapeFit />
      <p>
        Two examples from the published prices make the point. A seat on Winning by Design’s open course costs $1,500 to $2,500, and a
        private course starts at $30,000, so somewhere between 12 and 20 reps the private option stops costing more. At the other end, a
        private two-day onsite from ASLAN at $15,000 for up to 20 people costs $3,000 a rep for a team of five, more than an open seat. And
        Imparta’s smallest pilot, per Kayvon Kay, is 50 to 200 users, which rules it out for most teams reading this.
      </p>
      <p>
        If you have fewer than twenty reps, start with per-seat programs and spend what you save on practice and coaching time. If you have
        several hundred, the enterprise providers’ depth is real, and so is their proposal cycle.
      </p>
    </Section>
  )
}

export function AfterSection() {
  return (
    <Section id="after" title="Ask what happens in the 90 days after the first session">
      <p>
        Here is the number from the top of this page again. In{' '}
        <ExtLink href={SRC.pitchmonster}>PitchMonster’s directory of 51 programs</ExtLink>, checked against provider sites on 15 December
        2026, 32 include live role-play, 28 offer a certificate, and only 4 have reinforcement built in. Most programs sell an event. Calls
        change in the weeks after it, when reps try the new behavior on real buyers and someone notices whether they did.
      </p>
      <p>
        Survey data points the same way. In a <ExtLink href={SRC.rainPress}>2024 RAIN Group and Allego study</ExtLink> of 242 sales
        professionals, only 33% rated their organization’s sales training extremely or very effective. That third looked different from the
        rest in ways that have little to do with which method they chose. The coaching gap below, 55.7% against 19%, was reported by{' '}
        <ExtLink href={SRC.smm}>Sales and Marketing Management in November 2025</ExtLink>.
      </p>
      <EffectiveThird />
      <p>
        RAIN’s regression analysis named three drivers of effective training: regular mentoring and coaching, using assessments to pick which
        skills to develop, and onboarding that works. Assessments alone carried a third of the model’s predictive power, according to{' '}
        <ExtLink href={SRC.rainDrivers}>RAIN’s January 2025 write-up</ExtLink>. RAIN sells sales training, and the data is self-reported, so
        read it as direction. The direction is still clear: the effective programs are the ones with coaching and practice after the classroom.
      </p>
      <p>
        So ask every finalist to show you week three and week nine, not day one. What does a rep do that week, for how long, and who checks it?
        If the answer is “that’s up to you,” price that work in, or pick a program that does it.
      </p>
    </Section>
  )
}
