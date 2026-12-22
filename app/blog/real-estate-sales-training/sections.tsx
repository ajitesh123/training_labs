import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { SRC } from './content'
import { ProgramCostFigure, ReferralFigure } from './figures-market'
import { PracticePlanFigure } from './figures-practice'
import { BuyerAgreementFigure, CommissionReplyFigure } from './figures-talk'

const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// ------------------------------------------------------------------------------
// license, where the business comes from, the buyer agreement
// ------------------------------------------------------------------------------
export function LicenseSection() {
  return (
    <Section id="license-vs-sales" title="What the license teaches, and what it leaves out">
      <p>
        Every agent starts with a license. The{' '}
        <ExtLink href={SRC.blsOoh}>Bureau of Labor Statistics</ExtLink> notes that every state requires
        one, counts about 530,600 real estate broker and sales agent jobs in 2025, and puts the median
        annual wage for sales agents at $52,830 in May 2025. It expects about 40,400 openings a year
        through 2035, mostly to replace people who leave the field. Most agents are self-employed.
      </p>
      <p>
        Pre-licensing is a course in law and practice that ends in an exam. In Maryland, for example,{' '}
        <ExtLink href={SRC.carroll}>Carroll Community College</ExtLink> lists its 60-hour salesperson
        course at $935: real property, contracts, agency, financing, license law and ethics. Nothing on
        the exam asks a new agent to sit across from a nervous first-time buyer and explain, in two
        sentences, what they will be paid and why.
      </p>
      <p>
        That gap matters more in real estate than in most sales jobs, because nobody else fills it. As{' '}
        <ExtLink href={SRC.bestSales}>Best Sales Training</ExtLink> puts it, the agent usually buys
        their own training out of their own commission. A weak first year looks like this: a license, a
        brokerage orientation, a CRM login and a list of leads. A stronger one adds short, scored practice
        on six conversations before the agent spends a single lead on them.
      </p>
    </Section>
  )
}

export function ConversationsSection() {
  return (
    <Section id="conversations" title="Where an agent’s business actually comes from">
      <p>
        Real estate is a referral business, and the National Association of REALTORS data shows how
        much. In its{' '}
        <ExtLink href={SRC.narNews}>2025 Profile of Home Buyers and Sellers</ExtLink>, 88 percent of
        buyers bought through an agent and 91 percent of sellers used one, matching the highest share on
        record. The{' '}
        <ExtLink href={SRC.narProfile}>full report</ExtLink> shows how those buyers chose:
      </p>
      <ReferralFigure />
      <p>
        Two numbers stand out. Forty-three percent of buyers found their agent through a friend,
        neighbor or relative, and another 15 percent went back to an agent they had used before. And 74
        percent interviewed only one agent. Put together, most of an agent’s income depends on two
        conversations: the call that keeps them in touch with people who refer, and the first meeting,
        which is usually the only interview they get.
      </p>
      <p>
        Neither conversation is about scripts in the old cold-calling sense. A sphere call that sounds
        like a pitch gets ignored. One that remembers the client’s kitchen renovation and asks how the
        neighborhood is changing gets a referral a year later. That is a skill, and like any skill it
        improves with repetition and feedback, not with another video.
      </p>
    </Section>
  )
}

