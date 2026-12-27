import Link from 'next/link'
import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { LINK, SRC, meta, post, toc } from './content'
import { ShiftManualHero } from './figures-hero'
import { ByShiftSection, IdCheckSection, PoliciesSection, TillSection } from './sections-a'
import { GiftCardSection, LawSection, PracticeSection, TemplateSection, TheftSection } from './sections-b'

export default function RetailTrainingManualPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most free retail training templates list topics: store standards, product, selling, the register, loss prevention. A new associate needs something else: the page that says what to do and what to say when a customer brings back a jacket with no receipt, asks for $2,000 in gift cards while on the phone, or walks out with something unpaid. Here is what to put in a retail training manual, sorted by the shift, with the words for the pages that matter most."
      />
      <ShiftManualHero />

      <Section id="quick-answer" title="What should a retail training manual include?">
        <Callout label="Quick answer">
          <p>
            A <strong>retail training manual</strong> should follow the order of a shift (opening, the floor, the till, peak hours and
            closing), not a list of topics. Each page covers one task with the steps, <strong>the words to say to the customer</strong>, the
            mistake to watch for and a <strong>pass mark a supervisor checks by watching</strong>.
          </p>
          <p>
            The pages that matter most sit at the till: <strong>no-receipt returns, ID checks, gift card scams and suspected theft</strong>
            , because mistakes there cost money, break the law or put someone at risk.
          </p>
        </Callout>
        <p>
          The free templates that rank for this search, such as <ExtLink href={SRC.disprz}>Disprz’s</ExtLink> seven modules and{' '}
          <ExtLink href={SRC.endear}>Endear’s</ExtLink> five, are good at listing what to cover and when. They rarely say what an associate
          should say or do at the counter. This guide fills that in, using the FDA, FTC, OSHA and NRF sources read on December 27, 2026.
          The counter wording is written for this post and is not legal advice.
        </p>
        <p>
          The selling side of the floor (the greeting, discovery, recommending and add-ons) has its own guide:{' '}
          <Link href="/blog/retail-sales-training" className={LINK}>
            retail sales training for new store staff
          </Link>
          . This one covers the rest of the manual.
        </p>
      </Section>

      <ByShiftSection />
      <TillSection />
      <PoliciesSection />
      <IdCheckSection />
      <GiftCardSection />
      <TheftSection />
      <LawSection />
      <TemplateSection />
      <PracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          A retail training manual earns its place at the till. Sort it by the shift, give every task one page with the words and a pass
          mark, and write each policy twice: once for the handbook and once for the counter. Then give the four pages with the most at stake
          (no-receipt returns, the ID check, the gift card scam and suspected theft) the most care.
        </p>
        <p>
          Our recommendation: before a new associate’s first solo shift, have a supervisor watch them do the opening float, one no-receipt
          return, one ID refusal and the gift card line, and sign each page. Put the required training dates on the last page, and review
          every page when a policy, a product line or a law changes.
        </p>
        <p>
          To rehearse the counter conversations before a customer is standing there, you can turn a manual page into a role play in{' '}
          <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> with the free minutes.
        </p>
      </Section>

      <CtaBlock
        headline="Rehearse the hardest till conversations before the first solo shift"
        body="Turn your no-receipt return, ID refusal and gift card scam pages into voice role plays where an AI customer pushes back, and let supervisors check the words before a real customer does. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['retail-sales-training', 'hotel-staff-training-manual', 'motivate-employees-to-complete-training', 'soft-skills-training-for-employees']}
        />
      </section>
    </PostShell>
  )
}
