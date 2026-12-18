import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, SRC, toc } from './content'
import { CertificatesHero } from './figures-hero'
import { ComparedSection, ProvesSection, QuoteOnlySection, WeeksSection } from './sections-a'
import { IcfSection, InHouseSection, WatchedSection, WhichSection } from './sections-b'

export default function SalesCoachingCertificationPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="A sales coaching certification can cost $197 or $9,000, and the title on the certificate is the same. What differs is what you had to do to earn it. Here are the programs we could price, what each one checks, the ICF route, and how to certify your own managers."
      />
      <CertificatesHero />

      <Section id="quick-answer" title="What is the best sales coaching certification?">
        <Callout label="Quick answer">
          <p>
            Ask what the certificate proves. Most are earned by <strong>finishing lessons or passing a quiz</strong>, for $197 to $599 online.
            A few make someone <strong>watch you coach</strong>: the Institute of Sales Coaching’s Level 1 (<strong>£2,250</strong>, ten live
            sessions, logged coaching, a live assessed role play) and the ICF’s ACC credential for coaching in general.
          </p>
          <p>
            If you manage a sales team, the most useful certification may be one you run: a senior leader <strong>watches each manager coach
            a real rep</strong> two or three times and scores it against a short rubric.
          </p>
        </Callout>
        <p>
          Most lists of sales coaching courses, such as the <ExtLink href={SRC.croClub}>CRO Club’s list of fourteen</ExtLink>, sort programs by
          topic and price. That helps you shop, but not judge. This guide sorts them by the one thing a certificate can vouch for, and is written
          for two readers: sales managers who coach a team, and people who want to coach for a living.
        </p>
      </Section>

      <ProvesSection />
      <ComparedSection />
      <QuoteOnlySection />
      <WeeksSection />
      <WatchedSection />
      <IcfSection />
      <InHouseSection />
      <WhichSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Sales coaching certification is a crowded shelf with one useful dividing line. On one side are certificates for finishing, remembering
          or building, from $197 to $9,000. On the other are the few that make someone watch you coach, which in our search meant the Institute
          of Sales Coaching for sales and the ICF for coaching in general.
        </p>
        <p>
          Our recommendation: if you are learning to coach, start cheap and spend the difference on being watched. If you lead managers, write a
          five-line rubric, watch each of them coach a real rep three times this quarter, and certify the ones who pass every line. It costs
          less than any course on this page and tells you more than all of them.
        </p>
      </Section>

      <CtaBlock
        headline="Practice the coaching conversation before the real one"
        body="Managers rehearse a debrief with an AI rep who gets defensive, goes quiet or blames the buyer, scored against your coaching rubric. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading slugs={['sales-coaching-framework', 'sales-coaching-techniques', 'sales-certification-programs', 'role-play-exercises-for-managers']} />
      </section>
    </PostShell>
  )
}
