import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, toc } from './content'
import { CallTimelineHero } from './figures-hero'
import { DialSection, ExpiredSection, FsboSection, ShapeSection } from './sections-a'
import { BuyerSection, CommissionSection, PracticeSection, PriceSection, ScoringSection } from './sections-b'

export default function RealEstateObjectionHandlingScriptsPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most real estate objection handling scripts stop at the first reply. Real calls do not: the owner pushes back a second time, and federal rules decide some of what you may say. Here are twelve scripts for expired, FSBO, commission and buyer calls, each with the second push, the line never to say and pass marks, plus the Do Not Call check to run before you dial."
      />
      <CallTimelineHero />

      <Section id="quick-answer" title="What is a real estate objection handling script?">
        <Callout label="Quick answer">
          <p>
            A <strong>real estate objection handling script</strong> is a short, two-round answer to one thing clients say: acknowledge it,
            ask one question, then meet the <strong>second push</strong> with one specific offer, such as three recent sales sent by text.
            Below are twelve: three for expired listings, three for FSBO sellers, two on commission, three for buyers and one price
            reduction call.
          </p>
          <p>
            Before any expired or FSBO call, <strong>check the number against the Do Not Call Registry</strong>. The FCC treats an agent’s
            call offering services to an owner as a telephone solicitation.
          </p>
        </Callout>
        <p>
          The scripts, names and example numbers are ours. The rules and statistics come from FCC, FTC and NAR pages we read on December
          24, 2026. Fit the wording to your market and your brokerage’s forms.
        </p>
      </Section>

      <ShapeSection />
      <DialSection />
      <ExpiredSection />
      <FsboSection />
      <CommissionSection />
      <BuyerSection />
      <PriceSection />
      <ScoringSection />
      <PracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          A real estate objection handling script earns its place when it survives the second push. Each of the twelve here asks before it
          answers, offers one thing the client can check, and has a line it never says. Three of those lines are must-pass, and one rule
          sits in front of every prospecting call: the Do Not Call check.
        </p>
        <p>
          Our recommendation: start with scripts 6, 7 and 9, because they carry the rules, and practice them until the second reply comes
          out without thinking. Then add the expired and FSBO scripts before your next calling block, and set the price review date at
          every listing appointment so script 12 is a meeting, not a surprise.
        </p>
      </Section>

      <CtaBlock
        headline="Rehearse the second push before the owner says it"
        body="Turn any script above into an AI expired owner, FSBO seller or wary buyer who pushes back twice and scores each run against your pass marks, so the reply is ready before the call. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading slugs={['listing-presentation', 'real-estate-sales-training', 'objection-handling-techniques', 'cold-call-practice']} />
      </section>
    </PostShell>
  )
}
