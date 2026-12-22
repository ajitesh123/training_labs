import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, SRC, toc } from './content'
import { KitchenTableHero } from './figures-hero'
import { OneAgentSection, OrderSection, ScriptSection } from './sections-a'
import { ChecklistSection, ObjectionsSection, PracticeSection, TermsSection } from './sections-b'

export default function ListingPresentationPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most listing presentation advice is about slides. The seller is deciding something else: whether the agent they called is as good as they heard. Here is an order that starts with the seller, what to say at each step, what NAR’s rules now require you to say about the fee, and how to rehearse the parts where sellers push back."
      />
      <KitchenTableHero />

      <Section id="quick-answer" title="What is a listing presentation?">
        <Callout label="Quick answer">
          <p>
            A <strong>listing presentation</strong> is the meeting where a homeowner decides whether to hire you to sell their home. The
            order that works starts with the seller: their goals, then comparable sales and a price range, a net sheet, your marketing plan,
            the terms, and a request for a decision. Plan for <strong>about 45 minutes</strong>.
          </p>
          <p>
            Two rule changes belong in it. Since <strong>August 17, 2024</strong>, listing agreements must say that commissions are{' '}
            <strong>not set by law and fully negotiable</strong>, and any payment to a buyer’s agent needs a written disclosure and the seller’s approval.
            Since March 2025, sellers can choose an office exclusive or delayed marketing listing, with a signed disclosure.
          </p>
        </Callout>
        <p>
          This guide is for listing agents, new and experienced, and for the brokers who coach them. The numbers come from pages we opened on
          December 22, 2026, mainly NAR’s <ExtLink href={SRC.narProfile}>2026 Profile of Home Buyers and Sellers</ExtLink> and its rules on
          compensation and listing options. The example lines are ours. Check your state’s forms and your local MLS before you use them; this
          is not legal advice.
        </p>
      </Section>

      <OneAgentSection />
      <OrderSection />
      <ScriptSection />
      <TermsSection />
      <ObjectionsSection />
      <ChecklistSection />
      <PracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          A listing presentation is usually not a competition. Four in five sellers call one agent, and they choose on reputation and honesty
          far more than on the fee. The meeting is theirs to lose confidence in, so build it to keep that confidence: the seller talks first,
          every number is on a paper they can hold, and the fee is said plainly next to what they keep.
        </p>
        <p>
          Our recommendation: rewrite your presentation in the seller-first order, with a net sheet at three prices and the
          negotiable-commission line spoken, not just printed. Then rehearse the four rounds, starting with the price talk against a seller
          who already has a higher number. That is the conversation most likely to go wrong at the table, and the easiest one to practice
          away from it.
        </p>
      </Section>

      <CtaBlock
        headline="Rehearse the price talk before the kitchen table"
        body="Agents practice the listing presentation with an AI seller built from your comps and fee policy, who pushes on price, commission and a private listing, and gets scored on your must-pass items. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading slugs={['real-estate-sales-training', 'objection-handling-script', 'negotiation-training-for-sales', 'sales-role-play-rubric']} />
      </section>
    </PostShell>
  )
}
