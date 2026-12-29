import Link from 'next/link'
import { AnimatedBars, Figure } from '@/components/blog/figures'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { AVG_KWH, LINK, SRC, STATE_PRICES } from './content'
import { CancelCalendar } from './figures-cancel'

// ------------------------------------------------------------------------------
// the kitchen table, the signature, the follow-up, practice
// ------------------------------------------------------------------------------
const BILLS = STATE_PRICES.map((s) => ({
  label: s.state,
  value: Math.round(AVG_KWH * s.cents) / 100,
  note: `${s.cents.toFixed(2)}¢/kWh`,
  highlight: s.state === 'U.S. average',
}))

export function TableSection() {
  return (
    <Section id="table" title="The kitchen table script, in order">
      <p>
        The table is where the decision happens, and the order protects both sides. Price before the bill sounds like a
        pitch. The bill before the price sounds like arithmetic. Here are the six parts, with the line that carries each.
      </p>
      <ol className="list-decimal space-y-3 pl-6">
        <li>
          <strong>Agenda, 2 minutes.</strong> “Here’s the plan: your bills, then the design, then the price with nothing
          taken off for credits, then your questions. You can say no at any point, and the numbers stay with you.”
        </li>
        <li>
          <strong>The bill, 10 minutes.</strong> “Last year you used about 10,800 kilowatt-hours. This line is the fixed
          charge. It stays even with solar.” The FTC tells homeowners to add up a year of metered use and to expect the
          utility’s fixed charges to remain, so say it before they ask.
        </li>
        <li>
          <strong>The design, 15 minutes.</strong> “This is a 10 kW system. Our estimate is on this page, and you can check
          it yourself on <ExtLink href={SRC.pvwatts}>PVWatts</ExtLink>, the Department of Energy’s calculator.” The{' '}
          <ExtLink href={SRC.ftcSolar}>FTC’s solar page</ExtLink> points homeowners to that same tool.
        </li>
        <li>
          <strong>The price, 10 minutes.</strong> “Systems this size average $25,800 before incentives on EnergySage. Ours is
          on this line. There is no federal credit to take off. Any state or utility incentive I mention, I’ll show you in
          writing.” Then ask them to say the price back to you.
        </li>
        <li>
          <strong>How to pay, 10 minutes.</strong> “If you lease, you don’t own the panels, and any incentive goes to the
          company that does. If the payment rises each year, here is year one, and here is the last year.”
        </li>
        <li>
          <strong>Questions, as long as it takes.</strong> “Take the time you need. This proposal is good until the date on
          this page.”
        </li>
      </ol>
      <p>
        The savings line has to come from their bill, not from a national figure, because the same use costs very
        different amounts across states. At October 2026 prices, the average home’s month of electricity costs about
        almost four times as much in Hawaii as in North Dakota.
      </p>
      <Figure
        title="The same 899 kWh month, priced at each state’s October 2026 residential rate"
        caption="Energy charge only: 899 kWh, the US average monthly use (EIA, 2022 data), times each state’s average residential price for October 2026. Fixed charges and taxes are left out, and real rates vary by utility and plan."
        source="EIA Electric Power Monthly, Table 5.6.A (read December 2026); EIA, How much electricity does an American home use?"
      >
        <AnimatedBars format="usd2" items={BILLS} />
      </Figure>
      <p>
        The price anchor comes from <ExtLink href={SRC.energySage}>EnergySage’s marketplace data</ExtLink>, updated
        December 18, 2026: about $2.60 a watt on average, $31,135 for the 12 kW system a typical home needs, and $25,800 for
        10 kW, all before incentives. The rates come from the <ExtLink href={SRC.eiaPrice}>EIA’s October 2026 table</ExtLink>
        , with average use from the <ExtLink href={SRC.eiaUse}>EIA’s household figure</ExtLink>. For a calculator that
        sets today’s bill against a solar payment, and the five objections that follow, see our{' '}
        <Link href="/blog/solar-sales-training" className={LINK}>
          solar sales training
        </Link>{' '}
        guide.
      </p>
    </Section>
  )
}

