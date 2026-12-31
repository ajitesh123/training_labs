import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, toc } from './content'
import { ProcurementCallHero } from './figures-hero'
import { BaselineSection, BeforeSection, MeasuredSection, TradesSection } from './sections-a'
import { PaymentTermsSection, PracticeSection, RenewalsSection, RepliesSection } from './sections-b'

export default function NegotiateWithProcurementPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Procurement joins late, asks for 15% and has all the time in the world. It also has a savings number to report, and that is your opening. Here is how to negotiate with procurement: find out how the saving is counted, trade every concession for something, price payment terms, and answer the eight lines you will hear."
      />
      <ProcurementCallHero />

      <Section id="quick-answer" title="How do you negotiate with procurement?">
        <Callout label="Quick answer">
          <p>
            To <strong>negotiate with procurement</strong>, treat it as a planned stage of the deal. Before they join, get the
            business buyer to write down why they chose you, agree your walk-away internally, and rank what you can trade by
            what it costs you.
          </p>
          <p>
            On the call, ask <strong>how the saving will be measured</strong>, then answer every request with a trade: a lower
            price for a longer term, longer payment terms for a purchase order by a date, a price cap for a multi-year deal.
            Never move for free.
          </p>
        </Callout>
        <p>
          This guide is for account executives, account managers and founders who sell to companies with a purchasing team. The
          examples use one made-up deal, a $120,000-a-year contract, so the numbers can be checked against each other. The
          research behind them was read on 31 December 2026.
        </p>
      </Section>

      <MeasuredSection />
      <BaselineSection />
      <BeforeSection />
      <TradesSection />
      <PaymentTermsSection />
      <RepliesSection />
      <RenewalsSection />
      <PracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Procurement is measured on savings, so give it a saving it can report and make every part of that saving pay for
          something. Ask how the saving will be counted before you name a final number, keep your largest give for your
          largest ask, and treat payment terms as money. When the line gets hard, ask a question instead of moving.
        </p>
        <p>
          Our recommendation: before your next deal reaches procurement, write a one-page plan with your walk-away, the
          business buyer’s reason in their words, and six ranked trades, each with the sentence you will say. Then rehearse the
          eight lines out loud until every reply starts with “if.” Most of the margin lost to procurement is lost in the first
          ten seconds after a request, and that is the part you can practice.
        </p>
      </Section>

      <CtaBlock
        headline="Rehearse the procurement call before it happens"
        body="Build an AI procurement buyer from your own deal, with your trade list and your walk-away, and practice trading every concession until the replies come without thinking. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['negotiation-training-for-sales', 'objection-handling-techniques', 'meddic-discovery-questions', 'saas-sales-training']}
        />
      </section>
    </PostShell>
  )
}
