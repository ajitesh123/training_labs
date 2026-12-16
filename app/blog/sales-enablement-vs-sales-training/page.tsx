import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, toc } from './content'
import { TwoTeamsHero } from './figures-hero'
import { CanAndDoSection, DifferenceSection, FixesSection, TestSection } from './sections-a'
import { CostSection, FirstSection, PracticeToolsSection, ScopeSection } from './sections-b'

export default function SalesEnablementVsSalesTrainingPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Two teams skip the same question on calls. One needs a course. For the other, a course is a pleasant waste of two days. Sales enablement vs sales training is usually argued with definitions, but you can settle it for your own team by counting to five twice."
      />
      <TwoTeamsHero />

      <Section id="quick-answer" title="Sales enablement vs sales training: what is the difference?">
        <Callout label="Quick answer">
          <p>
            <strong>Sales training</strong> teaches reps to do something. <strong>Sales enablement</strong> makes sure it happens on real
            calls, through training plus content, tools, process, manager coaching and measurement. Training is one part of enablement.
          </p>
          <p>
            To see which you need, count one behavior on five calls and then in five role plays. If reps <strong>cannot do it in the role
            play</strong>, train them. If they <strong>can, and still do not do it on calls</strong>, more training will not fix it.
          </p>
        </Callout>
        <p>
          This guide is for sales leaders and founders deciding where the next dollar goes, and for anyone who has been asked whether the
          team needs “an enablement person”.
        </p>
      </Section>

      <DifferenceSection />
      <TestSection />
      <CanAndDoSection />
      <FixesSection />
      <ScopeSection />
      <CostSection />
      <FirstSection />
      <PracticeToolsSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Nobody loses their job for booking a course. It is visible, people enjoy it, and it looks like action. That is why teams buy
          training for problems that training cannot touch.
        </p>
        <p>
          Our recommendation: before you approve a course, a platform or a hire, ask for two numbers about one behavior. Five calls, five
          role plays, one hour. If the second number is low, buy the course and enjoy it. If it is high, keep the money, and find out what
          stands between your reps and the thing they already know how to do.
        </p>
      </Section>

      <CtaBlock
        headline="Get the second number this week"
        body="Build one AI buyer, put the behavior you care about in the rubric, and let every rep try it. You will know by Friday whether it is a skill problem. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['why-sales-training-fails', 'how-much-does-sales-training-cost', 'sales-coaching-framework', 'sales-onboarding-checklist']}
        />
      </section>
    </PostShell>
  )
}