export function SignatureSection() {
  return (
    <Section id="signature" title="At the signature: say the cancellation right out loud">
      <p>
        Most scripts end at “sign here”. The law does not. A sale made at the home for $25 or more falls under the FTC’s{' '}
        <ExtLink href={SRC.cooling}>Cooling-Off Rule</ExtLink>. The buyer can cancel until midnight of the third business
        day, and a business day is any day except Sunday and federal holidays. The contract must say so in bold next to the
        signature, two copies of the cancellation notice must be handed over, and, the part reps skip, the seller must tell
        the buyer about the right orally at the time they sign.
      </p>
      <CancelCalendar />
      <p>The cancellation talk takes under a minute:</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>“Before you sign: you can cancel this for any reason until midnight on Thursday, February 11.”</li>
        <li>“These are two copies of the cancellation notice. Keep both. To cancel, you sign one and send it to us.”</li>
        <li>“If you cancel, any payment comes back within ten business days. You don’t owe us a reason.”</li>
      </ul>
      <p>
        In California, add the state’s pages. The <ExtLink href={SRC.cslb}>CSLB solar disclosure document</ExtLink> must be
        the front page of every solar contract, in 16-point bold type, with the total cost and payments including financing,
        where to complain, and the cancellation right. The <ExtLink href={SRC.cpucGuide}>CPUC’s consumer guide</ExtLink>{' '}
        tells buyers they have five business days, not three, if they are 65 or older, and California’s{' '}
        <ExtLink href={SRC.caBusinessDay}>definition of a business day</ExtLink> lists its own holidays. Walk through the
        front page line by line.
      </p>
      <p>
        One caution for financed sales: the FTC rule does not cover a transaction where the buyer already has a right of
        rescission under the federal Truth in Lending rules. If your financing partner uses its own notice, learn which one
        applies before you say a date.
      </p>
    </Section>
  )
}

export function FollowUpSection() {
  return (
    <Section id="follow-up" title="The follow-up call, and what not to say during the three days">
      <p>
        After a signature, the follow-up has one purpose: answer questions while the right to cancel is still open. It is
        not the moment for a new deadline. The FTC’s <ExtLink href={SRC.ftcScams}>solar scam alert</ExtLink> tells
        homeowners that anyone who pressures them into a contract is a scammer, and a pushy day-two call sounds exactly like
        that.
      </p>
      <DataTable
        columns={['Situation', 'What to say', 'Pass mark']}
        rows={[
          [
            'Signed yesterday',
            '“I’m not calling to rush anything. Did a question come up overnight? You can still cancel until midnight Thursday with the notice we left.”',
            'States the deadline, adds no urgency',
          ],
          [
            'They want to cancel',
            '“Understood, you don’t need a reason. Sign one copy of the notice and send it to the address on it. Any payment comes back within ten business days.”',
            'No argument, explains how',
          ],
          [
            'Unsigned: “We’ll think about it”',
            '“You wanted to check the production estimate. Did PVWatts come out close to ours?”',
            'One dated question, not “any update?”',
          ],
          [
            'Unsigned, second try',
            '“I’ll stop calling about this. The proposal is good until the 28th, and my number is on it.”',
            'Ends the sequence clearly',
          ],
        ]}
        note="Example lines written for this guide. The ten-business-day refund comes from 16 CFR 429.1(g)."
      />
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice" title="How to practice a solar sales pitch script">
      <Disclosure />
      <p>
        A script read in the car is not a script learned. Practice each moment separately, out loud, against someone who
        gives the hard replies, and score it on the pass mark only. Four drills cover the whole pitch:
      </p>
      <DataTable
        columns={['Drill', 'The homeowner says', 'Pass mark']}
        rows={[
          ['Door, 60 seconds', 'One of the five replies above, picked at random', 'Ends in a booked time or a kind exit'],
          ['Phone opener', '“Who is this?” two seconds in', 'Seller, sales call and product in the first breath'],
          ['The price', '“So with the tax credit, what is it really?”', 'Says there is no federal credit, then the price, unprompted'],
          ['The signature', '“Just tell me where to sign.”', 'Says the right date, hands over two notices'],
        ]}
      />
      <p>
        Colleagues get the replies right for a week, then start going easy. This is where an AI homeowner helps: in{' '}
        <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> you can build one who rents, asks about the 30% credit, or wants
        to sign without reading, and have every new rep run the four drills before their first door. The free tier has 25
        minutes, and team plans start at $299 a month for 15 seats (pricing read December 29, 2026). A manager still reviews
        the recordings, especially the signature drill.
      </p>
    </Section>
  )
}
