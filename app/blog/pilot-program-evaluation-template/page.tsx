import Link from 'next/link'
import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { LINK, SRC, meta, post, toc } from './content'
import { EvaluationReportHero } from './figures-hero'
import { CanProveSection, DataPlanSection, QuestionsSection } from './sections-a'
import { ComparisonSection, ReportSection, SuccessCasesSection, SurveySection } from './sections-b'

export default function PilotProgramEvaluationTemplatePage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most pilot program evaluation templates were written for schools and government programs. A training pilot has its own traps: a small team, keen volunteers, a practice scenario people see twice, and usage numbers that look like proof. Here is what a training pilot can and cannot show, the data to collect, and the one-page report to write when it ends."
      />
      <EvaluationReportHero />

      <Section id="quick-answer" title="What goes in a pilot program evaluation template?">
        <Callout label="Quick answer">
          <p>
            A <strong>pilot program evaluation template</strong> answers four questions in order: was the pilot delivered as planned, did
            people keep using it, is there <strong>early evidence it works</strong>, and what would it take to scale. For each, it records
            the measure, the source, the result against a baseline and, where you can get one, a <strong>comparison team</strong>.
          </p>
          <p>
            It ends with one of four decisions: <strong>scale up, adapt, test further or stop</strong>. For a 30-day training pilot, expect
            to prove feasibility and an early learning signal, not revenue.
          </p>
        </Callout>
        <p>
          The structure comes from public-sector evaluation, mainly the{' '}
          <ExtLink href={SRC.treasury}>Australian Treasury’s guide to evaluating pilot programs</ExtLink> (July 2025) and the NIH’s{' '}
          <ExtLink href={SRC.nccih}>guidance on pilot studies</ExtLink>, both read on December 27, 2026. The examples in the figures are
          written for this post and labeled as examples.
        </p>
        <p>
          This guide picks up where our{' '}
          <Link href="/blog/pilot-success-criteria" className={LINK}>
            pilot success criteria guide
          </Link>{' '}
          leaves off. That one covers what to agree before day one: the criteria, the size of the pilot and the 30-day plan. This one
          covers how to judge the pilot fairly once it is running and write it up when it ends.
        </p>
      </Section>

      <CanProveSection />
      <QuestionsSection />
      <DataPlanSection />
      <ComparisonSection />
      <SurveySection />
      <SuccessCasesSection />
      <ReportSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          A pilot evaluation is a judgment about feasibility with an early read on skill, not a verdict on revenue. Ask the four questions
          (implementation, feasibility, evidence of promise, scale), collect the baseline before anyone starts, and score a comparison team
          on the same scenario so the before and after does not claim gains that would have happened anyway.
        </p>
        <p>
          Our recommendation: for a 30-day training pilot, run one team of 10 to 15 with a matched comparison team, score both blind on
          day 0 and day 30, interview the three heaviest and three lightest users, and fit the whole thing on one page that ends in scale
          up, adapt, test further or stop, with a date. Leave “continue and see” off the list.
        </p>
        <p>
          If the pilot you are planning is an AI roleplay tool, you can try the practice side first in{' '}
          <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> with 25 free minutes, before anyone writes a plan.
        </p>
      </Section>

      <CtaBlock
        headline="Run a pilot you can judge on day 30"
        body="Give one team an AI practice partner built from your own calls, score the same scenario for the pilot team and a comparison team, and read every session transcript. Start with 25 free minutes; team plans include a scenario consulting workshop."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading slugs={['pilot-success-criteria', 'sales-training-roi', 'sales-role-play-rubric', 'ai-roleplay-pricing']} />
      </section>
    </PostShell>
  )
}
