import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, SRC, toc } from './content'
import { ProgramsSieveHero } from './figures-hero'
import { AfterSection, GapSection, KindsSection, ShapeSection } from './sections-a'
import { PilotSection, PracticeSection, QuestionsSection, ScorecardSection } from './sections-b'

export default function SalesTrainingProgramsForCompaniesPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most lists of sales training programs for companies rank providers by reputation. That is the wrong order to choose in. Start with what is breaking on your own calls, match the program to the size of your team, and buy the weeks after the workshop, not just the workshop. Here is a five-step way to do it, with the published prices that exist."
      />
      <ProgramsSieveHero />

      <Section id="quick-answer" title="How do you choose a sales training program for your company?">
        <Callout label="Quick answer">
          <p>
            <strong>Listen to ten recent calls</strong> and name the one behavior that goes wrong. <strong>Shortlist only programs built for that gap</strong>{' '}
            and sold in a shape that fits your team size. Ask each finalist what happens in the <strong>90 days after</strong> the first session,
            score them on one weighted sheet, and <strong>pilot with one team</strong> before you buy for everyone.
          </p>
          <p>
            Published prices run from about $195 for a single module to $50,000 for a dedicated team engagement, and many large providers quote
            only on request. Only 4 of 51 programs in one December 2026 directory build reinforcement in, so plan that part yourself.
          </p>
        </Callout>
        <p>
          This guide is for sales leaders and enablement or HR teams buying training for a team of five to a few hundred reps. It does not rank
          providers. The good ones are good at different things, and the comparisons by{' '}
          <ExtLink href={SRC.kayvon}>Kayvon Kay</ExtLink> and <ExtLink href={SRC.pitchmonster}>PitchMonster</ExtLink> already list them. This is
          the part those lists leave to you: how to decide.
        </p>
      </Section>

      <GapSection />
      <KindsSection />
      <ShapeSection />
      <AfterSection />
      <ScorecardSection />
      <QuestionsSection />
      <PilotSection />
      <PracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          The best sales training program for your company is the one that fixes the behavior your reps get wrong on calls, in a shape that fits
          your team, with a plan for the weeks after the first session. A famous method bought for the wrong gap, or a strong workshop with
          nothing after it, will look fine on the invoice and change very little on calls.
        </p>
        <p>
          Our recommendation: this week, listen to ten calls and write the one behavior down. Shortlist two or three programs of the kind that
          fixes it, ask each to show you week three and week nine, score them on the weighted sheet, and run the winner with one team while you
          count the behavior before and after. Then decide whether to buy for everyone.
        </p>
      </Section>

      <CtaBlock
        headline="Buy the method, then plan the practice"
        body="Reps rehearse the exact behavior your program teaches, against an AI buyer built from your own calls and objections, and managers review the attempts that matter between sessions. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading slugs={['why-sales-training-fails', 'sales-training-roi', 'sales-certification-programs', 'sales-onboarding-checklist']} />
      </section>
    </PostShell>
  )
}
