import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, SRC, toc } from './content'
import { BuyerPathHero } from './figures-hero'
import {
  AgreementSection,
  CommissionSection,
  ConversationsSection,
  LicenseSection,
  PracticePlanSection,
  ProgramsSection,
  RolePlaysSection,
} from './sections'

export default function RealEstateSalesTrainingPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="The license proves an agent knows contracts and agency law. It does not prove they can explain their fee to a first-time buyer before the first tour, or keep a seller talking when another agent quoted less. Here is what real estate sales training should add, what the well-known programs cost, and the six conversations worth practicing every month."
      />
      <BuyerPathHero />

      <Section id="quick-answer" title="What is real estate sales training?">
        <Callout label="Quick answer">
          <p>
            Real estate sales training teaches licensed agents the conversations that bring in business:{' '}
            <strong>sphere and referral calls</strong>, the <strong>buyer consultation and written agreement</strong>,
            the <strong>listing appointment</strong>, <strong>pricing talks</strong>, the{' '}
            <strong>commission question</strong> and <strong>offer negotiation</strong>. It starts where the
            pre-licensing course stops.
          </p>
          <p>
            Published programs run from about <strong>$20 a month</strong> for video memberships to{' '}
            <strong>$749 to $1,500 a month</strong> for one-to-one coaching. Whatever you buy, add short
            role plays two or three times a week, because the buyer agreement required since August 2024
            puts your fee on the table in the very first meeting.
          </p>
        </Callout>
        <p>
          The path at the top shows why. A buyer meets an agent through a referral or a past deal, has one
          consultation, and since the{' '}
          <ExtLink href={SRC.narAgreements}>NAR settlement practice changes</ExtLink> must sign an
          agreement that states the fee before touring anything. Each box is a conversation. Real estate
          sales training is mostly about getting each of those conversations right, and the rest of this
          guide takes them in order.
        </p>
      </Section>

      <LicenseSection />
      <ConversationsSection />
      <AgreementSection />
      <ProgramsSection />
      <CommissionSection />
      <RolePlaysSection />
      <PracticePlanSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Real estate sales training is everything the license leaves out: the referral call, the first
          consultation, the fee said out loud, the listing appointment and the negotiation. Published
          programs range from about $20 a month for a video library to $1,500 a month for one-to-one
          coaching, and the right one depends on whether you need content or a person holding you to a plan.
        </p>
        <p>
          Our recommendation: start with a low-cost course or your brokerage’s program, and from the first
          week run three short role plays a week on the six conversations above, with the buyer agreement
          and the commission question first. Review one recording a week with a mentor or broker. Buy
          coaching once there is a business to coach, and judge any program by how many repetitions of
          those conversations it gives you in its first 90 days.
        </p>
        <p>
          If you want to try the buyer agreement conversation on a skeptical client first, you can run it
          against an AI buyer in <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> with the free minutes.
        </p>
      </Section>

      <CtaBlock
        headline="Rehearse the fee conversation before the first tour"
        body="Agents practice the buyer agreement, the listing appointment and the commission question with an AI client built from your broker’s scripts, scored on your checklist, between showings. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['objection-handling-techniques', 'insurance-sales-training', 'cold-call-practice', 'how-much-does-sales-training-cost']}
        />
      </section>
    </PostShell>
  )
}
