import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { BuyerAgreementCheck } from './figures-agreement'
import { PriceCutGrid } from './figures-price'
import { ScoreSheet } from './figures-score'
import { ScriptBlock } from './script-block'

// ------------------------------------------------------------------------------
// commission, buyer and price scripts, scoring, practice
// ------------------------------------------------------------------------------
export function CommissionSection() {
  return (
    <Section id="commission" title="Commission objection scripts: the percent request and the buyer’s agent question">
      <p>
        Our{' '}
        <Link href="/blog/listing-presentation" className={LINK}>
          listing presentation guide
        </Link>{' '}
        covers “another agent will do it for less” at the kitchen table, with a net sheet to show the fee in dollars. These are the two
        commission questions that the 2024 settlement made more common, and both deserve a plain answer early.
      </p>
      <ScriptBlock id="one-percent" />
      <ScriptBlock id="pay-buyer-agent" />
      <p>
        Script 8 follows NAR’s <ExtLink href={SRC.narOffers}>consumer guide to offers of compensation</ExtLink>: such offers are
        optional, need the seller’s written sign-off on the amount, and cannot appear on the MLS, though flyers, signs, brokerage websites
        and social posts are allowed.
      </p>
    </Section>
  )
}

export function BuyerSection() {
  return (
    <Section id="buyer" title="Buyer call scripts: the written agreement, the lock-in and who pays">
      <p>
        Buyer objections now cluster around one document. Since August 17, 2024, agents who use an MLS need a{' '}
        <ExtLink href={SRC.narSettlement}>written agreement</ExtLink> with a buyer before touring a home, in person or on a live virtual
        tour. Most buyer pushback is one of three questions about it:
      </p>
      <BuyerAgreementCheck />
      <ScriptBlock id="why-sign" />
      <ScriptBlock id="locked-in" />
      <ScriptBlock id="pay-you" />
      <p>
        Script 11 follows NAR’s <ExtLink href={SRC.narBuyerGuide}>consumer guide</ExtLink>, which answers the out-of-pocket question
        with “not necessarily.” On changing or exiting an agreement, NAR says practices vary by state and local law, which is why script 10
        reads the clause instead of promising.
      </p>
    </Section>
  )
}

export function PriceSection() {
  return (
    <Section id="price" title="The price reduction call: when your own seller pushes back">
      <p>
        The last objection comes from your own client, a few weeks in. NAR’s 2026 profile helps here, because it gives the seller a frame
        that is not your opinion: the median home sold in four weeks, homes that sold within two weeks went for a median of 100% of the
        asking price, and the longer a home sat, the larger the discount at sale.
      </p>
      <PriceCutGrid />
      <ScriptBlock id="no-price-cut" />
      <p>
        The best time to make this call easier is the listing appointment. Agree there on a review date and a number of showings, so the
        price talk is a meeting you both put on the calendar, not bad news you bring. Our guide to{' '}
        <Link href="/blog/real-estate-sales-training" className={LINK}>
          real estate sales training
        </Link>{' '}
        has a pricing role play to rehearse it.
      </p>
    </Section>
  )
}

export function ScoringSection() {
  return (
    <Section id="scoring" title="How to score objection handling, and the must-pass lines">
      <p>
        Score the second reply, not the first. A round passes with two of three marks, with three exceptions that fail the round however
        good the rest was: telling the truth about having a buyer (script 6), saying the fee is negotiable (script 7), and reading the
        ending clause instead of promising (script 10). Before any prospecting call there is a fourth: the number cleared the Do Not Call
        check.
      </p>
      <ScoreSheet />
      <p>
        The jump from the first try to the second is the point. In the example sheet, the misses come from two habits: answering
        before asking, and arguing with the push. Our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          sales role play rubric
        </Link>{' '}
        explains why must-pass marks sit apart from the rest of the score.
      </p>
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice" title="How to practice real estate objection handling">
      <Disclosure />
      <p>
        Work in pairs, ten minutes a day, two scripts at a time. The partner playing the owner reads “usually behind it” and the second
        push privately, and uses the push only if the first reply earns it. Run each script twice, score both tries, and record the second.
        For warm-up drills that fit before a calling block, see our guide to{' '}
        <Link href="/blog/cold-call-practice" className={LINK}>
          cold call practice
        </Link>
        .
      </p>
      <p>
        When no partner is free, an AI owner can take the part. In <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> you can turn any
        script above into a practice call: the AI plays the expired owner or the wary buyer, holds the second push, and scores the run
        against your pass marks. Plans start at $20 a month for 150 minutes, with 25 free minutes to try (pricing page, December 2026).
      </p>
    </Section>
  )
}
