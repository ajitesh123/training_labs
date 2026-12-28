import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { ThankYouMeter } from './figures-thanks'

// ------------------------------------------------------------------------------
// scripts, the introduction, thanks inside the rules, COIs, practice
// ------------------------------------------------------------------------------
export function ScriptsSection() {
  return (
    <Section id="scripts" title="Referral scripts for financial advisors, word for word">
      <p>
        The pages that rank for this search, such as <ExtLink href={SRC.capstone}>Capstone Outreach’s eleven scripts</ExtLink> and{' '}
        <ExtLink href={SRC.smartasset}>SmartAsset’s advisor guide</ExtLink>, offer good wording for the ask itself. The table
        below takes a different line: each script answers something the client said, and none asks for a list of names.
      </p>
      <DataTable
        columns={['When the client says', 'Weak reply', 'Stronger reply']}
        rows={[
          [
            '“Thank you, this finally makes sense.”',
            '“Great! Do you know anyone else who could use my help?”',
            '“I’m glad. This is the work I like most: teachers a few years from retirement, deciding what to do with a pension.”',
          ],
          [
            '“My brother is going through the same thing.”',
            '“Can you give me his number?”',
            '“That sounds stressful for him. If it would help, I’m glad to talk with him, no obligation. Shall I send you a note you can forward?”',
          ],
          [
            '“You should talk to my neighbour.”',
            '“Sure, what’s her email?”',
            '“Thank you. What’s going on for her? If it’s something I help with, I’ll send you a short note to pass on, and she can decide.”',
          ],
          [
            '“I’ve told my friends about you.”',
            '“Have any of them called?”',
            '“That means a lot. If anyone asks what I do, the short version is: I help people a few years from retirement decide what to do first.”',
          ],
          [
            '“Can my daughter come to the next review?”',
            '“Of course, the more the merrier.”',
            '“Please bring her. I’ll keep the first part for you, then walk her through where everything is, in case she ever needs to step in.”',
          ],
        ]}
        note="Example lines written for this guide. Adapt the sentence to your own clients."
      />
      <p>
        One script from{' '}
        <ExtLink href={SRC.advisorCa}>Advisor.ca’s 2023 piece on asking for referrals</ExtLink> is worth knowing for the rare
        time you do ask outright. It opens by admitting you rarely ask, explains what you are seeing in the market that worries
        you, and ends with an offer to help rather than a request. That structure, an offer instead of an ask, is the thread
        through every stronger reply above.
      </p>
    </Section>
  )
}

export function IntroductionSection() {
  return (
    <Section id="introduction" title="Make the introduction easy: the note to forward and the first call">
      <p>
        Most referrals die between “you should talk to my advisor” and an actual conversation. Close the gap with a note the
        client can forward without editing. Keep it to three sentences: who you are, the one situation you would help with, and
        how to reach you with no obligation.
      </p>
      <div className="border-2 border-ink bg-sheet p-5 shadow-[5px_5px_0_var(--color-ink)]">
        <p className="tl-mono mb-2 text-[11px] font-semibold text-ink-2">Note to forward (example)</p>
        <p className="text-[15.5px] leading-relaxed text-ink">
          “Hi Meera, your sister mentioned you’re deciding between your pension and a lump sum before you retire. That’s the
          decision I help teachers with most often, and I’m glad to walk through it with you on one call, with no obligation. If
          that would help, just reply here and we’ll find a time.”
        </p>
      </div>
      <p>Then make the first call with the referred person different from a cold first meeting:</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Start with their situation, not your process.</strong> “Your sister said you’re weighing the pension. What
          have you been told so far?”
        </li>
        <li>
          <strong>Keep the referrer out of it.</strong> Do not repeat anything the client told you about their sister, and do
          not report back to the client about what the sister told you. Ask the sister what she is comfortable with you
          sharing, if anything.
        </li>
        <li>
          <strong>Give a useful answer on the call.</strong> One clear next step, even if they never hire you, is what makes the
          client glad they made the introduction.
        </li>
      </ul>
    </Section>
  )
}

