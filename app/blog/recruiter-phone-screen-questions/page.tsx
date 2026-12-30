import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, toc } from './content'
import { ScreenCallHero } from './figures-hero'
import { AnswersSection, LengthSection, QuestionsSection } from './sections-a'
import { BeforeAfterSection, NeverAskSection, PracticeSection, ScoreSheetSection } from './sections-b'

export default function RecruiterPhoneScreenQuestionsPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="A phone screen is twenty minutes that decide who the hiring manager ever meets. Most of them end in a feeling. Here are the recruiter phone screen questions in the order to ask them, what a weak and a strong answer sound like, a score sheet with a decision rule, and the friendly questions you must never ask."
      />
      <ScreenCallHero />

      <Section id="quick-answer" title="What questions should a recruiter ask in a phone screen?">
        <Callout label="Quick answer">
          <p>
            Good <strong>recruiter phone screen questions</strong> come in a fixed order: the knockouts first (schedule,
            location, the pay range, authorization to work), then why this role and why now, then{' '}
            <strong>two or three questions that ask for a specific example</strong> of each must-have, then pay, start date
            and other offers, then the candidate’s questions and a dated next step.
          </p>
          <p>
            Book <strong>15 to 30 minutes</strong>, score each must-have from <strong>1 to 4</strong> against levels written
            before the call, and decide with a rule agreed with the hiring manager.
          </p>
        </Callout>
        <p>
          This guide is for recruiters, talent partners and the hiring managers who read their notes. Candidates will find
          the questions they are likely to hear, too. The examples continue the made-up search from our intake guide: a night
          dispatch supervisor at Brightwell Freight, paying $68,000 to $78,000, screened by phone. The research behind the
          numbers was read on 30 December 2026.
        </p>
      </Section>

      <LengthSection />
      <QuestionsSection />
      <AnswersSection />
      <ScoreSheetSection />
      <NeverAskSection />
      <BeforeAfterSection />
      <PracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          The recruiter phone screen questions matter less than three habits around them: ask the same questions in the same
          order, write the four score levels before the first call, and decide with a rule rather than a mood. Put the
          knockouts and the pay range in the first minute, and keep every question about the job, not the person’s life.
        </p>
        <p>
          Our recommendation: take the must-haves from your intake form, write one question and four levels for each, and
          run your next five screens on one page. Book 15 minutes for applicants who already answered the knockouts and 30
          for passive candidates. Tell every candidate the outcome within two business days, and listen to one recorded
          screen a week with a colleague to keep the scoring honest.
        </p>
      </Section>

      <CtaBlock
        headline="Screen a rambler before you screen a real candidate"
        body="Give a new recruiter AI candidates who ramble, dodge and overshare, and check whether the score sheet still comes back complete. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['recruiter-training-program', 'sales-role-play-rubric', 'mock-interviews-for-college-students', 'sales-role-play-interview']}
        />
      </section>
    </PostShell>
  )
}
