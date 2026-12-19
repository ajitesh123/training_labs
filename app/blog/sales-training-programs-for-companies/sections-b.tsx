import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { PilotBeforeAfter } from './figures-pilot'
import { FinalistScorecard } from './figures-scorecard'

// ------------------------------------------------------------------------------
// scorecard, questions before signing, the pilot, where AI practice fits
// ------------------------------------------------------------------------------
export function ScorecardSection() {
  return (
    <Section id="scorecard" title="Score your finalists on one weighted sheet">
      <p>
        By the time you have three finalists, each will have shown you a polished deck and a famous name. A scorecard keeps the decision on
        what you found in step one. Write the criteria and weights before the first demo, then score each finalist after their pitch, alone,
        before anyone compares notes.
      </p>
      <FinalistScorecard />
      <p>
        The weights in the example are our suggestion, not a standard. Fit to your gap and practice volume get triple weight because they are
        what changes calls. Manager coaching and customization get double weight because RAIN’s data and common sense agree that they decide
        whether the change lasts. Price and references get single weight: they matter, but a cheap program that misses the gap is still
        expensive.
      </p>
      <p>
        Notice what happens to the famous workshop with nothing after it. It scores well on the method and badly on everything that happens
        after day two. That is not a judgment on the method. It is a reminder that you are buying a change in behavior, and the event is only
        the first week of it.
      </p>
    </Section>
  )
}

export function QuestionsSection() {
  return (
    <Section id="questions" title="Four things to do before you sign">
      <ol className="list-decimal space-y-3 pl-6">
        <li>
          <strong>Get the trainer’s name.</strong> Franchise and licensee networks are large. Sandler alone has more than 230 offices and 400
          trainers, per <ExtLink href={SRC.kayvon}>Kayvon Kay</ExtLink>, so quality varies by who walks in. Put the person in the contract.
        </li>
        <li>
          <strong>Sit in on a live session with another client.</strong> Bring a stopwatch and time how many minutes someone practices as the
          seller, out loud, against how many minutes the room listens to the trainer. A good session gives every rep several turns.
        </li>
        <li>
          <strong>Call two references at your size and in your kind of sale.</strong> Ask one question: “What did your reps do differently on
          calls three months later?” Vague answers are an answer.
        </li>
        <li>
          <strong>Get week three and week nine in writing.</strong> Who runs them, how long they take, and whether they are in the price.
        </li>
      </ol>
      <p>
        Pricing questions, such as renewal rates, minimums and seat transfers, belong in the same conversation; the cost guide linked above has
        a list.
      </p>
    </Section>
  )
}

export function PilotSection() {
  return (
    <Section id="pilot" title="Pilot with one team, and count one behavior">
      <p>
        Before you buy for everyone, run the finalist with one team of four to eight reps. Pick the behavior you named in step one, count it on
        ten recorded calls per rep before the program starts, and count it again six weeks in. Count the same thing for a team that has not
        started yet, so a good month does not get credit it did not earn.
      </p>
      <PilotBeforeAfter />
      <p>
        The weak version of a pilot measures satisfaction: did reps enjoy the workshop? The strong version measures the behavior on real calls,
        where the comparison team tells you whether the program caused the change. If the numbers barely move, you have learned that cheaply. Our
        guide to{' '}
        <Link href="/blog/pilot-success-criteria" className={LINK}>
          pilot success criteria
        </Link>{' '}
        has a 30-day template you can adapt for a training vendor.
      </p>
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice" title="Where AI practice fits in a training program">
      <Disclosure />
      <p>
        In the RAIN data, organizations with highly effective training were 1.3 times as likely to offer role-play and simulations. The
        hard part of live role-play is the calendar: it needs a manager or trainer playing the buyer, so it happens a few times a quarter. AI
        roleplay tools let reps practice the behavior from your gap between sessions, against a buyer built from your own objections, and let
        managers review the attempts that matter.
      </p>
      <p>
        <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink>, from the team behind this blog, is one option. As of December 2026 its Business plan
        is $299 a month for 15 seats and 2,990 minutes, unused minutes roll over, and there are 25 free minutes to try it. It is not a sales
        methodology and does not replace one: pair it with whichever program fits your gap. For other tools and how they compare, see our{' '}
        <Link href="/blog/best-ai-sales-training-tools-2026" className={LINK}>
          guide to AI sales training tools
        </Link>
        .
      </p>
    </Section>
  )
}
