import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, toc } from './content'
import { CallBoardHero } from './figures-hero'
import { FirstCallSection, FiveConversationsSection, IntakeSection, QuestionsSection, ScreenSection } from './sections-a'
import { CoursesSection, OfferSection, PlanSection, PracticeToolsSection } from './sections-b'

export default function RecruiterTrainingProgramPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most recruiter training programs teach people to search. Searching is the part software now helps with. What decides whether a job gets filled is five conversations, and new recruiters usually learn those live, on your best candidates. Here is the wording for each one, the questions a recruiter should not ask, a six-week plan with gates, and what the main courses cost."
      />
      <CallBoardHero />

      <Section id="quick-answer" title="What does a good recruiter training program look like?">
        <Callout label="Quick answer">
          <p>
            A recruiter training program should teach <strong>five conversations</strong>: the intake meeting, the first
            call, the phone screen, the offer and the counteroffer. Plan <strong>six weeks</strong>, with scored practice
            every week and a gate before each conversation goes live.
          </p>
          <p>
            Teach the <strong>questions a recruiter cannot ask</strong> in week one. Outside courses cost{' '}
            <strong>$399 to $2,495</strong>. They are useful for sourcing and process. Ask whether anyone will listen to you on a call.
          </p>
        </Callout>
        <p>
          This guide is for recruiting leads, agency owners and HR managers training their first or their fiftieth recruiter.
          Prices, survey figures and legal guidance were read on the publishers’ own pages in December 2026. The example job,
          a customer success manager at a software company, and all the sample lines are ours.
        </p>
      </Section>

      <FiveConversationsSection />
      <IntakeSection />
      <FirstCallSection />
      <ScreenSection />
      <QuestionsSection />
      <OfferSection />
      <PlanSection />
      <CoursesSection />
      <PracticeToolsSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          You can buy a recruiter the search skills. The conversations you have to build yourself, because they are about
          your jobs, your managers and your pay ranges.
        </p>
        <p>
          Our recommendation: start with the intake meeting, even if you change nothing else. Take your last three failed
          searches, write down the vague words that started them, and have every recruiter practice asking about those words
          until it stops feeling rude. Then add one conversation at a time, with a gate on each. If you have budget for a
          course, buy it for the knowledge and keep the practice in-house.
        </p>
      </Section>

      <CtaBlock
        headline="Let new recruiters practice on a manager who wants a rockstar by Friday"
        body="Build the hiring manager, the busy candidate and the finalist with a counteroffer from your own jobs. Recruiters practice by voice and get scored on your gates before they call anyone real. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['mock-interviews-for-college-students', 'sales-role-play-rubric', 'sales-onboarding-checklist', 'soft-skills-training-for-employees']}
        />
      </section>
    </PostShell>
  )
}
