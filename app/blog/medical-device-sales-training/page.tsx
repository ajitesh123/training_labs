import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, toc } from './content'
import { TheatreWalkHero } from './figures-hero'
import { CostSection, DoorSection, OffLabelSection, OrRulesSection } from './sections-a'
import { CommitteeSection, ConversationsSection, MathSection, PlanSection, PracticeToolsSection } from './sections-b'

export default function MedicalDeviceSalesTrainingPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most medical device sales training teaches anatomy, terminology and how to get hired. Then you are standing in an operating room, a nurse asks you to open a box, and the right answer is no. This guide covers what the courses cost, what you may do in that room, who decides whether the hospital buys, and how to practice all of it in 90 days."
      />
      <TheatreWalkHero />

      <Section id="quick-answer" title="What does medical device sales training involve?">
        <Callout label="Quick answer">
          <p>
            Medical device sales training covers four things: the <strong>clinical basics</strong>, your{' '}
            <strong>product</strong>, the <strong>rules</strong> of the operating room and of what you can claim, and the{' '}
            <strong>conversations</strong> with surgeons, nurses and hospital buyers. Career courses cost{' '}
            <strong>$499 to $19,495</strong> in December 2026. Employers normally train new hires on their own products.
          </p>
          <p>
            Most programs are strong on the first two. The last two go wrong in front of customers, so practice those out loud:
            declining a request, handing over an off-label question, and briefing the clinician who will speak for you.
          </p>
        </Callout>
        <p>
          It is written for new device reps and for the managers who train them. We read the programs’ own pages and the
          statements from the surgical and nursing associations in December 2026. It is not legal or regulatory advice, and
          your company’s policy comes first.
        </p>
      </Section>

      <CostSection />
      <DoorSection />
      <OrRulesSection />
      <OffLabelSection />
      <CommitteeSection />
      <MathSection />
      <ConversationsSection />
      <PlanSection />
      <PracticeToolsSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          A device rep’s influence comes from being useful in a room where they have no authority. That is an odd position to
          train for, and most medical device sales training does not try. It teaches the knowledge and leaves the behavior to
          the first few cases.
        </p>
        <p>
          Our recommendation: if you are paying your own way in, buy the cheapest course that gives you the vocabulary, and only
          pay five figures if you need the campus, the instruments and the introductions. If you run a team, put two gates in
          the first 90 days. Nobody covers a case until they get all six requests right, cold, and nobody forecasts a hospital
          until their sponsor can explain the math without them.
        </p>
      </Section>

      <CtaBlock
        headline="Let them say no to a surgeon here first"
        body="Build the surgeon in a hurry, the off-label question and the supply chain call as AI role plays, with your approved answers as the pass mark. Reps practice by voice before their first case. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['healthcare-sales-training', 'pharmaceutical-sales-training', 'negotiation-training-for-sales', 'sales-onboarding-checklist']}
        />
      </section>
    </PostShell>
  )
}
