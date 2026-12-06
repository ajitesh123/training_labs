import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, SRC, toc } from './content'
import { FourWeekLadderHero } from './figures-hero'
import { BenefitsSection, CoursesSection, FiveSkillsSection } from './sections-a'
import { DailyDrillSection, ManagersSection, MistakesSection, PlanSection } from './sections-b'

export default function SalesTrainingForBeginnersPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Sales training for beginners usually means a course: a few hours of video, a quiz, a certificate. Then the first real buyer says “we already use something” and none of it comes out. Here are the five skills to learn first, the courses worth your time, and a four-week plan of 30-minute daily drills with a pass mark for each week."
      />
      <FourWeekLadderHero />

      <Section id="quick-answer" title="What should sales training for beginners cover?">
        <Callout label="Quick answer">
          <p>
            Learn five skills in order: <strong>understand the buyer</strong>, <strong>ask and summarize</strong>,{' '}
            <strong>explain value as benefits</strong>, <strong>handle pushback</strong> and{' '}
            <strong>ask for a next step</strong>. A free course such as HubSpot Academy’s Inbound Sales (3 hours 6 minutes)
            covers the ideas.
          </p>
          <p>
            Then practice out loud: <strong>30 minutes a day for four weeks</strong>, with three short practice calls per
            session, gives you about <strong>60 calls</strong>. Move on each week only when your recordings clear that
            week’s pass mark.
          </p>
        </Callout>
        <p>
          This guide is for people in their first sales job, career changers and founders who suddenly have to sell, and
          for managers training a brand-new rep. Course details and prices come from each provider’s page, read in
          December 2026; the plan, drills and example lines are ours.
        </p>
      </Section>

      <FiveSkillsSection />
      <BenefitsSection />
      <CoursesSection />
      <PlanSection />
      <DailyDrillSection />
      <MistakesSection />
      <ManagersSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Beginners do not lack information about sales. Free courses explain the whole process in a few hours. What they
          lack is repetitions: saying the opener, the question and the answer to “it’s too expensive” enough times that
          the words come out under pressure. A one-day classroom course gives each person well under an hour of that.
        </p>
        <p>
          Our recommendation: take one free course for the ideas, then run the four-week plan. Thirty minutes a day,
          three short calls, one recording scored every session, and a pass mark you have to clear before the next week.
          Spend money on a classroom course only if a trainer will watch you practice. If you manage new reps, write the
          buyer briefs from your real customers and listen to Friday’s recordings yourself.
        </p>
        <p>
          If you do not have a practice partner tonight, you can write a buyer brief in{' '}
          <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> and run your first three calls with the free minutes.
        </p>
      </Section>

      <CtaBlock
        headline="Sixty practice calls before your first real buyer"
        body="Write the buyer once, then rehearse openers, questions and objections with an AI buyer whenever you have 15 minutes, scored on the same checklist every time. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['sales-onboarding-checklist', 'cold-call-practice', 'objection-handling-techniques', 'sales-training-topics']}
        />
      </section>
    </PostShell>
  )
}