export function AgreementSection() {
  return (
    <Section id="buyer-agreement" title="The conversation that changed in August 2024">
      <p>
        Since August 17, 2024, the NAR settlement practice changes require MLS participants working
        with a buyer to sign a written agreement with that buyer before touring a home, in person or by
        live video. Per{' '}
        <ExtLink href={SRC.narAgreements}>NAR’s Written Buyer Agreements 101</ExtLink>, the agreement
        must state the agent’s compensation as an amount or rate that is not open-ended, say the agent
        cannot receive more than that from any source, and say in conspicuous language that commissions
        are not set by law and are fully negotiable. NAR’s{' '}
        <ExtLink href={SRC.narConsumers}>consumer guide</ExtLink> adds that no agreement is needed just
        to talk to an agent at an open house.
      </p>
      <p>
        The form is the easy part; your broker has one. The hard part is the conversation, because it
        now happens early, before the buyer has seen a single house with you, and it puts your fee on the
        table in the first meeting. Agents who rush it lose trust. Agents who practice it win clients who
        know exactly what they hired.
      </p>
      <BuyerAgreementFigure />
      <p>
        The weak version may come with a perfectly compliant form, but it skips every part that
        makes a buyer comfortable signing. The stronger one takes about forty seconds longer. It names the service, says
        the fee as a number, explains what happens if a seller offers to pay, and invites the question
        rather than dodging it. That last line is the one new agents find hardest to say out loud, which
        is exactly why it belongs in a role play.
      </p>
    </Section>
  )
}

// ------------------------------------------------------------------------------
// programs, commission question, role plays, practice plan
// ------------------------------------------------------------------------------
export function ProgramsSection() {
  return (
    <Section id="programs" title="Real estate sales training programs and what they cost">
      <p>
        The big names in agent training are coaching companies, and more of them publish prices than in
        corporate sales training. These are the published prices as of November 2026:
      </p>
      <DataTable
        columns={['Program', 'Published price', 'What you get']}
        rows={[
          [<ExtLink key="t" href={SRC.tomFerry}>Tom Ferry</ExtLink>, 'Pivot $99/mo; Core $749/mo; Elite $1,299/mo; 7% off billed annually', 'Weekly group training on Pivot; 24 or 48 private coaching sessions a year on Core or Elite'],
          [<ExtLink key="s" href={SRC.sellIt}>Sell It (Ryan Serhant)</ExtLink>, 'Starter free; Membership $24.92/mo; PRO Coaching $1,500/mo', 'Courses, workshops and scripts; weekly one-to-one coaching on PRO'],
          [<ExtLink key="m" href={SRC.mikeFerry}>Mike Ferry Organization (MFO Academy)</ExtLink>, '$200 to $595/mo with 3-month commitments; Listing Presentation $700 once', 'Coach-led online courses: prospecting, new agent, listing presentation, scripts'],
          [<ExtLink key="b" href={SRC.buffini}>Buffini & Company</ExtLink>, '100 Days to Greatness lists at $495 plus shipping and tax', 'New-agent program built on working by referral'],
          [<ExtLink key="n" href={SRC.ninja}>Ninja Selling</ExtLink>, 'Ninja You $19.99/mo or $199.99/yr; Installation class $1,195', 'Relationship-first system; video library, plus an in-person class'],
        ]}
        note="Ninja Selling prices via Jamil Academy (August and September 2026); all others from each vendor’s own page. Brokerage training varies by office, so ask what yours includes before buying anything."
      />
      <ProgramCostFigure />
      <p>
        The split in the figure is the useful one. Courses, memberships and group programs sell content
        and a community: frameworks, scripts and examples, for a few hundred dollars a year. One-to-one
        coaching sells a person who holds you to a plan, which is why a year of it costs $9,000 to
        $18,000. Neither one, on its own, gives you many repetitions of the hard conversations. Tom Ferry
        Core includes 24 private sessions a year, about one every two weeks, and a coach has the whole
        business to cover in them, starting with what the plan page calls your lead pillars.
      </p>
      <p>
        A sensible order for a new agent is a low-cost course or brokerage program first, practice every
        week from day one, and coaching once there is enough business to coach. For the broader market,
        including corporate programs, see{' '}
        <Link href="/blog/how-much-does-sales-training-cost" className={LINK}>
          what sales training costs
        </Link>
        .
      </p>
    </Section>
  )
}

