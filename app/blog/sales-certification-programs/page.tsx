import Link from 'next/link'
import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { LINK, meta, post, SRC, toc } from './content'
import { CertificateTraysHero } from './figures-hero'
import { ComparedSection, FreeSection, RealCostSection, RolePlaySection } from './sections-a'
import { InHouseSection, WhichOneSection, WorthItSection } from './sections-b'

export default function SalesCertificationProgramsPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most lists of sales certification programs sort by price and popularity. We read eight providers’ own pages and sorted by a more useful question: what do you have to do to pass? Five ask you to answer questions online, two supervise the exam, and one makes you sell to somebody."
      />
      <CertificateTraysHero />

      <Section id="quick-answer" title="What are the best sales certification programs?">
        <Callout label="Quick answer">
          <p>
            Start free with <strong>HubSpot’s Inbound Sales</strong> certification. If you want a supervised exam,{' '}
            <strong>Salesforce’s Sales Foundations</strong> costs $75. For live classes with role play,{' '}
            <strong>Winning by Design</strong> costs $1,500. The only one of the eight we compared that scores you
            selling to a person is <strong>IPA’s CPSC</strong>, at $2,495.
          </p>
          <p>
            Most sales jobs do not require a certificate. One is most useful early in a career, or when your company
            uses the same method.
          </p>
        </Callout>
        <p>
          All prices and exam rules were read on December 4, 2026. A certificate is one line in a training budget.
          For the rest, see our guide to{' '}
          <Link href="/blog/how-much-does-sales-training-cost" className={LINK}>
            what sales training costs
          </Link>
          .
        </p>
      </Section>

      <ComparedSection />
      <FreeSection />
      <RolePlaySection />
      <RealCostSection />
      <WorthItSection />
      <InHouseSection />
      <WhichOneSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Sales certification programs mostly test whether you remember a method. That has value: a shared
          vocabulary, a structure for your first calls, a line on a thin resume. It is not evidence that you can
          hold a price when a buyer goes quiet.
        </p>
        <p>
          Our recommendation: take HubSpot’s free certification this week and Salesforce’s $75 exam if you want
          something supervised. Pay four figures only for a program that puts you in live role plays, or when your
          employer pays and uses that method. Then spend at least as many hours practicing as you spent studying,
          because that is the part an interviewer or a buyer will hear.
        </p>
        <p>
          You can do those hours with a colleague, a manager, or an AI buyer in{' '}
          <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink>, which starts with 25 free minutes.
        </p>
      </Section>

      <CtaBlock
        headline="Make “certified” mean they can do the call"
        body="Set up a scored role play as the gate your reps have to pass, with a buyer built from your own objections and the must-do moves your managers agreed. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['how-much-does-sales-training-cost', 'sandler-sales-training-cost', 'sales-role-play-interview', 'sales-role-play-rubric']}
        />
      </section>
    </PostShell>
  )
}
