import Link from 'next/link'
import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { LINK, meta, post, toc } from './content'
import { JobPostingHero } from './figures-hero'
import { MeasuresSection, PaySection, TemplateSection, WhatTheyDoSection } from './sections-a'
import { InterviewSection, RequirementsSection, WorkSampleSection } from './sections-b'

export default function EnablementManagerJdPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most sales enablement manager job descriptions list duties: own onboarding, build content, partner with stakeholders. They say nothing about what winning looks like, so every applicant fits. Here is a template that names the measures, the limits and the pay, and an interview that tests each line."
      />
      <JobPostingHero />

      <Section id="quick-answer" title="What goes in a sales enablement manager job description?">
        <Callout label="Quick answer">
          <p>
            A good <strong>sales enablement manager job description</strong> names the sellers the role supports, what it owns and
            what it does not, two measures with today’s numbers, what the first 90 days should deliver, what the person can decide
            alone, the reporting line and the pay range.
          </p>
          <p>
            Then test every line in the interview: one structured question per line, plus a 60-minute work sample in which the
            candidate designs and runs a certification. US base pay runs about $111,500 to $130,200 for the middle half of the
            market (Salary.com, December 2026).
          </p>
        </Callout>
        <p>
          This guide is for sales leaders and recruiters hiring a first or second enablement manager. The template uses a made-up
          software company with 32 sellers, and every survey and salary figure was read on 2 January 2027. For what the person
          should build first once hired, our{' '}
          <Link href="/blog/sales-onboarding-checklist" className={LINK}>
            sales onboarding checklist
          </Link>{' '}
          is a good starting brief.
        </p>
      </Section>

      <WhatTheyDoSection />
      <TemplateSection />
      <MeasuresSection />
      <PaySection />
      <RequirementsSection />
      <InterviewSection />
      <WorkSampleSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          A sales enablement manager job description fails when it describes activity. The role touches so much that a list of
          duties fits everyone who has ever built a slide deck for sellers. What separates a useful posting is three lines most
          templates skip: the measures with today’s numbers, what the role does not own, and what the person may decide alone.
        </p>
        <p>
          Our recommendation: write those three lines first, post a real pay range, and build the interview straight from the
          posting, one structured question per line. Put the work sample last and give it a floor, because designing and running
          a fair certification is the clearest preview of the job you will get before the person starts.
        </p>
      </Section>

      <CtaBlock
        headline="Give your new enablement manager a practice floor on day one"
        body="Turn your top objections and discovery calls into AI buyer role plays with your own pass marks, so certification runs every quarter without booking every manager’s calendar. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['sales-enablement-vs-sales-training', 'sales-onboarding-checklist', 'sales-certification-programs', 'sales-training-roi']}
        />
      </section>
    </PostShell>
  )
}
