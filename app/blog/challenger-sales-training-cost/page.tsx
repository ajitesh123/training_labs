import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, SRC, toc } from './content'
import { PriceSheetHero } from './figures-hero'
import { ComparablesSection, PublishedSection, QuoteDriversSection } from './sections-a'
import { CheaperSection, QuestionsSection, TeamTimeSection, WhatYouBuySection } from './sections-b'

export default function ChallengerSalesTrainingCostPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Look up what Challenger sales training costs and you reach a demo form. Challenger quotes every engagement, so the useful work happens before the call: knowing what is published, which choices push a quote up or down, what comparable programs charge, and what the training will cost in your team’s hours."
      />
      <PriceSheetHero />

      <Section id="quick-answer" title="How much does Challenger sales training cost?">
        <Callout label="Quick answer">
          <p>
            Challenger sales training has <strong>no published price</strong>. Its Foundations courses, the Activation
            platform and its workshops are all quoted per engagement. The only Challenger product with a list price is the
            book, <strong>The Challenger Sale, at $34</strong> in hardcover.
          </p>
          <p>
            To judge a quote, compare it with programs that publish: <strong>$297 to $3,970</strong> at MEDDIC Academy,{' '}
            <strong>$1,500</strong> for a Winning by Design open course, <strong>$2,095 to $2,995</strong> for a Dale
            Carnegie seat. Then add your team’s time: a two-day workshop costs about <strong>$538 per rep</strong> in
            wages alone.
          </p>
        </Callout>
        <p>
          We read Challenger’s training and course pages on December 7, 2026, and every price in this guide links to the
          page it came from. Where Challenger publishes nothing, we say so rather than repeat estimates from other sites.
        </p>
      </Section>

      <PublishedSection />
      <QuoteDriversSection />
      <ComparablesSection />
      <TeamTimeSection />
      <WhatYouBuySection />
      <CheaperSection />
      <QuestionsSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Challenger sales training cost is not public, and nobody outside a quote can tell you the number. What you can
          know is the shape of it: the book at $34, published comparables from $297 to about $3,000 a seat, four choices
          that push a quote up or down, and team hours that, in our example rollout, add about two thirds again on top
          of the fee.
        </p>
        <p>
          Our recommendation: if your deals are complex and stall in no decision, start cheap. Have the team read the
          book, write one commercial insight per segment, and practice teach, tailor and take control weekly for a month.
          If that stalls, ask Challenger for the smallest shape that fills the gap, priced per participant per delivery
          day, with reinforcement on its own line and a pilot team first. If your sales close in one call, put the budget
          into a method built for that instead.
        </p>
        <p>
          To try the three moves before any quote arrives, you can brief an AI buyer in{' '}
          <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> as a skeptical ops director and practice with the free
          minutes.
        </p>
      </Section>

      <CtaBlock
        headline="Practice the Challenger moves before you buy the workshop"
        body="Reps rehearse teaching an insight, tailoring it to finance and holding the line on a discount request with an AI buyer built from your own deals, scored on the same rubric every time. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['sandler-sales-training-cost', 'how-much-does-sales-training-cost', 'sales-certification-programs', 'sales-training-roi']}
        />
      </section>
    </PostShell>
  )
}
