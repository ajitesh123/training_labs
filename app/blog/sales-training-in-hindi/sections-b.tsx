import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { PracticeMinutes, RupeeDrill } from './figures-numbers'
import { HinglishRubric } from './figures-rubric'

// ------------------------------------------------------------------------------
// numbers, courses, scoring, plan, AI practice
// ------------------------------------------------------------------------------
export function NumbersSection() {
  return (
    <Section id="numbers" title="How to say fees and EMIs in lakh without fumbling">
      <p>
        Money is where Hindi calls most often go wrong, and it is the easiest part to drill. Customers count in lakh and
        hazaar. Many reps learned their numbers at school in English, and Hindi has its own word for most numbers up to
        99: 45 is paintaalees, 75 is pachhattar, and neither sounds like the words around it. A rep who pauses to work
        out “ek lakh pachhattar hazaar” has told the customer they are not sure of the price.
      </p>
      <p>
        The drill is short. Take every amount on your price list, fee, premium, EMI and down payment, and have reps say
        each one aloud in the customer’s form until it comes out without a pause. Drag the slider to try it.
      </p>
      <RupeeDrill />
      <p>
        Three rules keep money clean on a call. Say the amount once, in one form, and do not correct yourself mid-number.
        Give the monthly figure with the EMI, not just the number of instalments, because the customer is checking it
        against their salary. Then send the amount in digits on WhatsApp or SMS, so the parent who joins the next call
        sees the same number.
      </p>
    </Section>
  )
}

export function CoursesSection() {
  return (
    <Section id="courses" title="Sales training courses in Hindi and what they cost">
      <p>
        If you search for sales training in Hindi, most results are video courses. They are cheap and useful for
        teaching the concepts to a new hire. These are the ones we could read on the provider’s own page in December
        2026:
      </p>
      <DataTable
        columns={['Course', 'Published price', 'What you get', 'Speaking practice']}
        rows={[
          [
            <ExtLink key="l" href={SRC.learnvern}>LearnVern, Effective Communication in Sales</ExtLink>,
            'Free; ₹1,249 for the NSDC certificate',
            '3+ hours of video in Hindi, 20 articles, 3 exercises',
            'None live',
          ],
          [
            <ExtLink key="t" href={SRC.tsmadaan}>TsMadaan, Grahak Ki Na Ko Haan Mein Badlein</ExtLink>,
            '₹2,499 for one year (offer ₹1,180); ₹9,999 for five years (offer ₹3,999)',
            'Video lessons in simple Hindi and Hinglish on objections, trust and closing',
            'None live',
          ],
          [
            <ExtLink key="i" href={SRC.iid}>Institute for Industrial Development, Sales Mastery</ExtLink>,
            '₹1,000',
            '19 lectures, Hindi only, with a certificate the page says is from MSME, Government of India',
            'None live',
          ],
        ]}
        note="IID’s course page was last updated in December 2021. Offer prices change; check the page before buying."
      />
      <p>
        For a fresher, any of these is good value for the first week, and the certificates help on a CV. None of them
        can make a rep comfortable saying “ghar pe kaun decide karega?” to a stranger, because a video lesson has nobody
        pushing back. Budget for the course as content, then plan the practice separately. Our{' '}
        <Link href="/blog/sales-training-for-beginners" className={LINK}>
          four-week plan for sales beginners
        </Link>{' '}
        uses the same split: a short course for concepts, daily drills for skill.
      </p>
    </Section>
  )
}

