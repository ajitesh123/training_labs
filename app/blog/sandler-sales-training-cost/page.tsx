import Link from 'next/link'
import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, SRC, toc } from './content'
import { SandlerPriceBoardHero } from './figures-hero'
import { ListedPricesSection, PerHourSection, WhyNoPriceSection } from './sections-a'
import { AlternativesSection, CertificationSection, PracticeSection, QuestionsSection, ReinforcementSection } from './sections-b'

const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

export default function SandlerSalesTrainingCostPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Search for Sandler sales training cost and you will find a contact form and a $65,000 franchise fee that has nothing to do with training a team. Local Sandler offices do publish prices, though, on chamber listings, ticket pages and partner stores. We collected every one we could find from 2025 and 2026, then priced a full year."
      />
      <SandlerPriceBoardHero />

      <Section id="quick-answer" title="How much does Sandler sales training cost?">
        <Callout label="Quick answer">
          <p>
            Sandler has <strong>no national price list</strong>: each franchise office sets its own.
            Public listings from 2026 put a <strong>two-day boot camp at $1,950 to $2,999 per
            person</strong>, and a 10-lesson Foundations course at <strong>$2,625</strong>.
          </p>
          <p>
            Most of a year’s cost is <strong>reinforcement</strong>, sold monthly: one 2025 disclosure
            document prices it at $0 to $550 per person a month, and one office sells a coaching community
            at $100 a month. For eight reps, a boot camp plus 11 months of reinforcement can run from
            about $29,000 to $68,000.
          </p>
        </Callout>
        <p>
          The numbers come from listings we opened in December 2026, each linked below with its date. They
          are single offices, not national rates, and that is the point: when the price is set locally,
          the best defense is knowing what other offices charge and what their seats include.
        </p>
        <p>
          If you are comparing Sandler with other programs, our overview of{' '}
          <Link href="/blog/how-much-does-sales-training-cost" className={LINK}>
            what sales training costs
          </Link>{' '}
          covers the wider market. This guide goes deep on Sandler only.
        </p>
      </Section>

      <WhyNoPriceSection />
      <ListedPricesSection />
      <PerHourSection />
      <ReinforcementSection />
      <CertificationSection />
      <AlternativesSection />
      <PracticeSection />
      <QuestionsSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Sandler sales training costs what your local office says it costs, but the market is narrower
          than the silence suggests. A two-day boot camp ran $1,950 to $2,999 a seat in 2026 listings, and
          reinforcement, the part Sandler is built around, ran $100 to $550 a person a month where anyone
          published it.
        </p>
        <p>
          Our recommendation: do not compare seat prices. Ask each office for three numbers in writing,
          the seat, the monthly reinforcement and the minimum term, and divide by the live hours each
          buys. Start with a boot camp and three months of reinforcement, measure whether reps are
          running up-front contracts on real calls, and only then commit to a full year. Between
          sessions, make sure every rep gets repetitions, with a manager, a peer or an AI buyer.
        </p>
        <p>
          If you want to try those repetitions today, you can build a skeptical buyer in{' '}
          <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> with the free minutes and score each call on
          the five elements of an up-front contract.
        </p>
      </Section>

      <CtaBlock
        headline="Get the reps between Sandler sessions"
        body="Practice up-front contracts and the pain funnel with an AI buyer built from your own deals, scored on the checklist your trainer uses, at 11 at night or before a big call. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['how-much-does-sales-training-cost', 'sales-training-roi', 'challenger-sales-training-cost', 'objection-handling-techniques']}
        />
      </section>
    </PostShell>
  )
}
