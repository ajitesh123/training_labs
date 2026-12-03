import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, SRC, toc } from './content'
import { MockInterviewSheetHero } from './figures-hero'
import { CapacitySection, FormatSection, GapSection } from './sections-a'
import { FeedbackSection, InterviewersSection, QuestionsSection, RubricSection, SemesterPlanSection } from './sections-b'

export default function MockInterviewsForCollegeStudentsPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Mock interviews for college students are the career service students say they want and the one fewest of them get, because each one costs most of an hour of a trained person’s time. This playbook is for the people who run them: a 45-minute format with a retry built in, questions by year, an anchored rubric, and a plan that saves staff time for the round that matters."
      />
      <MockInterviewSheetHero />

      <Section id="quick-answer" title="How should colleges run mock interviews for students?">
        <Callout label="Quick answer">
          <p>
            Run each mock interview in about <strong>45 minutes</strong>, matching the format of the real
            interview, and <strong>pause halfway</strong> so the student can retry an answer with feedback.
            Score every student on <strong>one anchored rubric</strong> (structure, evidence, fit, delivery)
            and end with a readiness mark: ready, almost ready or not ready.
          </p>
          <p>
            Give each student <strong>at least two scored rounds</strong>. With about 1,889 students per career
            staff member nationally, staff can run only a fraction of them, so use trained peers, alumni and AI
            interviewers for practice rounds and keep staff time for the round that decides readiness.
          </p>
        </Callout>
        <p>
          A mock interview for college students is a practice job, internship or graduate school interview with
          feedback, run by a career center, a placement cell, faculty or the student’s own practice partner. The
          sections below cover why most students skip them, the capacity math, the format, the questions, the
          rubric and a semester plan.
        </p>
      </Section>

      <GapSection />
      <CapacitySection />
      <FormatSection />
      <QuestionsSection />
      <RubricSection />
      <FeedbackSection />
      <InterviewersSection />
      <SemesterPlanSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Mock interviews work, and students know it, but a career office with one staff member per 1,889
          students cannot give everyone even one. The answer is not more of the same appointment. It is a
          better design: a 45-minute session with a retry in the room, one anchored rubric every interviewer
          uses, and practice rounds that do not need a staff member at all.
        </p>
        <p>
          Our recommendation: this semester, pick one cohort, run the five-step plan, and require two scored
          rounds before any student books a staff mock. Measure the share marked ready and the rubric gain
          between attempts. If the gain is real, extend the plan to the next cohort and recruit alumni to cover
          the readiness round.
        </p>
        <p>
          If you want to try an AI practice round first, you can set up a voice interviewer for one role in{' '}
          <ExtLink href={SRC.app}>Tough Tongue AI</ExtLink> with the free minutes and score it on the rubric
          above.
        </p>
      </Section>

      <CtaBlock
        headline="Give every student two practice rounds before the staff mock"
        body="Set up an AI interviewer from your job descriptions and your rubric, let students practice out loud with follow-up questions at any hour, and save counselor time for the readiness round. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['sales-role-play-interview', 'sales-role-play-rubric', 'sales-coaching-techniques', 'admissions-counselor-training']}
        />
      </section>
    </PostShell>
  )
}
