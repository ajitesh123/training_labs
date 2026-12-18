import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, SRC, toc } from './content'
import { StopTrackHero } from './figures-hero'
import { BusySection, ManagerSection, RequiredSection, SmallerSection, WhereSection } from './sections-a'
import { AiPracticeSection, MeasureSection, PlanSection, RewardsSection } from './sections-b'

export default function MotivateEmployeesToCompleteTrainingPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="If you are trying to motivate employees to complete training, another reminder email will not do it. People stop at different steps for different reasons, and each step has its own fix. Here is how to find yours, what the research says about managers, mandates and rewards, and what to count once people start."
      />
      <StopTrackHero />

      <Section id="quick-answer" title="How do you motivate employees to complete training?">
        <Callout label="Quick answer">
          <p>
            Find the <strong>step where people stop</strong> before you push harder. Never opened it: book <strong>time on the calendar</strong>.
            Started and stalled: make the piece <strong>smaller</strong>. Finished once and never came back: set a <strong>pass mark</strong>.
            Only at the deadline: tie it to <strong>something they want</strong>, like their first live call.
          </p>
          <p>
            Then have each manager <strong>ask about it every week</strong>. In research across three companies, participation in the same
            centrally designed training varied with the middle manager.
          </p>
        </Callout>
        <p>
          This guide is for managers and trainers of sales and customer-facing teams, where much of the training is practice: role plays,
          call reviews, scenarios. That kind of training is the easiest to skip and the most useful to finish. Most advice on the subject, like{' '}
          <ExtLink href={SRC.pennFoster}>Penn Foster’s ten tips</ExtLink>, gives you a list of good habits. The list is fine. The trouble is
          knowing which one your team needs this month.
        </p>
      </Section>

      <WhereSection />
      <BusySection />
      <ManagerSection />
      <RequiredSection />
      <SmallerSection />
      <RewardsSection />
      <MeasureSection />
      <PlanSection />
      <AiPracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Low completion is rarely one problem. It is a few people without access, a few without time, a few who find the piece too long, and a
          few who finished once and saw no reason to return. A single reminder to all of them treats none of these. Find the step where most of
          your people stop and fix that one first.
        </p>
        <p>
          Our recommendation for this week: pick one assignment, book two ten-minute slots in everyone’s calendar, write a pass mark with four or
          five required parts, and ask every manager to hear one attempt at Friday’s meeting. After four weeks, report how many people passed,
          not how many clicked to the end. If the number is small, you will at least know exactly where to look.
        </p>
      </Section>

      <CtaBlock
        headline="Make practice the ten-minute slot people keep"
        body="Reps run a realistic customer call from your own scenarios, get scored against your pass mark, and retry until they pass. Managers hear the best attempt on Friday. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading slugs={['why-sales-training-fails', 'pilot-success-criteria', 'sales-role-play-rubric', 'sales-coaching-framework']} />
      </section>
    </PostShell>
  )
}
