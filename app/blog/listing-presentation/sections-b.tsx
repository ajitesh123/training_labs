import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { NetSheet } from './figures-net'
import { RehearsalCard, TableObjections } from './figures-talk'

// ------------------------------------------------------------------------------
// terms and the net sheet, objections, the checklist, practice
// ------------------------------------------------------------------------------
export function TermsSection() {
  return (
    <Section id="terms" title="Commission, buyer’s agent pay and private listings: what you now have to say">
      <p>
        Three rules changed what belongs in the terms part of a listing presentation. All three are on paper already. The difference is
        whether the seller hears them from you, calmly, or finds them in the fine print.
      </p>
      <ul className="list-disc space-y-3 pl-6">
        <li>
          <strong>Commissions are negotiable, in writing.</strong> Since August 17, 2024, NAR’s practice changes require REALTORS® and MLS
          participants to state in conspicuous language that broker commissions are not set by law and are fully negotiable. It goes in the
          listing agreement, or in a separate disclosure when the agreement is a government form (
          <ExtLink href={SRC.narSettlementFaq}>NAR settlement FAQs</ExtLink>).
        </li>
        <li>
          <strong>Paying a buyer’s agent is the seller’s decision.</strong> The listing broker must disclose and get the seller’s approval
          for any payment or offer of payment to an agent acting for buyers, in writing and in advance, with the amount or rate. Those offers
          can no longer appear on the MLS, though sellers can still offer buyer concessions there, such as help with closing costs.
        </li>
        <li>
          <strong>Private listings need a signed form.</strong> Under NAR’s{' '}
          <ExtLink href={SRC.narMlos}>Multiple Listing Options for Sellers</ExtLink> policy (March 2025), a seller can choose an office
          exclusive or a delayed marketing listing. The broker needs the seller’s signed certification that they understand the exposure
          they are giving up. The delay period is set by each local MLS.
        </li>
      </ul>
      <p>
        The easiest way to talk about the fee is next to the price, as money the seller keeps or does not. That is what a net sheet is for.
        Try your own numbers:
      </p>
      <NetSheet />
      <p>
        Two facts from NAR’s survey keep this in proportion. Only 4% of sellers said the commission was what decided their choice of agent.
        But among the 5% who sold without one, 37% said avoiding the fee was the main reason (
        <ExtLink href={SRC.narNews}>NAR, November 2026</ExtLink>). The fee matters a great deal to a few sellers and a little to most. Say it
        early, show it in dollars, and let the seller decide how much weight it carries.
      </p>
    </Section>
  )
}

export function ObjectionsSection() {
  return (
    <Section id="objections" title="Listing appointment objections, and what to put on the table">
      <p>
        Most objections at a listing appointment are about price, the fee, timing or privacy. The reflex replies all share one flaw: they
        give an opinion where the seller wanted evidence. A stronger reply asks one question, then puts a paper down.
      </p>
      <TableObjections />
      <p>
        The private listing question is the newest of the five. Saying yes is allowed. Saying yes without the disclosure is the
        mistake. For the commission question across other kinds of agent conversations, see our guide to{' '}
        <Link href="/blog/real-estate-sales-training" className={LINK}>
          real estate sales training
        </Link>
        , and for the general move of asking before answering, our guide to{' '}
        <Link href="/blog/objection-handling-techniques" className={LINK}>
          objection handling techniques
        </Link>
        . For expired listing, FSBO and buyer calls, with the second push and pass marks, see our{' '}
        <Link href="/blog/real-estate-objection-handling-scripts" className={LINK}>
          real estate objection handling scripts
        </Link>
        .
      </p>
    </Section>
  )
}

export function ChecklistSection() {
  return (
    <Section id="checklist" title="Listing presentation template: what to bring">
      <p>Whatever your slides look like, bring these, printed or on a tablet the seller can hold:</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>Your notes from the first call, so the tour questions build on what they already told you.</li>
        <li>Three to six comparable sales, plus the homes now competing for the same buyers, and a price range rather than one number.</li>
        <li>A net sheet at the low, middle and top of the range, with your fee and the other costs as lines, not footnotes.</li>
        <li>A one-page marketing plan that says what happens in week one, and when you will review the price.</li>
        <li>The listing agreement, filled in, with the negotiable-commission statement where the seller can see it.</li>
        <li>Your brokerage’s form for approving any payment to a buyer’s agent, and your MLS’s exempt listing disclosure.</li>
        <li>Two or three reviews from sellers nearby, and nothing about awards the seller did not ask about.</li>
        <li>Your calendar, open, for the next step.</li>
      </ul>
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice" title="How to practice a listing presentation">
      <Disclosure />
      <p>
        Agents rehearse the slides and improvise the conversation, which is backwards. Rehearse the parts where a seller pushes back, in
        short rounds, with a partner playing a seller who already has a number in mind:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>The tour questions only, ten minutes. Pass when you can read the goals back in the seller’s words.</li>
        <li>The price talk with a seller who heard a higher number from someone else.</li>
        <li>The terms with a fee push and a request to keep the listing off the internet.</li>
        <li>The full 45 minutes, once the parts hold up under pressure.</li>
      </ol>
      <p>
        Score each round the same way, and keep the must-pass items separate. Missing one fails the round, however smooth the rest was. Our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          sales role play rubric
        </Link>{' '}
        explains why that split matters.
      </p>
      <RehearsalCard />
      <p>
        Finding a partner who will play a difficult seller every week is the hard part. A colleague or your broker is ideal for the full run.
        For the short rounds, an AI seller in <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> can be set up from your own comps and fee
        policy to push on price, the fee and a private listing, and score you against the card; plans start at $20 a month after 25 free
        minutes (pricing page, December 2026). Record every round and review one moment, not the hour.
      </p>
    </Section>
  )
}
