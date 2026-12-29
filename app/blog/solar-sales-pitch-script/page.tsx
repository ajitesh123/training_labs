import Link from 'next/link'
import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { LINK, SRC, meta, post, toc } from './content'
import { FourMomentsHero } from './figures-hero'
import { DoorSection, FourMomentsSection, PhoneSection } from './sections-a'
import { FollowUpSection, PracticeSection, SignatureSection, TableSection } from './sections-b'

export default function SolarSalesPitchScriptPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="A solar sales pitch script is not one speech. It is four short conversations: the door, the phone, the kitchen table and the follow-up. Each has one job and one line the rep has to say. Here is each one word for word, written for 2026, when the homeowner tax credit is gone and a vague opener can break the telemarketing rules."
      />
      <FourMomentsHero />

      <Section id="quick-answer" title="What is a good solar sales pitch script in 2026?">
        <Callout label="Quick answer">
          <p>
            A good <strong>solar sales pitch script</strong> splits the sale into four moments. At the <strong>door</strong>,
            get a year of bills and a time with every owner. On the <strong>phone</strong>, say who is selling, that it is
            a sales call, and what you sell. At the <strong>kitchen table</strong>, show today’s bill, then the price{' '}
            <strong>with no federal tax credit in it</strong>. At the <strong>signature</strong>, say the cancellation
            deadline out loud.
          </p>
          <p>
            The homeowner credit ended for systems installed after December 31, 2025. A 2026 script that still says “30%
            off” is making a false claim.
          </p>
        </Callout>
        <p>
          This guide is for door-to-door and appointment-setting reps, the closers who run the kitchen table, and the sales
          managers who write their scripts. Every rule below comes from an IRS, FTC, EIA or California page read on 29
          December 2026. The scripts are written for this post as examples. They are not legal advice, so have counsel in
          your state read your final version.
        </p>
        <p>
          The pages that rank for this search, such as <ExtLink href={SRC.coldOpen}>Cold Open’s door script</ExtLink> and{' '}
          <ExtLink href={SRC.ecanvasser}>Ecanvasser’s 2026 guide</ExtLink>, are strong on the door, and Ecanvasser already
          warns reps off the 30% line. Neither covers what the telemarketing rules require in a phone opener, or the
          cancellation talk at the signature. Those are the parts that can turn a sale into a refund.
        </p>
      </Section>

      <FourMomentsSection />
      <DoorSection />
      <PhoneSection />
      <TableSection />
      <SignatureSection />
      <FollowUpSection />
      <PracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          A solar sales pitch script that works in 2026 is short at the door, plain on the phone, slow at the table and
          careful at the signature. The order matters more than the wording: bill before price, price before financing, and
          the cancellation date before the pen.
        </p>
        <p>
          Our recommendation: rewrite your script into the four moments above, put the must-say line for each in bold, and
          delete every line that mentions the 30% federal credit as the homeowner’s. Then have each rep run the four drills
          until the price comes out without the credit and the cancellation date comes out right, every time. For the training
          plan around the script, see our{' '}
          <Link href="/blog/solar-sales-training" className={LINK}>
            solar sales training
          </Link>{' '}
          guide.
        </p>
      </Section>

      <CtaBlock
        headline="Rehearse the door and the table before the first knock"
        body="Turn this script into voice role plays where an AI homeowner rents, asks about the 30% credit, or wants to sign without reading, and check that every rep says the price and the cancellation date right. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading slugs={['solar-sales-training', 'objection-handling-script', 'cold-call-practice', 'real-estate-objection-handling-scripts']} />
      </section>
    </PostShell>
  )
}
