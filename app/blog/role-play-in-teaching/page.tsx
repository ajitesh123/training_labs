import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, SRC, toc } from './content'
import { RolePlayLessonHero } from './figures-hero'
import { ExamplesSection, KindsSection, NineStepsSection, TimingSection } from './sections-a'
import { EvidenceSection, GradingSection, ProblemsSection, TeachersSection } from './sections-b'

export default function RolePlayInTeachingPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Role play in teaching works when the scene is short and the discussion after it is long. Most guides stop at “assign roles and act it out”. Here is the nine-step method, examples for six subjects, how to fit it into a 30, 45 or 60 minute lesson, a rubric to grade it, and what the research says."
      />
      <RolePlayLessonHero />

      <Section id="quick-answer" title="What is role play in teaching?">
        <Callout label="Quick answer">
          <p>
            Role play in teaching is a method in which students take on a role and act out a situation to learn content
            or practice a skill. The classic structure has <strong>nine phases</strong>: warm up, pick players, set the
            stage, brief observers, enact, discuss, replay, discuss again and generalize.
          </p>
          <p>
            Keep the acting to <strong>3 to 6 minutes</strong> and give the debrief at least as long. Grade it with a short
            rubric: one widely shared version scores <strong>preparedness, participation and listening</strong> out of 12.
          </p>
        </Callout>
        <p>
          This guide is for classroom teachers from middle school to university, and for teacher educators who want a
          method they can model. The examples are written for this post; the steps, timings, rubric and research come
          from the sources linked in each section, all opened in December 2026.
        </p>
      </Section>

      <KindsSection />
      <NineStepsSection />
      <ExamplesSection />
      <TimingSection />
      <GradingSection />
      <EvidenceSection />
      <ProblemsSection />
      <TeachersSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Role play earns its place in a lesson when three things are true: it serves a learning goal you can name,
          students have the content before they play, and the class spends more time discussing the scene than acting
          it. The evidence is positive, strongest for skills and for language learning, and thinner for younger
          students, so treat it as a method to design carefully rather than a guaranteed win.
        </p>
        <p>
          Our recommendation: start with one acting role play in a unit you know well. Use the nine phases, give every
          observer a job, stop the first scene early, replay it with a better approach and score it with a three-line
          rubric. Once that works, try a role switch for a hard concept. If you train teachers, use the same structure
          for the conversations they find hardest, and give them a partner they can rehearse with more than once.
        </p>
        <p>
          If you want to rehearse a parent conference before the real one, you can build that parent in{' '}
          <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> with the free minutes and run it tonight.
        </p>
      </Section>

      <CtaBlock
        headline="Let teachers rehearse the conversation before the parent arrives"
        body="Teachers practice parent conferences, refusals and de-escalation with an AI parent or student built from your school’s scenarios, scored on your own rubric. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={[
            'classroom-management-role-play-scenarios',
            'parent-teacher-conference-role-play-scenarios',
            'de-escalation-training-for-teachers',
            'mock-interviews-for-college-students',
          ]}
        />
      </section>
    </PostShell>
  )
}
