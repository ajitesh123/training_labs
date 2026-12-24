import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, toc } from './content'
import { BinderHero } from './figures-hero'
import { ByRoleSection, LawSection, TaskCardSection, WordsSection } from './sections-a'
import { KeepCurrentSection, PracticeSection, SignOffSection, TemplateSection } from './sections-b'

export default function HotelStaffTrainingManualPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="A hotel staff training manual is usually a binder nobody finishes. The one that works is small: one page per task, grouped by role, with the words to say, the training the law requires and a sign-off a supervisor completes by watching. Here is what to put in it, page by page, and a template to copy."
      />
      <BinderHero />

      <Section id="quick-answer" title="What should a hotel staff training manual include?">
        <Callout label="Quick answer">
          <p>
            A <strong>hotel staff training manual</strong> should be a set of <strong>one-page task cards grouped by role</strong>: a
            start-here page, about seven shared cards every role reads (fire, chemicals, injuries, privacy, when to call a manager), then
            each role’s own tasks. Every card holds the steps, the words to say, the common mistake and a pass mark.
          </p>
          <p>
            Add the <strong>training the law requires</strong>, with due dates, and a <strong>sign-off sheet</strong> a supervisor
            completes by watching. A template is below.
          </p>
        </Callout>
        <p>
          Most hotel manuals fail the same way: they are written as reference books, read once and shelved. This guide is about a manual a
          new hire uses on their first shift. The legal rules cited here come from official pages we read on December 24, 2026; the cards,
          examples and counts are ours, so fit them to your property.
        </p>
      </Section>

      <ByRoleSection />
      <TaskCardSection />
      <WordsSection />
      <LawSection />
      <SignOffSection />
      <TemplateSection />
      <KeepCurrentSection />
      <PracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          A hotel staff training manual works when a new hire can find their day-one pages in minutes and follow each one without asking.
          Build it from one-page task cards grouped by role, add the words to say at the moments that go wrong, keep required training on
          its own record page with due dates, and sign off each task by watching it done.
        </p>
        <p>
          Our recommendation: write the seven shared cards and your busiest role’s cards first, with the template above, and test each one
          on the next person you hire. Then turn the rare, high-stakes cards into role plays, because those are the ones training shifts
          rarely show.
        </p>
      </Section>

      <CtaBlock
        headline="Rehearse the cards training shifts never show"
        body="Turn a words page into an AI guest who opens the door half-dressed, insists on a room number or asks about allergens, and scores each run against your pass mark. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['front-desk-role-play-script', 'hospitality-training-for-hotel-staff', 'motivate-employees-to-complete-training', 'call-center-training-program']}
        />
      </section>
    </PostShell>
  )
}