export function CommissionSection() {
  return (
    <Section id="commission" title="How to answer “Will you lower your commission?”">
      <p>
        Every listing agent hears it, sometimes with a lower quote from another agent already in hand.
        The two instinctive answers are both mistakes:
      </p>
      <CommissionReplyFigure />
      <p>
        Caving teaches the seller that your number was soft. Refusing is worse, because it is not true:
        NAR’s{' '}
        <ExtLink href={SRC.narConsumers}>own guidance</ExtLink> says compensation is fully negotiable,
        and its <ExtLink href={SRC.narMls}>MLS policy</ExtLink> requires listing agreements to say so in
        conspicuous language. The stronger reply treats the question as fair, connects the fee to specific work, and offers to
        change the scope rather than the rate. If the seller does not need professional photos or open
        houses, a lower fee for less work is an honest trade. If they want all of it, they now know why
        it costs what it does.
      </p>
      <p>
        This is a pattern, not a script, and it transfers to other objections. Our guide to{' '}
        <Link href="/blog/objection-handling-techniques" className={LINK}>
          objection handling techniques
        </Link>{' '}
        covers the same move, asking before answering, across other common pushback.
      </p>
    </Section>
  )
}

export function RolePlaysSection() {
  return (
    <Section id="role-plays" title="Six real estate role plays to run every month">
      <p>
        These are the conversations that decide whether a year goes well. For each one, the partner
        playing the client should push in a specific way, and the agent should be scored on two or three
        things, not ten.
      </p>
      <DataTable
        columns={['Role play', 'The client pushes with', 'Score the agent on']}
        rows={[
          ['Sphere call to a past client', '“We’re not moving, why are you calling?”', 'Asks about their life first; one useful local fact; asks who they know'],
          ['Buyer consultation and agreement', '“Do I really have to sign before seeing it?”', 'States the fee as a number; says it is negotiable; explains services'],
          ['Listing appointment', '“We’re interviewing two other agents.”', 'Asks what they want from the sale before presenting; clear next step'],
          ['Pricing talk', '“The house down the street sold for more.”', 'Uses the comparable sales; separates the seller’s number from the market’s'],
          ['Commission question', '“Another agent will do it for less.”', 'Asks what prompted it; ties fee to work; offers scope, not a bare discount'],
          ['Offer and counter', '“They came in low. Should we just say no?”', 'Lays out options without deciding for them; calm, specific numbers'],
        ]}
      />
      <p>
        Two notes on running them. First, use real material: your own listing presentation, your
        broker’s buyer agreement form and a comparable-sales sheet from your market. Second, record each
        attempt and listen back for one thing only. For a structured way to review a recording, see our{' '}
        <Link href="/blog/sales-coaching-techniques" className={LINK}>
          sales coaching techniques for call reviews
        </Link>
        . For the listing appointment itself, our{' '}
        <Link href="/blog/listing-presentation" className={LINK}>
          listing presentation guide
        </Link>{' '}
        covers the order, the words and the fee rules.
      </p>
    </Section>
  )
}

export function PracticePlanSection() {
  return (
    <Section id="practice-plan" title="A practice plan that fits between showings">
      <Disclosure />
      <p>
        Agents work irregular hours, which is why long training days rarely stick. Short sessions do.
        Three ten-minute role plays a week, rotating through the six conversations above, gives each
        agent 39 repetitions a quarter. That is enough for the buyer agreement and the commission answer
        to sound like the agent’s own words instead of a memorized paragraph.
      </p>
      <PracticePlanFigure />
      <p>
        The partner can be a colleague, a mentor or a broker, and that is often best for the listing
        appointment, where local judgment matters. The trouble is scheduling: two agents rarely have the
        same free ten minutes. An AI client fills that gap. In Tough Tongue AI, an agent can rehearse the
        buyer agreement with a skeptical first-time buyer or face a seller holding a lower quote, at 10 PM
        if that is when there is time, and get a score against the checklist the broker wrote. The plan
        in the figure costs $20 a month for a solo agent, or about $30 per agent on a team plan shared by
        ten. A coach or broker then reviews one recording a week instead of playing the client every time.
      </p>
    </Section>
  )
}
