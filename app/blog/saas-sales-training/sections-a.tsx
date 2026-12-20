import Link from 'next/link'
import { AnimatedBars, Figure } from '@/components/blog/figures'
import { Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { DemoMap } from './figures-demo'
import { RolePlanner } from './figures-roles'

// ------------------------------------------------------------------------------
// what is different, who practices what, discovery, demo
// ------------------------------------------------------------------------------
export function DifferentSection() {
  return (
    <Section id="different" title="What makes SaaS sales training different?">
      <p>
        A one-time sale ends at the signature. A subscription sale starts there. The customer can leave at renewal, cut seats, or buy more,
        and each of those moments is a conversation someone on your team has to run well.
      </p>
      <p>
        The benchmarks show how much now depends on those later conversations. <ExtLink href={SRC.benchmarkit}>Benchmarkit’s 2025 report</ExtLink>{' '}
        found that expansion from existing customers was a median 40% of total new ARR in 2024, and over 50% at companies above $50 million.{' '}
        <ExtLink href={SRC.highAlpha}>High Alpha’s 2025 survey</ExtLink> of more than 800 SaaS companies shows the same climb with size.
      </p>
      <Figure
        title="Share of new ARR that comes from existing customers"
        caption="Expansion ARR as a share of all new ARR. High Alpha splits its survey by company size; Benchmarkit reports a median across its sample. Different samples, so read the bars as a direction, not a ladder."
        source="High Alpha, 2025 SaaS Benchmarks Report (November 2025, 800+ respondents); Benchmarkit, 2025 SaaS Performance Metrics (2024 data)."
      >
        <AnimatedBars
          format="pct"
          max={100}
          items={[
            { label: 'Companies under $1M ARR', value: 15, note: 'High Alpha' },
            { label: 'All companies, median', value: 40, note: 'Benchmarkit', highlight: true },
            { label: 'Companies over $50M ARR', value: 60, note: 'High Alpha' },
          ]}
        />
      </Figure>
      <p>
        The people who run those calls are changing too. In the <ExtLink href={SRC.bridge}>Bridge Group’s 2026 survey</ExtLink> of 158 B2B
        companies, 38% gave account executives sole or blended ownership of renewal and expansion, nearly double the 2024 share, and most
        often where deals average under $25,000. And the margin for error is thin: median net revenue retention was 102% in 2025, per{' '}
        <ExtLink href={SRC.aleph}>Aleph’s summary of Benchmarkit’s 2026 data</ExtLink>, so the typical company grows its existing base by
        about 2% a year before it signs a single new logo.
      </p>
      <p>
        Course outlines tend to follow the textbook order instead. <ExtLink href={SRC.salesHoodCourse}>SalesHood’s B2B SaaS course</ExtLink>,
        for example, has 22 lessons grouped as plan, prospect, qualify, win the deal and close. <ExtLink href={SRC.klozers}>Klozers’ SaaS
        course</ExtLink> adds a customer success module for the handover, adoption and renewals. Neither is wrong. But if your reps own
        anything after the signature, check that the training follows them there.
      </p>
    </Section>
  )
}

export function RolesSection() {
  return (
    <Section id="roles" title="Who should practice what: SDRs, AEs and CSMs">
      <p>
        Train by role and by moment, not by chapter. Each role has a handful of conversations that decide whether revenue moves to the next
        stage. Pick three per role, write one line a rep could say and a pass mark an observer can tick, and practice those for a week.
      </p>
      <RolePlanner />
      <p>
        The pass marks matter more than the lines. A line is a starting point, and reps should put it in their own words. The pass mark is
        what a manager or an AI scorer checks: did the rep name a date, did they ask before discounting. If you already score calls, our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          sales role play rubric templates
        </Link>{' '}
        fit straight into this.
      </p>
      <p>
        Ramp is why this cannot wait for the annual kickoff. The <ExtLink href={SRC.bridgePdf}>Bridge Group’s 2026 report</ExtLink> put
        average AE ramp at 6.2 months, up from 5.7 in 2024 and 5.3 in 2022, even though companies now ask for 3.7 years of experience at hire.
        Our guide to{' '}
        <Link href="/blog/sales-training-roi" className={LINK}>
          sales training ROI
        </Link>{' '}
        turns a faster ramp into quota dollars.
      </p>
    </Section>
  )
}

export function DiscoverySection() {
  return (
    <Section id="discovery" title="Drill 1: discovery that finds a dated reason to buy">
      <p>
        Weak discovery is a questionnaire: how many users, which tools, what budget. The buyer answers politely and the rep learns nothing
        that makes this quarter different from next year. Strong discovery keeps going until the buyer says what breaks, what it costs, and
        by when. Winning by Design’s <ExtLink href={SRC.spiced}>SPICED framework</ExtLink> (situation, pain, impact, critical event, decision) is built around that last part: a critical
        event is a date with a consequence attached.
      </p>
      <p>
        <strong>The drill.</strong> One person plays the buyer from a card with a hidden deadline (“board review on March 3”) and a pain they
        describe only if asked twice. The rep gets ten minutes. <strong>Pass mark:</strong> afterwards, the rep can state the pain in the
        buyer’s words, the impact as a number, and the date. Our sister site SnapSDR keeps a list of{' '}
        <ExtLink href={SRC.snapDiscovery}>discovery call questions by stage</ExtLink>; use it to write the buyer cards, and write a new card
        whenever a real buyer surprises you.
      </p>
    </Section>
  )
}

export function DemoSection() {
  return (
    <Section id="demo" title="Drill 2: a demo that follows discovery">
      <p>
        A feature tour shows the product in menu order. It is easy to give and easy to forget, and it buries the three screens this buyer
        needs among the nine you always show. A demo that follows discovery shows only the screens tied to pains the buyer named, in the
        order they named them, and stops to check after each one.
      </p>
      <DemoMap />
      <p>
        <strong>The drill.</strong> Hand the rep their own notes from Drill 1 and fifteen minutes. <strong>Pass mark:</strong> every screen
        maps to a pain in the notes, the first one appears within three minutes, and the rep asks “is that how it works for you today?” after
        each. If your team needs a full structure for the call, SnapSDR’s <ExtLink href={SRC.snapDemo}>sales demo script</ExtLink> lays one
        out.
      </p>
    </Section>
  )
}
