import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, toc } from './content'
import { HandbookHero } from './figures-hero'
import { BuyersSection, MathSection, SkilledSection, TradeSection } from './sections-a'
import { EvidenceSection, PlanSection, PracticeToolsSection, ProgramsSection, SilenceSection, StepsSection } from './sections-b'

export default function NegotiationTrainingForSalesPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Your buyer may have a manual that tells them to ignore your first no, stay quiet after you name a price and call you back in the last week of the quarter. Good negotiation training for sales starts with that manual. We read four of them, checked the research on what skilled negotiators do, and turned both into drills you can run in 15 minutes."
      />
      <HandbookHero />

      <Section id="quick-answer" title="What is negotiation training for sales?">
        <Callout label="Quick answer">
          <p>
            Negotiation training for sales teaches reps what to do after the buyer wants the product and starts pressing on price
            and terms. The skills that matter are few: <strong>plan a range, ask before you answer, trade instead of give, shrink
            each step, and stop talking after the price</strong>.
          </p>
          <p>
            Courses cost <strong>$295 to $5,497 a person</strong> in December 2026, and team programs are quoted. Whatever you buy,
            the part that works is practice: about 15 minutes a week per rep for five weeks, against someone who negotiates like a
            trained buyer.
          </p>
        </Callout>
        <p>
          This guide is for sales managers and enablement leads whose team sells well and then gives the margin back at the end.
        </p>
      </Section>

      <BuyersSection />
      <SkilledSection />
      <MathSection />
      <TradeSection />
      <StepsSection />
      <SilenceSection />
      <EvidenceSection />
      <ProgramsSection />
      <PlanSection />
      <PracticeToolsSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Reps do not give discounts because they lack courage. They give them because the buyer has rehearsed this conversation
          and they have not. The gap is a handful of habits, and each one can be heard on a recording.
        </p>
        <p>
          Our recommendation: do not start with a course. Pull five closed deals per rep and write down what you got back for
          every concession. Run the trade drill this week, because it is the cheapest and it changes the next call. If the team
          still struggles after five weeks, buy a program, and choose the one that has them negotiating for the most minutes.
        </p>
      </Section>

      <CtaBlock
        headline="Practice against a buyer who read the manual"
        body="Build an AI buyer that ignores the first no, goes quiet after the price and mentions your quarter end. Reps practice by voice, and you score one thing: what they got back. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['objection-handling-techniques', 'why-sales-training-fails', 'sales-role-play-rubric', 'medical-device-sales-training']}
        />
      </section>
    </PostShell>
  )
}
