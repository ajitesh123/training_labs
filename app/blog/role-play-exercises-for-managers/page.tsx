import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, toc } from './content'
import { ParcelHero } from './figures-hero'
import { ExercisesSection, GapSection, OpeningSection, RunSheetSection } from './sections-a'
import { EvidenceSection, NotYoursSection, PracticeToolsSection, ScoreSection } from './sections-b'

export default function RolePlayExercisesForManagersPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="A manager gives difficult feedback, feels terrible about it and is sure the message got through. The employee goes back to their desk and tells a friend it went well. Good role play exercises for managers are built to catch that, and it takes one small piece of paper."
      />
      <ParcelHero />

      <Section id="quick-answer" title="What are the best role play exercises for managers?">
        <Callout label="Quick answer">
          <p>
            The best role play exercises for managers copy the conversations they put off: late work, a no to a raise, a missed promotion,
            a canceled project. Work in threes, give the employee a <strong>hidden card</strong>, and finish with a{' '}
            <strong>slip</strong>: the employee writes down in one sentence what they heard.
          </p>
          <p>
            If it matches what the manager meant, the exercise is passed. Each round takes <strong>seven minutes</strong>, so everyone in a
            group of three is the manager once in 21.
          </p>
        </Callout>
        <p>
          This guide is for HR and learning teams, and for anyone who runs a monthly managers’ meeting and is tired of slides about
          feedback. Everything here can be printed and used this week.
        </p>
      </Section>

      <GapSection />
      <ExercisesSection />
      <OpeningSection />
      <RunSheetSection />
      <NotYoursSection />
      <ScoreSection />
      <EvidenceSection />
      <PracticeToolsSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Managers are rarely short of good intentions, and most have read about feedback. What they have not had is the experience of
          seeing, on paper, how far their sentence traveled.
        </p>
        <p>
          Our recommendation: at your next managers’ meeting, drop one agenda item and run the late report in threes. Do not explain the
          slip in advance. Let people write it, put the two sentences side by side, and wait. Then give everyone the same one minute to
          try their opening again. If the second slips are better than the first, book the other seven weeks.
        </p>
      </Section>

      <CtaBlock
        headline="Rehearse it tonight, before the real one tomorrow"
        body="Turn any card on this page into an AI employee who holds something back. Say your opening out loud, then ask what it heard. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['how-to-give-feedback-to-a-coworker', 'soft-skills-training-for-employees', 'sales-coaching-techniques', 'sales-role-play-rubric']}
        />
      </section>
    </PostShell>
  )
}
