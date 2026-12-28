import Link from 'next/link'
import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { LINK, SRC, meta, post, toc } from './content'
import { PitchCardHero } from './figures-hero'
import { LoanAprSection, ScriptsSection, SixLinesSection, WhyNowSection } from './sections-a'
import { BeforeDialSection, MisSellingSection, ObjectionsSection, PracticeSection } from './sections-b'

export default function SalesPitchInHindiPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Search for a sales pitch in Hindi and you find greetings, product benefits and a close. For insurance, loans and credit cards, that is no longer enough. From 1 January 2027, a bank that sells without the full cost, without explicit consent or with a forced add-on has to refund the customer. Here is a six-line pitch in Hinglish for each product, with the sentence the rules expect in it."
      />
      <PitchCardHero />

      <Section id="quick-answer" title="What is a good sales pitch in Hindi?">
        <Callout label="Quick answer">
          <p>
            A good <strong>sales pitch in Hindi</strong> is six short lines in everyday Hinglish: ask for two minutes, ask two
            need questions, name <strong>one product</strong>, say the <strong>cost in rupees</strong>, say the{' '}
            <strong>one disclosure the regulator expects</strong>, and end with a dated next step.
          </p>
          <p>
            The disclosure changes by product: the <strong>30-day free-look</strong> for insurance, the{' '}
            <strong>waiting period</strong> for health cover, the <strong>APR on the Key Facts Statement</strong> for a personal
            loan, and <strong>fees and consent</strong> for a credit card.
          </p>
        </Callout>
        <p>
          This guide is for telecalling and field sales teams selling insurance, personal loans and credit cards in Hindi-speaking
          markets, and for the trainers who write their scripts. Every rule below comes from an IRDAI, RBI or TRAI document read
          on 28 December 2026. The Hinglish lines are written for this post as examples. They are not legal advice, so run your
          final scripts past compliance.
        </p>
        <p>
          If your team sells something other than financial products, the shape still works. Our{' '}
          <Link href="/blog/objection-handling-script" className={LINK}>
            objection handling script
          </Link>{' '}
          guide covers the replies that follow the pitch.
        </p>
      </Section>

      <WhyNowSection />
      <SixLinesSection />
      <ScriptsSection />
      <LoanAprSection />
      <MisSellingSection />
      <BeforeDialSection />
      <ObjectionsSection />
      <PracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          A sales pitch in Hindi for financial products has the same bones as any good pitch: permission, questions, one product,
          a price and a next step. What changes in 2027 is the fifth line. The free-look, the waiting period, the APR and the
          card’s fees and consent are no longer small print a good caller can skip. Under RBI’s new definition, leaving them out
          is mis-selling, and IRDAI’s complaint numbers show customers already treat it that way.
        </p>
        <p>
          Our recommendation: before 1 January, rewrite each product script into the six lines above, print the must-say line in
          bold, and replace every line from the mis-selling list with its swap. Then have every caller say the script aloud to a
          customer who pushes back, until the fifth line comes out without a pause.
        </p>
        <p>
          To rehearse with a customer who speaks Hinglish and argues the way your customers do, you can build one in{' '}
          <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> with the free minutes.
        </p>
      </Section>

      <CtaBlock
        headline="Rehearse the Hinglish pitch before the first live call"
        body="Turn your term, health, loan and card scripts into voice role plays where an AI customer asks for guarantees and pushes for discounts, and check that every caller says the free-look, the APR and the consent line. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading slugs={['sales-training-in-hindi', 'insurance-sales-objections', 'insurance-sales-training', 'bpo-training-program']} />
      </section>
    </PostShell>
  )
}
