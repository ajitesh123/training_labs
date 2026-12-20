import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, SRC, toc } from './content'
import { BowTieHero } from './figures-hero'
import { DemoSection, DifferentSection, DiscoverySection, RolesSection } from './sections-a'
import { PracticeSection, PricingSection, ProgramsSection, RenewalSection, WeeklySection } from './sections-b'

export default function SaasSalesTrainingPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most SaaS sales training is laid out like a textbook: prospecting, discovery, demo, close. Revenue in a subscription business keeps moving after the close. Here is what each role should practice from the first call to the renewal, four drills with pass marks, and what the programs cost."
      />
      <BowTieHero />

      <Section id="quick-answer" title="What should SaaS sales training cover?">
        <Callout label="Quick answer">
          <p>
            Good <strong>SaaS sales training</strong> follows the customer past the signature, by role. <strong>SDRs</strong> practice earning
            the meeting. <strong>AEs</strong> practice discovery that finds a dated reason to buy, a demo that follows it, and a pricing call
            that trades instead of discounting. <strong>CSMs or account managers</strong> practice kickoffs, renewals where usage is low, and
            expansion.
          </p>
          <p>
            Buy a method for the gap your calls show, then practice three moments per role every week on your own product. Published course
            prices ran from <strong>free to $3,500 per person</strong> in December 2026.
          </p>
        </Callout>
        <p>
          This guide is for sales leaders, enablement managers and founders at subscription software companies. It does not rank providers.
          It lays out what to practice, in what order, and how to tell if it worked. The stakes are plain in the{' '}
          <ExtLink href={SRC.bridge}>Bridge Group’s 2026 survey</ExtLink>: average AE ramp reached 6.2 months, the longest in the study’s
          history, and only 48% of reps hit their annual quota.
        </p>
      </Section>

      <DifferentSection />
      <RolesSection />
      <DiscoverySection />
      <DemoSection />
      <PricingSection />
      <RenewalSection />
      <ProgramsSection />
      <WeeklySection />
      <PracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          SaaS sales training works when it follows the customer past the signature. Train SDRs to earn the meeting, AEs to run discovery, a
          demo that follows it and a pricing call that trades, and CSMs or account managers to hold renewals and start expansion. Courses
          from free to $3,500 per person can teach the method. None of them will rehearse your renewal with your numbers.
        </p>
        <p>
          Our recommendation: this week, pick three moments per role, write one line and one pass mark for each, and run the 45-minute plan
          for a month. Buy a program only for the method your calls show is missing, and keep the practice going after it ends.
        </p>
      </Section>

      <CtaBlock
        headline="Rehearse the renewal before it happens"
        body="Build AI buyers and customers from your own calls: the skeptical champion, the finance cut, the procurement ask. Reps practice each moment and get scored against your pass marks. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['sales-training-programs-for-companies', 'sales-onboarding-checklist', 'sales-role-play-rubric', 'negotiation-training-for-sales']}
        />
      </section>
    </PostShell>
  )
}
