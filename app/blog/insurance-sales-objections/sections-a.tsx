import Link from 'next/link'
import { AnimatedBars, Figure } from '@/components/blog/figures'
import { Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { GuessVsQuote } from './figures-life'
import { RenewalNotices, RenewalPlayback } from './figures-pc'

// ------------------------------------------------------------------------------
// why lines differ, life objections, home and auto renewals
// ------------------------------------------------------------------------------
export function ThreeRepliesSection() {
  return (
    <Section id="three-replies" title="Why does the same objection need a different reply in each line?">
      <p>
        Because the same words mean different things. A young parent who says “that’s too expensive” about life insurance has usually not
        seen a price yet. A homeowner who says it at renewal is looking at a bill that really did go up. A
        Medicare caller who says it may be asking about a monthly premium, and the honest answer comes with rules about what you can call it.
      </p>
      <p>
        Most of the objection lists we read while writing this were built for life insurance and stopped there, so agents who switch lines,
        or agencies that sell all three, end up using one reply everywhere. The structure of a good reply does not change: ask one question before you answer,
        answer with something the client can check, and agree on a next step. What changes is the question, the thing you check, and the
        promise you must not make. For the general pattern, see our guide to{' '}
        <Link href="/blog/objection-handling-techniques" className={LINK}>
          objection handling techniques
        </Link>
        . The rest of this guide applies it line by line.
      </p>
    </Section>
  )
}

export function LifeSection() {
  return (
    <Section id="life" title="Life insurance objections and replies">
      <p>
        In life insurance, price is the objection you will hear most, and it usually arrives before the price does. The{' '}
        <ExtLink href={SRC.limraToolkit}>2026 Insurance Barometer Study</ExtLink> from LIMRA and Life Happens, a survey of 5,237 adults in
        January 2026, found that roughly three in four consumers overestimate what life insurance costs and 46% admit their estimate was a
        gut feeling or a wild guess. <ExtLink href={SRC.lifeHappens}>Life Happens reported</ExtLink> that only 4% of people 30 and younger
        priced a basic policy correctly.
      </p>
      <GuessVsQuote />
      <p>
        That changes the first move. The weak reply defends the value: “Think about what your family would lose.” The client has not heard a
        number, so you are arguing with a guess. The stronger reply asks for the guess: “What number did you have in mind?” Then price it.
        If the real price is still more than they want to spend, price a smaller amount. LIMRA’s own advice to the industry is to remind
        people that they can start small and add coverage later.
      </p>
      <p>The same survey asked people with a coverage gap why they have not bought:</p>
      <Figure
        title="Why adults with a coverage gap have not bought life insurance, 2026"
        caption="Adults who say they need life insurance or more of it; more than one answer allowed. Three of the four reasons are objections an agent can answer on a call."
        source="2026 Insurance Barometer Study, LIMRA and Life Happens, member toolkit (August 2026)."
      >
        <AnimatedBars
          format="pct"
          max={50}
          items={[
            { label: 'Cost', value: 45, highlight: true },
            { label: 'Other financial priorities', value: 35 },
            { label: 'Not sure how much or what type to buy', value: 23 },
            { label: 'Haven’t gotten around to it', value: 23 },
          ]}
        />
      </Figure>
      <p>Those reasons come back as objections on the call. Here are replies to five common ones, written to be said out loud:</p>
      <ul className="list-disc space-y-3 pl-6">
        <li>
          <strong>“I’m young and healthy. I’ll deal with it later.”</strong> “That’s the cheapest time to price it, because the rate depends
          on your age and health when you apply. Who would pay the rent or the mortgage if something happened next year?”
        </li>
        <li>
          <strong>“Send me something to look at.”</strong> “Happy to. So I send the right thing, who would this protect, and what would you
          want it to pay for?” Then book a time to go through it. LIMRA found 43% of consumers research online but buy in person, so a
          specific follow-up is often how the sale happens.
        </li>
        <li>
          <strong>“I’ll think about it.”</strong> “Of course. Which part: the amount, the monthly cost, or whether you need it at all?” Answer
          only that part. Repeating the whole presentation is the weak version.
        </li>
        <li>
          <strong>“I don’t trust insurance companies.”</strong> “What happened?” Listen, then show the policy wording on the exact point
          they distrust, such as an exclusion. Defending the whole industry does not work.
        </li>
        <li>
          <strong>“I already have a policy.”</strong> “Good. Do you know the amount, who owns it, and whether it ends if you change jobs?” If
          the conversation turns to replacing it, stop and follow your state’s replacement rules before you compare anything (more on that
          below).
        </li>
      </ul>
      <p>
        Two common life objections, “I need to talk to my spouse” and “I have coverage through work,” have full weak and strong replies in
        our guide to{' '}
        <Link href="/blog/insurance-sales-training" className={LINK}>
          insurance sales training
        </Link>
        , so we have not repeated them here.
      </p>
    </Section>
  )
}

export function RenewalsSection() {
  return (
    <Section id="renewals" title="Home and auto insurance objections: the renewal call">
      <p>
        Property and casualty objections are different because the price is not a guess. It is on the renewal notice.{' '}
        <ExtLink href={SRC.nerdwallet}>NerdWallet’s 2026 rates report</ExtLink> found the typical US home premium rose 24% from early 2023
        to early 2026, a median of $496, even though the increase over the last year slowed to 4.6%.{' '}
        <ExtLink href={SRC.matic}>Matic’s year-end report</ExtLink> (December 16, 2026) shows the same slowdown for new policies: up 4.8% in
        2026 through November 30, down from 18.7% in 2024.
      </p>
      <p>
        Auto is mixed. The Bureau of Labor Statistics index for motor vehicle insurance was{' '}
        <ExtLink href={SRC.blsSep}>5.0% lower in September 2026</ExtLink> than a year earlier, the latest 12-month change it has published,
        then rose <ExtLink href={SRC.blsNov}>0.8% in November</ExtLink>, its biggest one-month rise since January 2025. A client whose bill
        went up this month will not care about the yearly average.
      </p>
      <RenewalNotices />
      <p>
        The trap is the word “only.” The agent sees a modest increase; the client remembers three bigger letters in a row and no claims.
        Start there. The common renewal objections and replies:
      </p>
      <ul className="list-disc space-y-3 pl-6">
        <li>
          <strong>“It went up and I never filed a claim.”</strong> Put the renewal next to last year’s declarations page. Separate what
          changed in the coverage (a higher dwelling limit, a new driver, a new car) from what changed in the rate. Never imply their claim
          history caused it if it did not.
        </li>
        <li>
          <strong>“I found it cheaper.”</strong> “Good, let’s compare it line by line: limits, deductible, and how the roof is paid out.
          If theirs is the same coverage for less, I’ll tell you.” That last sentence is what earns the next renewal.
        </li>
        <li>
          <strong>“Just give me the minimum.”</strong> “The state minimum pays for damage you cause to other people. It doesn’t fix your
          car. Want to see what each piece costs?” Let them choose with the trade in front of them.
        </li>
        <li>
          <strong>“Call me closer to renewal.”</strong> “I will. I’ll call 45 days before, so we have time to shop it if the new rate is
          higher.” Put it on the calendar while they are listening.
        </li>
      </ul>
      <RenewalPlayback />
      <p>
        The stronger version finds out what changed, says so plainly, and offers a dated way to check for a better price. That offer is
        worth making: a record 12.9% of renewing policyholders in Matic’s data got a decrease in 2026. Promising one before you have quotes
        is where it goes wrong.
      </p>
    </Section>
  )
}
