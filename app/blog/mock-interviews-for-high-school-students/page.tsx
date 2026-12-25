import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, toc } from './content'
import { StationHero } from './figures-hero'
import { AvailabilitySection, NoWorkHistorySection, QuestionsSection, WhyPracticeSection } from './sections-a'
import { PracticeSection, RubricSection, RunSheetSection, VolunteersSection } from './sections-b'

export default function MockInterviewsHighSchoolPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Mock interviews for high school students usually come down to one morning: a gym full of volunteers, a sheet of questions and ten minutes per student. Here is how to make that morning teach something, from the questions and the answers teens without a job can give, to the run sheet, the volunteer count and a rubric anyone can use."
      />
      <StationHero />

      <Section id="quick-answer" title="How do you run mock interviews for high school students?">
        <Callout label="Quick answer">
          <p>
            Give each student a <strong>20-minute slot</strong>: 2 minutes to greet, 12 minutes of interview with{' '}
            <strong>five or six questions tied to a real job posting</strong>, 4 minutes of feedback and 2 minutes to{' '}
            <strong>retry the weakest answer</strong>.
          </p>
          <p>
            Teach students beforehand to answer with examples from school, sports, home and volunteering, and to know the hours they can
            legally work. Score on a <strong>four-row rubric</strong> volunteers can use without training.
          </p>
        </Callout>
        <p>
          Most guides for this keyword stop at a list of questions. This one adds what the lists leave out: what a passing answer sounds
          like from a 15 year old with no job, the hours question, and the arithmetic for staffing a grade-level event. Facts and published
          formats come from pages we read on December 25, 2026; the example answers, schedules and rubric are ours.
        </p>
      </Section>

      <WhyPracticeSection />
      <QuestionsSection />
      <NoWorkHistorySection />
      <AvailabilitySection />
      <RunSheetSection />
      <VolunteersSection />
      <RubricSection />
      <PracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          A good mock interview for high school students is short, specific and repeated. Use the same core questions for everyone, add
          one or two that fit the student’s goal, and teach the four-part answer so a student with no job still has evidence to give. Make
          sure every student can state the hours they can legally work.
        </p>
        <p>
          Our recommendation: run 20-minute slots with a retry, staff them with the volunteer math above plus 10% spares, and score on the
          four-row rubric. Then treat the event as the middle of a sequence, with two practice rounds before it and a retry after, because
          one interview is a check, and the practice is what builds the skill.
        </p>
      </Section>

      <CtaBlock
        headline="Give every student a second round"
        body="Build an AI interviewer from your school’s question sheet and rubric, so students can rehearse their three stories and the hours question before the volunteers arrive. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['mock-interviews-for-college-students', 'role-play-exercises-for-students', 'sales-role-play-interview', 'soft-skills-training-for-employees']}
        />
      </section>
    </PostShell>
  )
}
