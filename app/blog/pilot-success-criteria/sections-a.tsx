import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { CriteriaRewrite } from './figures-criteria'
import { PilotFunnel } from './figures-funnel'
import { SameScenarioRescore } from './figures-rescore'

// ------------------------------------------------------------------------------
// why pilots stall, what a criterion is, the template
// ------------------------------------------------------------------------------
export function WhyPilotsStallSection() {
  return (
    <Section id="why-pilots-stall" title="Why do so many pilots end without a decision?">
      <p>
        The best-known number on this is from{' '}
        <ExtLink href={SRC.mit}>MIT NANDA’s July 2025 report, The GenAI Divide</ExtLink>. Across the organizations it
        studied, 60% had evaluated task-specific or enterprise AI tools, 20% got as far as a pilot, and 5% reached
        production with an effect people described as marked and sustained. The headline that followed, that 95% of AI
        pilots fail, overstates it. The shares are of organizations, the data is self-reported, and the authors call the
        findings preliminary. But the shape is real.
      </p>
      <PilotFunnel />
      <p>
        Read among organizations that actually ran a pilot, one in four got a task-specific tool into production. The
        report puts most failures down to brittle workflows and tools that did not fit how people work day to day. Notice
        what that is not: a verdict on whether the tool worked in a demo.
      </p>
      <p>
        Training pilots fail in a quieter way. The tool works, the first week goes well, and then reps stop practicing
        because nothing in their week makes room for it. On day 30 there is no usage to judge, so the decision gets
        pushed to next quarter. Most of what follows is designed to stop that from happening: criteria that measure
        practice as well as opinion, a manager inside the pilot, and a decision date that does not move.
      </p>
    </Section>
  )
}

export function AnatomySection() {
  return (
    <Section id="anatomy" title="What makes a good pilot success criterion?">
      <p>
        <ExtLink href={SRC.formable}>Formable’s guide (November 2026)</ExtLink> gives the cleanest definition we found:
        every criterion states a <strong>metric</strong>, a <strong>baseline</strong>, a <strong>target</strong>, a{' '}
        <strong>data source</strong> and an <strong>owner</strong>. Leave one out and the criterion can be argued about
        after the pilot instead of settled before it.{' '}
        <ExtLink href={SRC.offbook}>OffBook (October 2026)</ExtLink> adds a structure: one primary metric, two or three
        secondary ones, a decision date and a named decision-maker.
      </p>
      <p>
        Most training pilots start with criteria nobody can check. Here are four that come up in almost every AI
        roleplay evaluation, as people usually write them and rewritten in five parts.
      </p>
      <CriteriaRewrite />
      <p>
        The rewrites do two things. They replace feelings with something a usage log or a scorer can confirm. And they
        name who checks, which matters more than it looks: a pilot with no owner for each number usually ends with a
        meeting where everyone remembers it differently. One more line belongs on the page, as{' '}
        <ExtLink href={SRC.doWhatMatter}>DoWhatMatter suggests</ExtLink>: the decision itself. “By January 15, we will
        decide whether to buy 40 seats for the inside sales team, based on these six criteria.”
      </p>
    </Section>
  )
}

export function TemplateSection() {
  return (
    <Section id="template" title="Pilot success criteria template for an AI roleplay pilot">
      <p>
        Six criteria cover most training pilots. Four are must-haves, one is a guardrail on cost in people’s time, and
        one is a gate that ends the pilot if it fails. The targets are examples for a 15-rep team. Set your own before
        day one, then do not move them.
      </p>
      <DataTable
        columns={['Criterion', 'Example target', 'Data source', 'Owner', 'Type']}
        rows={[
          ['Activation', '80% of invited reps finish a first session by day 7', 'Usage log', 'Sales manager', 'Must-have'],
          ['Practice volume', 'Median 2+ sessions per rep per week, weeks 2 to 4', 'Session export', 'Enablement lead', 'Must-have'],
          ['Skill change', '+0.5 of 4 on the same scenario, day 1 vs day 28', 'Blind rubric scoring', 'Sales manager', 'Must-have'],
          ['Realism', '3 of 5 top reps rate the AI buyer 4 of 5 or higher', 'Two-question survey', 'Head of sales', 'Must-have'],
          ['Manager time', '30 minutes a week or less reviewing sessions', 'Manager’s own log', 'Sales manager', 'Guardrail'],
          ['Security and privacy', 'Review passed: data retention, recording consent, access', 'IT or security review', 'IT lead', 'Gate'],
        ]}
        note="Example targets written for this post. Toppp’s four-gate framework (November 2026) adds commercial readiness: have the budget owner approve the price before the pilot starts."
      />
      <p>
        The criterion most pilots get wrong is skill change. Teams compare scores from different scenarios, or compare
        week one to week four on whatever reps chose to practice, and the numbers mean nothing. Fix it by scoring one
        named scenario on day 1, before anyone has practiced, and the same scenario on day 28. Use the same rubric and,
        if you can, a scorer who does not know which recording is which.
      </p>
      <SameScenarioRescore />
      <p>
        For the security and privacy gate, our{' '}
        <Link href="/blog/ai-privacy-checklist" className={LINK}>
          AI privacy checklist
        </Link>{' '}
        has twelve questions to put to the vendor in week one.
      </p>
      <p>
        If you need a rubric, our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          sales role play rubric guide
        </Link>{' '}
        has templates with levels a second scorer can apply. Be clear about what 30 days cannot show. Practice scores can
        move in a month. Win rate, ramp time and revenue cannot, at least not with numbers you would defend. If those are
        why you are buying, agree how you will measure them after the purchase; our guide to{' '}
        <Link href="/blog/sales-training-roi" className={LINK}>
          sales training ROI
        </Link>{' '}
        lays out a 180-day measurement plan.
      </p>
    </Section>
  )
}
