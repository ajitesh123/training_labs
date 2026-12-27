import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { ReadoutScorecard } from './figures-readout'
import { PilotSizer } from './figures-sizer'

// ------------------------------------------------------------------------------
// sizing, the 30-day plan, the readout
// ------------------------------------------------------------------------------
export function SizingSection() {
  return (
    <Section id="sizing" title="How big should an AI roleplay pilot be?">
      <Disclosure />
      <p>
        Big enough to see ordinary behavior, small enough to run with one manager. For most teams that is one real team
        of 10 to 15 reps plus their manager. Resist hand-picking volunteers.{' '}
        <ExtLink href={SRC.boardmix}>Boardmix’s pilot guide</ExtLink> names the risk directly: a pilot staffed with
        champions tells you how champions behave. Your rollout will be judged on everyone else.
      </p>
      <p>
        Then size the practice. Two sessions a week of about ten minutes is enough to form a habit without eating into
        selling time, and it gives each rep eight or nine sessions before the readout. The calculator turns that into
        minutes, which is how some AI roleplay tools bill.
      </p>
      <PilotSizer />
      <p>
        At the defaults, 15 reps use about 1,300 minutes a month, well inside the 2,990 minutes in{' '}
        <ExtLink href={SRC.ttai}>Tough Tongue AI’s Business plan</ExtLink> ($299 a month for 15 seats, as of December
        2026), and unused minutes roll over on that plan. Tough Tongue AI also sells credit packages for enterprise
        pilots, and anyone can try a scenario on the 25 free minutes before a pilot is scoped. Seat-priced tools work the
        other way round: the bill is fixed and the question is whether reps use the seats. Our{' '}
        <Link href="/blog/ai-roleplay-pricing" className={LINK}>
          guide to AI roleplay pricing
        </Link>{' '}
        compares the two models.
      </p>
    </Section>
  )
}

export function PlanSection() {
  return (
    <Section id="plan" title="A 30-day pilot plan, week by week">
      <p>The hero at the top of this page shows the four gates. Here is what happens between them.</p>
      <ol className="list-decimal space-y-3 pl-6">
        <li>
          <strong>The week before (day minus 7 to day 0).</strong> Pick two scenarios from real calls, usually your most
          common objection and your hardest one. Write the six criteria, the decision sentence and the price you will pay
          if it passes. Get the budget owner to sign. Every rep records the baseline scenario once, cold.
        </li>
        <li>
          <strong>Week 1: start.</strong> A 20-minute kickoff where the manager does a session live in front of the team.
          Each rep does one session in the first three days. On day 7, check activation and chase anyone who has not
          started by name.
        </li>
        <li>
          <strong>Weeks 2 and 3: cadence.</strong> Two sessions a week, on a fixed slot in the calendar. The manager
          listens to one session per rep each week and leaves one comment. On day 21, check practice volume.
        </li>
        <li>
          <strong>Week 4: rescore and decide.</strong> Reps record the baseline scenario again. The manager scores both
          recordings blind. Top reps answer the two-question realism survey. Hold the readout on day 30, not day 45.
        </li>
      </ol>
      <p>
        Two pilots with the same tool show why the plan matters. In the weak version, an enablement lead sends a login
        link to 15 reps with “try this when you get a chance.” Nine reps try it once. On day 30 there are 14 sessions to
        look at and no baseline, and the decision slides. In the strong version, the manager does the first session in
        the team meeting, practice sits in the calendar twice a week, and the same scenario is scored on day 1 and day
        28. Whatever the result, there is a decision to make on day 30.
      </p>
      <p>
        Building your own practice on a general chatbot first? That is a reasonable pilot too, with the same criteria.
        Our{' '}
        <Link href="/blog/chatgpt-sales-training" className={LINK}>
          build vs buy guide to ChatGPT sales training
        </Link>{' '}
        covers where that approach breaks for a team.
      </p>
    </Section>
  )
}

export function ReadoutSection() {
  return (
    <Section id="readout" title="How to run the go or no-go readout">
      <p>
        The readout should take 30 minutes and end with one of three words. Put the six criteria on one page with the
        target, the result and who checked it. Agree the decision rule before the pilot starts, so the meeting applies it
        rather than debating it. The rule below is one we suggest: all met is a go, one miss earns a single two-week
        extension with a named fix, and two misses or a failed gate is a stop.
      </p>
      <ReadoutScorecard />
      <p>
        Try moving practice volume below two sessions a week with everything else green. The decision becomes an
        extension, not a go, and that is deliberate. A tool reps do not use is not a training program, however good the
        sessions were. The opposite case matters too: if the numbers pass, buy on the terms you wrote down before day
        one. Reopening the price after a good pilot is how a clean decision turns back into a stalled one, which is the
        point <ExtLink href={SRC.offbook}>OffBook makes</ExtLink> about defining what happens next before the pilot
        starts.
      </p>
      <p>
        To write the pilot up afterwards, with a comparison team and a one-page report, use our{' '}
        <Link href="/blog/pilot-program-evaluation-template" className={LINK}>
          pilot program evaluation template
        </Link>
        .
      </p>
    </Section>
  )
}
