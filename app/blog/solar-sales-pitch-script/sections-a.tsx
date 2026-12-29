import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { DoorBranches } from './figures-door'
import { PhoneOpener } from './figures-phone'

// ------------------------------------------------------------------------------
// the four moments, the door, the phone
// ------------------------------------------------------------------------------
export function FourMomentsSection() {
  return (
    <Section id="four-moments" title="The four moments of a solar pitch">
      <p>
        Most solar scripts online are one long monologue. In real life the pitch is four short conversations, often with
        different people on your side, and each one has a single job. If the door tries to close the sale, it fails. If
        the kitchen table skips the cancellation talk, the sale can unwind in three days, or turn into a complaint.
      </p>
      <DataTable
        columns={['Moment', 'Goal', 'Length', 'Must say', 'Pass mark']}
        rows={[
          ['Door', 'A bill and a time with every owner', 'Under 1 minute', 'Private company, not the utility', 'A booked slot, or a kind exit'],
          ['Phone', 'Confirm the appointment', '10 to 15 minutes', 'Seller, that it is a sales call, product', 'All three in the first breath'],
          ['Kitchen table', 'A decision with real numbers', 'About an hour', 'The price with no federal credit in it', 'The owner repeats the price back'],
          ['Signature', 'A contract they understand', '10 minutes', 'The cancellation deadline, out loud', 'The owner knows the date'],
          ['Follow-up', 'Questions answered, no pressure', '5 minutes', 'The deadline, again', 'No new urgency added'],
        ]}
        note="Lengths and pass marks are our recommendations for training, not rules. The must-say lines come from the IRS, FTC and California sources cited below."
      />
      <p>
        The rest of this guide gives each moment word for word. The company, BrightRoof Solar, and the rep, Sam, are made
        up. Change the names, keep the order. For reading the bill line by line and the five objections that come up at the
        table, see our{' '}
        <Link href="/blog/solar-sales-training" className={LINK}>
          solar sales training
        </Link>{' '}
        guide. This page is the script itself.
      </p>
    </Section>
  )
}

export function DoorSection() {
  return (
    <Section id="door" title="What do you say at the door when selling solar?">
      <p>
        The door has one job: get a year of bills and a time when every owner is home. It is not the place for savings
        figures or a payback period. Here is the full opener, then the five replies you will hear most, with where each
        should end.
      </p>
      <DoorBranches />
      <p>
        Three lines in the opener do the work. “A private solar company, not the utility” matters because the FTC’s{' '}
        <ExtLink href={SRC.ftcScams}>solar scam alert</ExtLink> tells homeowners that scammers claim to be with the
        government or the utility, so a real rep should rule that out before being asked. The ownership question saves you from pitching renters. The bill question is the only
        number you need on the porch, and it is one they can answer without committing to anything.
      </p>
      <p>
        Then the ask, said slowly: <em>“I can’t tell you if solar is worth it from the porch. With a year of bills, I’ll show
        you two numbers: what you pay now and what solar would cost, with no tax credit in it, because the homeowner credit
        is gone. Thursday at 6 or Saturday at 10, with everyone who decides?”</em>
      </p>
      <p>
        That last sentence is where 2026 scripts split. Page one of the search results still includes door guides, such as{' '}
        <ExtLink href={SRC.knockRoute}>KnockRoute’s (February 2026)</ExtLink>, that script the 30% federal credit as a
        benefit. The <ExtLink href={SRC.irs}>IRS</ExtLink> says the Residential Clean Energy Credit is not available for
        property placed in service after December 31, 2025, and the date that counts is when the system is installed. A
        rep who says “30%” on a porch in 2026 has made the first false claim of the sale.
      </p>
    </Section>
  )
}

export function PhoneSection() {
  return (
    <Section id="phone" title="The solar sales call script: what the first sentence must say">
      <p>
        Most solar appointments are confirmed, or set from a web lead, by phone. A sales call to a home is telemarketing,
        and the FTC’s <ExtLink href={SRC.tsr}>Telemarketing Sales Rule</ExtLink> says what has to come first. The seller
        must disclose, promptly and clearly, three things: who the seller is, that the purpose of the call is to sell, and
        what is being sold. The friendly “energy savings in your area” opener fails all three.
      </p>
      <PhoneOpener />
      <p>The rest of the call, once Maria says now is fine:</p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>Agenda.</strong> “I’ll ask four questions to see if your home fits. If it does, we book a visit. If it
          doesn’t, I’ll tell you.”
        </li>
        <li>
          <strong>Four questions.</strong> Do you own the home, and how long do you plan to stay? Roughly what is the bill
          in summer and winter? How old is the roof, and how much shade does it get? Who else would decide?
        </li>
        <li>
          <strong>The booking.</strong> “Can you have a year of bills handy? I’ll need about an hour with everyone who
          decides. Thursday at 6 or Saturday at 10?”
        </li>
        <li>
          <strong>The confirmation.</strong> Read back the date, the address and who will be there, then send it in writing.
        </li>
      </ol>
      <p>Three rules shape when and whom you call:</p>
      <DataTable
        columns={['Rule', 'What it means on the phone', 'Source']}
        rows={[
          ['Calling hours', 'Only between 8:00 a.m. and 9:00 p.m. at the homeowner’s location, unless they agreed to another time', '16 CFR 310.4(c)'],
          ['Do Not Call Registry', 'A registered number needs the person’s written permission or an established business relationship', '16 CFR 310.4(b)'],
          ['Established relationship', 'A purchase in the last 540 days, or an inquiry or application in the last 90 days', '16 CFR 310.2'],
          ['Company do-not-call', 'If they ask you to stop calling, stop, even inside the 90 days', '16 CFR 310.4(b)'],
        ]}
        note="The federal rule is a floor: the rule itself points to the TCPA and FCC call rules, so check those and your state’s rules too. Read December 2026; not legal advice."
      />
      <p>
        The 90-day window matters for solar because leads go cold slowly. A homeowner who asked for a quote in August and is
        on the registry should not get a sales call in December unless they gave written permission. See the{' '}
        <ExtLink href={SRC.tsrDefs}>definition of an established business relationship</ExtLink>.
      </p>
    </Section>
  )
}