export function ThankYouSection() {
  return (
    <Section id="thank-you" title="How to thank a client for a referral, inside the rules">
      <p>
        Always thank the client. Kitces found 79% of advisors do, and a call or handwritten note is the easiest part of the whole
        process. A gift is different. Under the SEC’s{' '}
        <ExtLink href={SRC.rule}>investment adviser marketing rule</ExtLink>, a statement by a current client that refers
        someone to you is a testimonial, and a testimonial you compensate, directly or indirectly, counts as an advertisement.
        Compensation includes non-cash compensation, such as a gift card, a dinner or a waived fee.
      </p>
      <ThankYouMeter />
      <p>
        In practice, that means three cases. A thank-you note or call is not compensation. Any compensated referral needs the
        disclosures: that a current client gave it, that they were compensated, the material terms and any conflicts. Above
        $1,000 to the same person in 12 months, the{' '}
        <ExtLink href={SRC.secGuide}>SEC’s compliance guide</ExtLink> adds a written agreement, and the rule bars paying anyone
        who is an ineligible person. The SEC’s examination division returned to these testimonial provisions in a{' '}
        <ExtLink href={SRC.secAlert}>December 2025 risk alert</ExtLink>, so expect questions about them in an exam.
      </p>
      <p>
        The simplest policy for most practices: thank every referrer personally, offer nothing of value for referrals, and run
        any client appreciation gift past compliance before it goes out. That keeps the thank-you about gratitude, which is how
        clients want it anyway.
      </p>
    </Section>
  )
}

export function CoiSection() {
  return (
    <Section id="coi" title="How to get referrals from CPAs and estate attorneys">
      <p>
        Centers of influence are the second referral source: 64% of practices in the Kitces study worked with them, and 61% used
        both client and COI referrals. The conversation is different because a CPA or attorney is putting their own client
        relationship at risk when they refer. They need to know exactly which clients to send and that you will make them look
        good.
      </p>
      <p>A weak opener and a stronger one:</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Weak:</strong> “I’d love to exchange referrals. Here’s my card.”
        </li>
        <li>
          <strong>Stronger:</strong> “Which client situations come up where you wish you had someone to send them to? If one of
          them is teachers deciding between a pension and a lump sum, that’s most of my work, and I’ll always send them back to
          you for the tax side.”
        </li>
      </ul>
      <p>
        Then send them a client first, but only when it genuinely fits. If money or anything of value changes hands in either
        direction, it is a referral arrangement your compliance team needs to review.
      </p>
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice" title="Practise the sentence until it sounds like a fact">
      <Disclosure />
      <p>
        The sentence only works if it sounds like a fact about your work, not a pitch. That takes saying it out loud, to someone,
        a dozen times. Three short drills cover it:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>The thank-you.</strong> A partner says “thank you, this really helped”. You answer with the sentence in under
          ten seconds and stop talking. Pass mark: no question at the end.
        </li>
        <li>
          <strong>The mention.</strong> The partner mentions a brother, a neighbour or a colleague in passing. Pass mark: you
          catch it, offer the conversation and the note, and do not ask for contact details.
        </li>
        <li>
          <strong>The market drop.</strong> The partner is anxious about the news. Pass mark: the whole call is about them, with
          no mention of referrals.
        </li>
      </ol>
      <p>
        A colleague can play the client for one round. For repetition, an AI client is easier to book. In{' '}
        <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink>, which we publish, you can set up a client who thanks you, mentions a
        relative or worries about the market, and review whether you said the sentence or slipped into an ask. The free tier
        gives 25 minutes; paid plans start at $20 a month (December 2026). If you lead a team, run these drills inside your
        weekly call reviews; our guide to{' '}
        <Link href="/blog/sales-coaching-techniques" className={LINK}>
          sales coaching techniques
        </Link>{' '}
        shows how to keep a review to about 15 to 20 minutes per rep.
      </p>
    </Section>
  )
}