export function ScoringSection() {
  return (
    <Section id="scoring" title="How do you score a sales call that mixes Hindi and English?">
      <p>
        Score behaviour, not grammar. The common mistake is a checklist written in English that marks a rep down for
        “unprofessional language” every time they say “achha” or “haan ji”. That trains reps to sound formal, which is the
        opposite of what the customer wants. Score what the rep did instead: matched the customer, said the amounts
        right, found the decider, handled the objection, and booked a next step.
      </p>
      <p>
        Mark a rep down for a mismatch, not for a switch. Answering an English-led caller in formal Hindi is a miss.
        Answering a Hindi-only parent in English is a bigger one. The check below scores one practice call on six lines.
        Switch between an early and a late attempt to see the same rep move from practice again to ready.
      </p>
      <HinglishRubric />
      <p>
        Score from a recording, and have two people score the same call once a week to keep the sheet honest. Our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          sales role play rubric templates
        </Link>{' '}
        use the same 0, 1, 2 scale if you want more criteria for later stages.
      </p>
    </Section>
  )
}

export function PlanSection() {
  return (
    <Section id="plan" title="A four-week Hindi sales training plan">
      <p>
        This plan sits on top of product training and takes 15 to 20 minutes a day. Five of those minutes are the
        amounts drill; the rest is role play with a colleague, a manager or an AI buyer. Each week ends with a scored call.
      </p>
      <DataTable
        columns={['Week', 'Focus', 'Daily drill', 'Pass mark by Friday']}
        rows={[
          ['1', 'Register and openings', 'Ten openings with callers who start in Hindi, English or Hinglish; mirror each one', 'Matches the caller’s language in the first two replies, every time'],
          ['2', 'Discovery and the decider', 'Ask what the purchase is for, then who else decides, in the customer’s mix', 'Asks who decides on every call before talking about payment'],
          ['3', 'Objections and amounts', 'The five objections above, plus every amount on the price list said aloud', 'Clarifies before answering; no amount fumbled; no discount first'],
          ['4', 'Full calls', 'Two complete practice calls a day, ending with a dated next step', '10 of 12 on the live-call check, with no zero'],
        ]}
      />
      <p>
        If you run the role plays on a tool billed by the minute, it helps to know what a month uses before you start.
        Peer role play costs only time; the calculator below is for the AI part.
      </p>
      <PracticeMinutes />
      <p>
        With the example inputs, ten reps practicing 15 minutes a day for 20 days use 3,000 minutes, just over the plan’s
        2,990 and about 60 five-minute practice calls each. The managers’ job is to listen to one recording per rep a day and pick the single line to fix
        tomorrow. Teams in large contact centres can borrow the nesting structure from our{' '}
        <Link href="/blog/bpo-training-program" className={LINK}>
          BPO training program guide
        </Link>
        .
      </p>
    </Section>
  )
}

export function AiPracticeSection() {
  return (
    <Section id="ai-practice" title="What to test before you buy an AI practice tool for Hindi calls">
      <Disclosure />
      <p>
        AI role play is the cheapest way to give each rep dozens of practice calls, and several tools now target Indian
        teams; <ExtLink href={SRC.uptroop}>UpTroop</ExtLink>, for example, says it scores practice in Hindi, Marathi,
        Gujarati, Kannada, Tamil and English. Language support on a features page tells you little. Test any tool with
        your own script before you sign, on these six points:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>Switch from Hindi to English mid-sentence. Does the AI buyer follow, and does the transcript keep both?</li>
        <li>Say an amount in lakh. Does the transcript show 1,20,000, or something else?</li>
        <li>Have a rep with a regional accent run the same call. Does it still understand them?</li>
        <li>Write the buyer persona in Hinglish. Does the AI buyer speak like that, or drift into formal Hindi?</li>
        <li>Check the score. Does it penalise English words or reward formal Hindi?</li>
        <li>Ask for a callback. Does the buyer push back with “sochke batata hoon” the way your customers do?</li>
      </ol>
      <p>
        Most tools give enough free time to run this once. <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink>, which we
        publish, gives 25 free minutes, enough for the six checks with your own script; paid plans start at $20 a month,
        and the team plan used in the calculator above is $299 a month for 15 seats (December 2026). Judge every tool,
        ours included, by what happens on point one.
      </p>
    </Section>
  )
}
