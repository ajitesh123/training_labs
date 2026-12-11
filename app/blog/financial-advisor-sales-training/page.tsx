import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, SRC, toc } from './content'
import { ClientFileHero } from './figures-hero'
import { ConversationsSection, FeesSection, WhyDifferentSection } from './sections-a'
import { ComplianceSection, PlanSection, PracticeToolsSection, ProgramsSection, ReferralsSection } from './sections-b'

export default function FinancialAdvisorSalesTrainingPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most financial advisor sales training is either a license exam, which teaches the rules, or a workshop, which teaches a method. Neither has an advisor say the fee out loud to a nervous couple until it sounds natural. Here are the six client conversations worth training, a stronger line for each, the lines compliance will stop, what programs cost and a six-week plan to practice them."
      />
      <ClientFileHero />

      <Section id="quick-answer" title="What should financial advisor sales training cover?">
        <Callout label="Quick answer">
          <p>
            Financial advisor sales training should cover six conversations: the prospect who <strong>already has an
            advisor</strong>, the <strong>first meeting</strong>, the <strong>fee</strong>, the{' '}
            <strong>rollover recommendation</strong>, the call after a <strong>market drop</strong> and the{' '}
            <strong>referral moment</strong>. Each needs a line the advisor has rehearsed and a pass mark, inside the
            limits of FINRA Rule 2210 and Regulation Best Interest: no promises, no predictions.
          </p>
          <p>
            The one program we found with a published price lists <strong>$900 to $2,500 a year</strong> for a
            membership with scripts and coaching; most firms quote custom work. The practice is cheap: <strong>18 sessions of 20 minutes</strong>{' '}
            over six weeks, about six hours of an advisor’s time.
          </p>
        </Callout>
        <p>
          This guide is for practice owners, branch managers and the people who onboard new advisors at RIAs, banks and
          broker-dealers. Figures and prices come from pages we read in December 2026, each linked where it is used.
          The example lines and pass marks are ours, and none of this is legal or compliance advice: run your scripts
          past your own compliance team.
        </p>
      </Section>

      <WhyDifferentSection />
      <ConversationsSection />
      <FeesSection />
      <ComplianceSection />
      <ReferralsSection />
      <ProgramsSection />
      <PlanSection />
      <PracticeToolsSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Financial advisor sales training is not short of method. Licensing covers the rules, and a dozen programs
          will teach a discovery process. What new advisors lack is rehearsal of six specific conversations, said out
          loud often enough that the strong line comes out under pressure and the promissory one does not.
        </p>
        <p>
          Our recommendation: keep licensing and whatever method your firm already uses, and add six weeks of short
          practice, one conversation at a time, with the pass marks above and compliance as a gate. Spend money on a
          program only if it includes live practice; judge a quote by repetitions per advisor, not by hours of content.
          Then train the referral sentence, not the referral ask, and say every fee in dollars.
        </p>
        <p>
          If you want a nervous retiree who never tires of asking “should we get out?”, you can build one from your own
          playbook in <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> and score each session against these six
          conversations with the free minutes.
        </p>
      </Section>

      <CtaBlock
        headline="Rehearse the fee conversation before a real client hears it"
        body="New advisors practice the first meeting, the fee, the rollover and the market-drop call with an AI client built from your playbook, scored on your pass marks every time. Managers review one recording a week instead of playing the client. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['insurance-sales-training', 'sales-role-play-rubric', 'objection-handling-techniques', 'sales-coaching-techniques']}
        />
      </section>
    </PostShell>
  )
}
