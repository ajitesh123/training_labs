import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, SRC, toc } from './content'
import { PilotTimelineHero } from './figures-hero'
import { AnatomySection, TemplateSection, WhyPilotsStallSection } from './sections-a'
import { PlanSection, ReadoutSection, SizingSection } from './sections-b'

export default function PilotSuccessCriteriaPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most pilots of AI roleplay and sales training tools end the same way: a good first week, thin usage after, and a decision pushed to next quarter. Pilot success criteria written before day one fix that. Here is a template with examples, a 30-day plan, a sizing calculator and a readout that ends in go, extend or stop."
      />
      <PilotTimelineHero />

      <Section id="quick-answer" title="What are good pilot success criteria?">
        <Callout label="Quick answer">
          <p>
            Pilot success criteria are measurable conditions, agreed and signed before the pilot starts, that decide
            whether you buy. Each one names a <strong>metric</strong>, a <strong>baseline</strong>, a{' '}
            <strong>target</strong>, a <strong>data source</strong> and an <strong>owner</strong>.
          </p>
          <p>
            For a 30-day AI roleplay pilot, use six: <strong>activation</strong> in week one,{' '}
            <strong>practice volume</strong> per rep per week, <strong>skill change</strong> on the same scenario
            scored on day 1 and day 28, <strong>realism</strong> as rated by your best reps, <strong>manager time</strong>,
            and a <strong>security gate</strong>. Decide on day 30: all met is a go, one miss is a short extension, two
            is a stop.
          </p>
        </Callout>
        <p>
          This guide is for the buyer’s side: a sales or enablement leader testing an AI roleplay or practice tool with
          one team before buying for many. The same structure works for any training tool, and for a vendor writing
          criteria with a customer, but the examples are about reps practicing conversations.
        </p>
      </Section>

      <WhyPilotsStallSection />
      <AnatomySection />
      <TemplateSection />
      <SizingSection />
      <PlanSection />
      <ReadoutSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          A pilot is a decision with a deadline, not a free trial. Write six criteria in five parts each, sign them with
          the budget owner, and put the decision date and the price in the same document. Measure practice as well as
          opinion, because the most common way a training pilot fails is that reps stop practicing, not that the tool
          disappoints.
        </p>
        <p>
          Our recommendation: run one real team of 10 to 15 reps for 30 days, with the manager inside the pilot and two
          ten-minute sessions per rep per week on the calendar. Score the same scenario on day 1 and day 28. Then apply
          the rule you agreed, even when the result is an extension or a stop. A clean no in December beats a stalled
          maybe in March.
        </p>
        <p>
          If you want to test the first criterion before writing the rest, put one scenario from your own calls into{' '}
          <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> with the free minutes and see whether three of your reps
          finish a session this week.
        </p>
      </Section>

      <CtaBlock
        headline="Run a pilot that ends in a decision"
        body="Build two scenarios from your own calls, give one team an AI buyer to practice with, and score the same scenario on day 1 and day 28. Start with 25 free minutes; team plans include a scenario consulting workshop."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['ai-roleplay-pricing', 'sales-training-roi', 'best-ai-sales-training-tools-2026', 'sales-role-play-rubric']}
        />
      </section>
    </PostShell>
  )
}
