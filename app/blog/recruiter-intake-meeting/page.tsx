import Link from 'next/link'
import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { LINK, meta, post, toc } from './content'
import { IntakeFormHero } from './figures-hero'
import { AgendaSection, QuestionsSection, WhyItMattersSection } from './sections-a'
import { CalibrationSection, FeedbackDealSection, FormSection, MustHavesSection, PracticeSection } from './sections-b'

export default function RecruiterIntakeMeetingPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Every intake template gives you the first question. The search is decided by the second one, the question you ask when the hiring manager says “someone great” or “it depends”. Here is a 45-minute recruiter intake meeting: the questions, the follow-up for each vague answer, the two questions that cut a wish list to three must-haves, the feedback deal, and a one-page form to copy."
      />
      <IntakeFormHero />

      <Section id="quick-answer" title="What is a recruiter intake meeting?">
        <Callout label="Quick answer">
          <p>
            A <strong>recruiter intake meeting</strong> is a 30 to 60 minute conversation, best planned at{' '}
            <strong>45 minutes</strong>, in which the recruiter and the hiring manager agree in writing why the role is open,
            what the hire must deliver by day 90, <strong>no more than three must-haves</strong>, the approved pay range,
            the interview loop and how fast feedback will come.
          </p>
          <p>
            When an answer is vague, ask for <strong>an event, a number, a name or a date</strong>, and write it on a
            one-page form you read back before you leave.
          </p>
        </Callout>
        <p>
          This guide is for in-house and agency recruiters, the talent partners who coach them, and hiring managers who are
          tired of interviewing the wrong people. It covers one meeting in depth. For where it sits among the other
          conversations a recruiter has to learn, see our{' '}
          <Link href="/blog/recruiter-training-program" className={LINK}>
            recruiter training program
          </Link>{' '}
          guide.
        </p>
        <p>
          The examples follow one made-up search from start to finish: Marcus Hale, operations director at Brightwell
          Freight, is hiring a night dispatch supervisor to lead eight dispatchers. The research behind the numbers was read
          on 30 December 2026.
        </p>
      </Section>

      <WhyItMattersSection />
      <AgendaSection />
      <QuestionsSection />
      <MustHavesSection />
      <FeedbackDealSection />
      <FormSection />
      <CalibrationSection />
      <PracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          A recruiter intake meeting needs 45 minutes, seven parts and one habit: when the hiring manager answers with an
          adjective, ask for an event, a number, a name or a date. Cut the wish list with two questions, whether they would
          reject a strong candidate without it and whether it can be learned in 90 days, and leave with no more than three
          must-haves, each with the question that will check it.
        </p>
        <p>
          Our recommendation: before your next intake, print the form above and bring three real profiles. End the meeting
          by reading the form back, send it within the hour, and put the calibration date in both calendars before you
          leave the room. The feedback deal is the line most often skipped and the one that saves the most days.
        </p>
      </Section>

      <CtaBlock
        headline="Rehearse the second question before the real intake"
        body="Build an AI hiring manager who answers “someone great” and “it depends” until your recruiter follows up, then score how many lines on the form hold a fact. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['recruiter-training-program', 'role-play-exercises-for-managers', 'sales-role-play-rubric', 'soft-skills-training-for-employees']}
        />
      </section>
    </PostShell>
  )
}
