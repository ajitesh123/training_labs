import Link from 'next/link'
import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { LINK, meta, post, toc } from './content'
import { BenefitsGateHero } from './figures-hero'
import { ExamSection, GapSection, OpeningSection, RulesSection, StepsSection } from './sections-a'
import { AiPracticeSection, CalendarSection, NeedsSection, PhrasesSection, ScorecardSection } from './sections-b'

export default function MedicareAgentTrainingPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Medicare agent training usually means one thing: pass the yearly exam. That gets you permission to sell. It does not get you through a call with someone who wants to know about dental in the first ten seconds. Here are the steps and costs for 2027, the call rules that changed in October, and three drills that turn those rules into habits."
      />
      <BenefitsGateHero />

      <Section id="quick-answer" title="What does Medicare agent training involve in 2027?">
        <Callout label="Quick answer">
          <p>
            <strong>Medicare agent training</strong> has three required parts: a state license, a yearly Medicare certification (AHIP at{' '}
            <strong>$175, often $125</strong>, or NABIP at <strong>$100 plus a $3 fee</strong>), and each carrier’s own certification. CMS
            requires at least <strong>85%</strong> on testing; AHIP sets its bar at 90%.
          </p>
          <p>
            The part nobody requires is practice, and it matters more this year. Since <strong>October 1, 2026</strong>, the disclaimer must
            come before any benefits are discussed, and the 48-hour wait after a Scope of Appointment is gone, so the whole sequence can
            happen on one call.
          </p>
        </Callout>
        <p>
          This guide is for new agents and for the managers who train them. The rules come from CMS documents we opened on December 21, 2026.
          Carriers can be stricter, so check yours before you change a script. This is not legal advice. For the wider picture, including life,
          annuity and commercial lines, start with our guide to{' '}
          <Link href="/blog/insurance-sales-training" className={LINK}>
            insurance sales training
          </Link>
          .
        </p>
      </Section>

      <StepsSection />
      <ExamSection />
      <GapSection />
      <RulesSection />
      <OpeningSection />
      <NeedsSection />
      <PhrasesSection />
      <ScorecardSection />
      <CalendarSection />
      <AiPracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Certification proves an agent knows the rules. The October changes test whether they can follow them while an impatient person asks
          about dental. Those are different skills, and only one of them is on the exam.
        </p>
        <p>
          Our recommendation: use January, when the annual rush is over, to rebuild the opening. Have every agent run it until the scope and
          the disclaimer land before any benefit five times in a row. Then move to the full needs list. Keep the must-pass items separate
          from the skill score, and review one real recording per agent a week against the same card. Your next certification opens in summer.
          The habit should already be there.
        </p>
      </Section>

      <CtaBlock
        headline="Practice the first two minutes until they are boring"
        body="Build an AI caller who asks about dental before you finish your name. Agents rehearse the scope, the disclaimer and the full needs list, and get scored on your must-pass items. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['insurance-sales-training', 'call-center-training-program', 'sales-role-play-rubric', 'collections-agent-training']}
        />
      </section>
    </PostShell>
  )
}
