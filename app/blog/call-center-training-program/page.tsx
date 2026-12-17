import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, toc } from './content'
import { TenLessonsHero } from './figures-hero'
import { CountSection, IrsSection, PlanSection, WaitingSection } from './sections-a'
import { AiPracticeSection, CostSection, EvidenceSection, HandoverSection, LessonSection } from './sections-b'

export default function CallCenterTrainingProgramPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Two people start on Monday. Ten lessons later, one of them can answer the phone and the other can’t, and nobody was lazy. A call center training program is mostly a question of order, and a lot of them have it backwards."
      />
      <TenLessonsHero />

      <Section id="quick-answer" title="What is the best way to structure a call center training program?">
        <Callout label="Quick answer">
          <p>
            Build it around <strong>calls, not subjects</strong>. Count what customers ring about. Take the most common call and teach all of it:
            the security check, the screen, the rule, the words and the note. Put new hires on <strong>that call only</strong>, live, at the
            start of week two. Then add the next one.
          </p>
          <p>
            Five call types in <strong>four weeks</strong> is a realistic pace for ordinary customer service. People move on when they get{' '}
            <strong>five practice calls in a row</strong> right, and not when the calendar says so.
          </p>
        </Callout>
        <p>
          This is for a manager or trainer who hires a few people at a time for an in-house team, on the phones for a shop, a utility, a clinic or
          a software company.
        </p>
      </Section>

      <WaitingSection />
      <IrsSection />
      <CountSection />
      <PlanSection />
      <LessonSection />
      <EvidenceSection />
      <HandoverSection />
      <CostSection />
      <AiPracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Subject-by-subject training is easier to run. The slides exist, the trainer knows the running order, and everybody finishes on the same
          Friday. Then the phones open, and it turns out that a month of lessons has not produced one whole call.
        </p>
        <p>
          Our recommendation: this week, count 200 calls and find your tallest pile. With your next new hire, teach that one call and nothing else
          until they get five in a row, then let them take it. You will know by the second Monday whether it works, which is sooner than the old
          way would have let them say hello.
        </p>
      </Section>

      <CtaBlock
        headline="Build your most common call first"
        body="Write one AI caller from your tallest pile, set the pass mark, and let the next new hire practice until they get five in a row. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading slugs={['bpo-training-program', 'collections-agent-training', 'soft-skills-training-for-employees', 'sales-role-play-rubric']} />
      </section>
    </PostShell>
  )
}
