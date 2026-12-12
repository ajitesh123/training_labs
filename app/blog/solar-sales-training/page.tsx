import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, toc } from './content'
import { RoofQuoteHero } from './figures-hero'
import { BillSection, NumberSection, ObjectionsSection, WhatChangedSection } from './sections-a'
import { IndiaSection, PlanSection, PracticeToolsSection, ProgramsSection, RulesSection } from './sections-b'

export default function SolarSalesTrainingPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="A lot of solar sales training was recorded when the IRS was paying 30% of the bill. That ended, the panels cost the same, and state attorneys general are now reading sales scripts. Here is what to train instead: the bill, the honest number, five objections, the lines you cannot say, and a four-week plan to practice all of it."
      />
      <RoofQuoteHero />

      <Section id="quick-answer" title="What should solar sales training teach in 2026?">
        <Callout label="Quick answer">
          <p>
            Solar sales training in 2026 should teach a rep to <strong>read an electric bill</strong>, state the cost and
            savings <strong>without the 30% federal homeowner credit</strong>, which ended after December 31, 2025, answer{' '}
            <strong>five common objections</strong>, and stay inside the rules on claims and cancellation rights.
          </p>
          <p>
            Published courses cost <strong>A$65 to $1,499</strong>. The practice that makes them stick is 12 sessions of 20
            minutes over four weeks, about <strong>four hours per rep</strong>, with a pass mark each week.
          </p>
        </Callout>
        <p>
          This guide is for owners and sales managers at residential solar companies, and for anyone starting as a rep.
          Prices and rules come from pages we read in December 2026, each linked where it is used. Most of it is about the
          US, with a section on rooftop solar in India. The example lines are ours, and none of this is legal or tax advice.
        </p>
      </Section>

      <WhatChangedSection />
      <BillSection />
      <NumberSection />
      <ObjectionsSection />
      <RulesSection />
      <IndiaSection />
      <ProgramsSection />
      <PlanSection />
      <PracticeToolsSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          The old solar pitch leaned on a tax credit, a scary rate forecast and a price that expired at the door. The first
          is gone, the second can be checked against two old bills, and the third is on a federal list of warning signs.
          What is left is a product that pays back in about eleven years on average, and a homeowner who deserves to hear that
          plainly.
        </p>
        <p>
          Our recommendation: fix the script before you buy a course. Strike the six lines above, replace them, and have
          someone with a legal eye read the result. Then spend four weeks drilling the bill and the number until every rep
          can say “ten dollars a month more in year one” without flinching. Buy a course for product knowledge or doors if
          you need it, and only after asking when it was last updated.
        </p>
      </Section>

      <CtaBlock
        headline="Let reps say the honest number fifty times before a homeowner hears it"
        body="Build a skeptical homeowner from your own market, with their bill, their rate and their brother’s tax credit. Reps practice by voice, and every session is scored on your pass marks. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['objection-handling-script', 'cold-call-practice', 'real-estate-sales-training', 'sales-training-in-hindi']}
        />
      </section>
    </PostShell>
  )
}
