import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { InHouseGates } from './figures-gates'
import { InterviewAnswers } from './figures-interview'

// ------------------------------------------------------------------------------
// worth it, certify your own team, which one to take
// ------------------------------------------------------------------------------
export function WorthItSection() {
  return (
    <Section id="worth-it" title="Are sales certifications worth it?">
      <p>
        For getting hired, less than the providers suggest. The{' '}
        <ExtLink href={SRC.bls}>Bureau of Labor Statistics</ExtLink> says certification is not required for
        wholesale and manufacturing sales reps, and that some choose to earn one. Quota history usually beats
        a badge. But people at the start of a career have no quota history, and there a certificate does one useful
        thing: it starts a conversation.
      </p>
      <p>What happens next depends on the answer, not the issuer.</p>
      <InterviewAnswers />
      <p>
        The second candidate used a free three-hour course as the reason to practice, then offered to prove it on
        the spot. If you take only one idea from this page, take that one: for every hour of lessons, spend an hour
        saying the new words out loud. Our guide to the{' '}
        <Link href="/blog/sales-role-play-interview" className={LINK}>
          sales role play interview
        </Link>{' '}
        shows what that test usually looks like.
      </p>
    </Section>
  )
}

export function InHouseSection() {
  return (
    <Section id="in-house" title="For managers: certify your own team">
      <p>
        If you run a team, you may not need an outside certificate at all. What you want to know is whether a rep
        is ready for a specific call, such as a first discovery or a renewal with a price increase. You can test
        that directly.
      </p>
      <InHouseGates />
      <p>
        A weak in-house program is a slide deck with a quiz, and everyone passes. A stronger one has a gate that
        someone fails. Choose one call type, agree on five things a rep must do on it, and make all five required.
        An average lets a charming rep pass while skipping the pricing rule. When somebody fails, send them back to
        practice that one move, then change the buyer’s story so they cannot memorize the answers.
      </p>
      <Disclosure />
      <p>
        Gate two is the one managers struggle to staff, because every attempt needs somebody to play the buyer.{' '}
        <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> can play that buyer and score the five moves, so reps
        retake the role play without booking a manager. The Business plan is $299 a month for 15 seats and 2,990
        pooled minutes (December 2026). Keep a person on gate three. Software can check that a rep said the right
        things. A manager should decide if they are ready for a customer. The managers who run these gates can be
        certified the same way; our guide to{' '}
        <Link href="/blog/sales-coaching-certification" className={LINK}>
          sales coaching certification
        </Link>{' '}
        shows how.
      </p>
    </Section>
  )
}

export function WhichOneSection() {
  return (
    <Section id="which-one" title="Which sales certification should you take?">
      <DataTable
        columns={['If you are', 'Take first', 'Consider next', 'Probably skip']}
        rows={[
          ['Looking for a first sales job', 'HubSpot Inbound Sales (free)', 'Salesforce Sales Foundations ($75)', 'Anything over $500'],
          ['An SDR or inside rep', 'The method your company already uses', 'Factor 8 ($799), if your employer pays', 'A general association title'],
          ['An account executive in SaaS', 'MEDDPICC ($297), if your team qualifies with it', 'Winning by Design ($1,500)', 'Beginner certificates'],
          ['An independent or manufacturers’ rep', 'IPA CPSC ($2,495)', 'SMEI SCPS (from $1,139)', 'Vendor software badges'],
          ['A sales manager', 'An in-house certification for one call type', <span key="c">A university certificate such as <ExtLink href={SRC.ecornell}>eCornell’s Sales Growth</ExtLink> ($3,900)</span>, 'Paying to certify everyone at once'],
        ]}
        note="Our opinion, based on the published formats above. Pharmaceutical, insurance and real estate sales have their own licenses and credentials."
      />
      <p>
        Before you pay for any of them, ask four questions. Who marks the exam? What share of people pass? What
        does it cost to keep? And can I talk to someone who hired a person because of it? A provider with good
        answers will have them ready.
      </p>
    </Section>
  )
}
