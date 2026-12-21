import Link from 'next/link'
import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { LINK, meta, post, SRC, toc } from './content'
import { SchoolMapHero } from './figures-hero'
import { ByRoleSection, CallHomeSection, FrontOfficeSection, WhyTrainSection } from './sections-a'
import { AiPracticeSection, CoursesSection, PlanSection, PrivacySection, UpsetParentsSection } from './sections-b'

export default function ParentCommunicationTrainingPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most parent communication training is written for teachers preparing for conferences. Parents ask whoever is nearest: the person at the front desk, the aide at the gate, the bus driver. Here is what each role should practice, what nobody should share, what the courses cost, and a plan that takes twenty minutes a month."
      />
      <SchoolMapHero />

      <Section id="quick-answer" title="What is parent communication training?">
        <Callout label="Quick answer">
          <p>
            <strong>Parent communication training</strong> teaches everyone in a school to handle the conversations families start with them:
            how to answer, when to pass a question on, what never to share, and how to close with a name and a time. Teachers practice a
            three-minute call home. The office practices taking a question once. Administrators practice explaining a decision.
          </p>
          <p>
            Courses cost from <strong>nothing to $799 a person</strong> in December 2026. What most of them leave out is rehearsal, so plan
            for <strong>twenty minutes a month</strong> of practice in pairs, by role.
          </p>
        </Callout>
        <p>
          This guide is for principals, office managers and the people who plan staff training days. It covers the short, unplanned
          conversations. If you want the scheduled ones, our{' '}
          <Link href="/blog/parent-teacher-conference-role-play-scenarios" className={LINK}>
            parent-teacher conference role play scenarios
          </Link>{' '}
          cover ten of them with briefs and a rubric.
        </p>
      </Section>

      <WhyTrainSection />
      <ByRoleSection />
      <CallHomeSection />
      <FrontOfficeSection />
      <PrivacySection />
      <UpsetParentsSection />
      <CoursesSection />
      <PlanSection />
      <AiPracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Families judge a school by the first person who picks up the phone. Parent communication training works when that person, and the
          next three, have all practiced the same habits: take the question once, say what you can, name who will call, and never discuss
          another child.
        </p>
        <p>
          Our recommendation: print the five-question map for each role this week. Then use one staff meeting to practice the three-minute
          call and the front office call in pairs. If you want a written base to start from, begin with the free{' '}
          <ExtLink href={SRC.mcps}>Montgomery County workbook</ExtLink> before you pay for a course, and spend the money you save on
          substitute time so aides and office staff can join the practice.
        </p>
      </Section>

      <CtaBlock
        headline="Let staff meet the upset parent in practice first"
        body="Build an AI parent from your own school’s situations: the missing homework call, the late bus, the hallway incident. Staff practice out loud, retry the hard moment, and see how they did against your checklist. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={[
            'parent-teacher-conference-role-play-scenarios',
            'de-escalation-training-for-teachers',
            'role-play-in-teaching',
            'classroom-management-role-play-scenarios',
          ]}
        />
      </section>
    </PostShell>
  )
}
