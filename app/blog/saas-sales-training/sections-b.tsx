import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { RenewalCall } from './figures-renewal'

// ------------------------------------------------------------------------------
// pricing, renewal, programs, weekly plan, AI practice
// ------------------------------------------------------------------------------
export function PricingSection() {
  return (
    <Section id="pricing" title="Drill 3: the pricing call (seats, usage and annual terms)">
      <p>
        SaaS pricing calls have traps of their own. Seat-based buyers push to start small. Usage-based buyers worry about a bill they cannot
        predict. Almost everyone asks for annual pricing at the monthly rate. The model also shapes what happens after the deal: in the 2026
        Benchmarkit data summarized by <ExtLink href={SRC.aleph}>Aleph</ExtLink>, usage-based companies had a median net revenue retention of
        108%, against 98% for seat-based.
      </p>
      <p>Here is the most common one, handled two ways:</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Weak.</strong> Buyer: “Can we start with 10 seats instead of 40?” Rep: “Sure, I’ll update the quote.” The rep just shrank the
          deal and learned nothing.
        </li>
        <li>
          <strong>Stronger.</strong> Rep: “We can. Which team would start, and what result would bring the other 30 on board? If we agree on
          that now, I’ll hold today’s seat price for the rollout.” The rep traded the smaller start for a plan and a reason to grow.
        </li>
      </ul>
      <p>
        <strong>The drill.</strong> Write four buyer cards, one objection each: start small, cap the usage, annual at the monthly price, and
        procurement asking for 15% off. <strong>Pass mark:</strong> the rep asks a question before answering, and every concession is traded
        for something: term, timing, scope or a reference. For the negotiation skills underneath, see our guide to{' '}
        <Link href="/blog/negotiation-training-for-sales" className={LINK}>
          negotiation training for sales
        </Link>
        .
      </p>
    </Section>
  )
}

export function RenewalSection() {
  return (
    <Section id="renewal" title="Drill 4: the renewal call when usage is low">
      <p>
        This is the call many teams never rehearse, and the one where a reflex discount costs the most. Median gross revenue retention was 84%
        in 2025, per <ExtLink href={SRC.aleph}>Aleph’s summary of Benchmarkit’s data</ExtLink>: the typical company lost 16% of its existing
        ARR before expansion won some of it back. A lot of that loss is decided on calls like this one.
      </p>
      <RenewalCall />
      <p>
        The first take sounds polite and loses 26 seats. The second says the number first, finds the cause (a team that was never trained),
        and trades a plan for time. It does not promise 40 seats. It sets a date when the evidence will decide. If your AEs own renewals, run
        this drill with the AE and the CSM together.
      </p>
      <p>
        The expansion call is the same drill turned around. Start from a result the customer already got, then ask who else has the same
        problem. <strong>Pass mark:</strong> the rep names the result in the customer’s numbers before mentioning a new product or seat.
      </p>
    </Section>
  )
}

export function ProgramsSection() {
  return (
    <Section id="programs" title="SaaS sales training programs and what they cost">
      <p>
        These are programs that SaaS teams commonly shortlist, with the prices their own pages showed in December 2026. Team and private
        training is usually quoted. The last column answers one question: does the program go past the signature?
      </p>
      <DataTable
        columns={['Program', 'Best for', 'Published price (Dec 2026)', 'After the signature?']}
        rows={[
          [<ExtLink key="h" href={SRC.hubspot}>HubSpot Academy, Inbound Sales</ExtLink>, 'Founders and new reps', 'Free; 7 lessons, about 3 hours', 'No'],
          [<ExtLink key="m" href={SRC.meddic}>MEDDIC Academy, Full MEDDPICC</ExtLink>, 'Enterprise qualification', '$297 first year, then $97 a year', 'No'],
          [<ExtLink key="j" href={SRC.jbSales}>JB Sales PRO</ExtLink>, 'Prospecting and closing', '$497', 'No'],
          [<ExtLink key="c" href={SRC.caliber}>Caliber</ExtLink>, 'Courses by role, with AI role plays', '$997 per user a year (1 to 9 seats)', 'Yes, CSM and AM courses'],
          [<ExtLink key="s" href={SRC.salesHoodPricing}>SalesHood</ExtLink>, 'A platform with a 22-lesson SaaS course', '$45 to $85 per user a month', 'Course ends at close'],
          [<ExtLink key="w" href={SRC.wbd}>Winning by Design, Revenue Academy</ExtLink>, 'One model across sales and success', '$200 to $3,500 per person per open course', 'Yes'],
          [<ExtLink key="k" href={SRC.klozers}>Klozers, SaaS course</ExtLink>, 'Bespoke team training by role', 'Quoted', 'Yes, a customer success module'],
        ]}
        note="Winning by Design’s prices are as read on its own site by PitchMonster on 9 December 2026, because its site blocked our reader. Klozers publishes no price."
      />
      <p>
        Two things to keep in mind. Cheap and expensive programs often teach the same frameworks; the extra money buys live practice and a
        trainer who adapts to your deals, as our guide to{' '}
        <Link href="/blog/sales-training-programs-for-companies" className={LINK}>
          choosing a sales training program
        </Link>{' '}
        explains. And no program, at any price, will rehearse your renewal call with your pricing and your customers. That part you build.
      </p>
    </Section>
  )
}

export function WeeklySection() {
  return (
    <Section id="weekly" title="A weekly SaaS practice plan in 45 minutes">
      <p>Small and steady beats a two-day kickoff. This is the loop we would run with a team of five to fifty:</p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>Monday, 10 minutes.</strong> Each manager picks one moment per role from last week’s calls: the one that went soft most
          often.
        </li>
        <li>
          <strong>Tuesday to Thursday.</strong> Each rep does three practice rounds of that moment, five to eight minutes each, against a peer
          or an AI buyer, and keeps the best recording.
        </li>
        <li>
          <strong>Friday, 15 minutes.</strong> The manager scores one recording per rep against the pass mark and names one change.
        </li>
        <li>
          <strong>Next Monday.</strong> If most reps passed, move to the next moment. If not, repeat with a harder buyer card.
        </li>
      </ol>
      <p>
        Rotate through the four drills over a month and add the expansion call in month two. Keep the buyer cards in one shared document, so
        a new hire in month three practices the same moments your best rep learned on real calls.
      </p>
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice-tools" title="Where AI practice fits">
      <Disclosure />
      <p>
        The weekly plan needs someone to play the buyer, and peers make uneven buyers: too easy on friends, too hard on new hires. AI
        roleplay tools fill that seat. The buyer card becomes a scenario, the pass mark becomes the rubric, and a rep can practice the night
        before a renewal instead of waiting for a manager’s calendar.
      </p>
      <p>
        Tough Tongue AI is one option: you build scenarios from your own calls and score attempts against your rubric, with 25 free minutes
        and team plans from $299 a month for 15 seats, per its <ExtLink href={SRC.ttai}>pricing page</ExtLink> in December 2026. SalesHood and
        Caliber, in the table above, also bundle AI role play into their courses. Whichever you use, keep the manager in the loop. An AI buyer
        is good at repetitions; a manager still knows which renewal is really at risk.
      </p>
    </Section>
  )
}
