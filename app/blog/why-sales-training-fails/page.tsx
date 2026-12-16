import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, toc } from './content'
import { StatTrailHero } from './figures-hero'
import { CausesSection, DipSection, StatisticSection } from './sections-a'
import { EvidenceSection, PlanSection, PracticeToolsSection, TimingSection } from './sections-b'

export default function WhySalesTrainingFailsPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Ask why sales training fails and someone will tell you reps forget 87% of it in a month. We followed that number back to 1979. The original is about what happens when nobody coaches a new skill, and it points to a fix that reminders do not: plan the eight weeks after the training before you book the training."
      />
      <StatTrailHero />

      <Section id="quick-answer" title="Why does sales training fail?">
        <Callout label="Quick answer">
          <p>
            Sales training fails mostly because <strong>nobody follows up</strong>. A new skill makes the first few calls
            worse, so reps go back to what worked unless a manager helps them through it. Other causes are a vague target, the
            wrong problem, and too little practice on the day.
          </p>
          <p>
            The fix is small and scheduled in advance: <strong>15 minutes of practice and one reviewed call clip per rep per
            week, for eight weeks</strong>, on one to three behaviors you can hear on a recording.
          </p>
        </Callout>
        <p>
          This guide is for sales leaders and enablement managers who have paid for a good training day and then struggled to
          find any trace of it. We opened every study we cite in December 2026, and we say where the evidence is thin.
        </p>
      </Section>

      <StatisticSection />
      <DipSection />
      <CausesSection />
      <EvidenceSection />
      <TimingSection />
      <PlanSection />
      <PracticeToolsSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          The training day gets the budget and the blame. Most of the time it did its job, and then a team full of people
          trying something new was left alone in the worst two weeks of learning it.
        </p>
        <p>
          Our recommendation: before you book the next one, write down the one behavior you want to hear, put eight weeks of
          follow-up in every manager’s calendar, and count that behavior on five calls per rep. If you cannot get the calendar
          time, do not buy the training. Spend the money on coaching the skill your team already half has.
        </p>
      </Section>

      <CtaBlock
        headline="Give week two of your training a buyer who pushes back"
        body="Turn the calls your reps lost into AI buyers and score the one behavior you trained. Reps practice by voice for 15 minutes a week, and managers spend their time on the clip that matters. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['sales-enablement-vs-sales-training', 'sales-coaching-framework', 'sales-training-roi', 'sales-coaching-techniques']}
        />
      </section>
    </PostShell>
  )
}
