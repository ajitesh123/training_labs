import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, toc } from './content'
import { PressHero } from './figures-hero'
import { EvidenceSection, NameItSection, RolePlaysSection, TransferSection } from './sections-a'
import { CostSection, ObserverSection, PlanSection, PracticeToolsSection, SelfRatingSection } from './sections-b'

export default function SoftSkillsTrainingForEmployeesPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="“Needs to communicate better.” Everyone has written that in a review, and nobody has ever practiced it, because it does not say what to do. Soft skills training for employees starts working when you turn the comment into a sentence someone could hear, and then have people say it out loud until it comes easily."
      />
      <PressHero />

      <Section id="quick-answer" title="What is soft skills training for employees?">
        <Callout label="Quick answer">
          <p>
            Soft skills training for employees teaches how people work together: asking for help, listening, giving feedback, raising
            problems early. The kind that changes work has three parts: <strong>a behavior you can hear, a five-minute role play, and
            an observer who marks yes or no</strong>.
          </p>
          <p>
            Courses cost <strong>$149 to $2,895 a person</strong> in December 2026. You can run the six role plays below for the price
            of 30 minutes a week, and training the managers alongside their teams matters more than adding hours.
          </p>
        </Callout>
        <p>
          This guide is for HR and learning teams, and for managers who have been told to “do something about soft skills” and would
          like to know what.
        </p>
      </Section>

      <NameItSection />
      <EvidenceSection />
      <TransferSection />
      <RolePlaysSection />
      <ObserverSection />
      <SelfRatingSection />
      <CostSection />
      <PlanSection />
      <PracticeToolsSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Soft skills are called soft because we describe them softly. Once you can say what one sounds like, it is as trainable as a
          spreadsheet formula, and a good deal easier to check.
        </p>
        <p>
          Our recommendation: do not buy anything this month. Take one comment from a recent review, rewrite it until two people would
          agree whether it happened, and run the matching card at your next team meeting with a manager going first. If people are
          still talking about it the next day, do the eight weeks. If you then want a course, pick the one with the most minutes of
          people talking, and send the managers too.
        </p>
      </Section>

      <CtaBlock
        headline="Practice with a colleague who holds something back"
        body="Build an AI colleague from any card on this page: the busy one, the hopeful manager, the one with a real reason they will not mention. People practice out loud, and your four lines do the scoring. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['role-play-exercises-for-managers', 'sales-role-play-rubric', 'why-sales-training-fails', 'role-play-in-teaching']}
        />
      </section>
    </PostShell>
  )
}
