import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, SRC, toc } from './content'
import { StoreVisitHero } from './figures-hero'
import { LinesSection, SixMomentsSection, WhyItFailsSection } from './sections-a'
import { ManagersSection, PlanSection, PracticeCostSection, ProgramsSection } from './sections-b'

export default function RetailSalesTrainingPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="For most new store staff, retail sales training is a day of policies, a login for the till and a few shifts shadowing someone. Then a shopper says “just looking” and they walk away. Here are the six moments of a store visit worth training, a line for each, what training costs, and a four-week plan that gets a new hire practiced before the busy Saturday."
      />
      <StoreVisitHero />

      <Section id="quick-answer" title="What should retail sales training cover?">
        <Callout label="Quick answer">
          <p>
            Retail sales training should cover the six moments of a store visit: <strong>greet</strong>,{' '}
            <strong>discover</strong> who it is for, <strong>recommend</strong> two or three options, handle{' '}
            <strong>price</strong>, suggest an <strong>add-on</strong> and <strong>close</strong> at the till. Product
            knowledge and policies sit underneath, but the moments are where sales are won or lost.
          </p>
          <p>
            Published courses cost <strong>$35 to $850 per person</strong>. The part that makes it stick is cheap: about{' '}
            <strong>15 minutes of rehearsed conversations a day for four weeks</strong>, roughly 100 practice visits, with
            a pass mark for each moment before a new hire covers a busy shift alone.
          </p>
        </Callout>
        <p>
          This guide is for store managers, district trainers and owners onboarding new associates. Prices and figures
          come from pages we read in December 2026, each linked where it is used. The example lines, the drills and the
          pass marks are ours, written to be adapted to your own range and policies.
        </p>
      </Section>

      <SixMomentsSection />
      <LinesSection />
      <WhyItFailsSection />
      <ProgramsSection />
      <PlanSection />
      <PracticeCostSection />
      <ManagersSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Retail sales training is not short of content. A $99 course covers the steps of a sale, and every vendor guide
          lists the same skills. What new store staff lack is rehearsal: a reply to “just looking” and “cheaper online”
          they have said out loud enough times to say it to a stranger at the busiest hour of the week.
        </p>
        <p>
          Our recommendation: keep your onboarding, and add 15 minutes of practice a day for the first four weeks, one or
          two moments at a time, with the pass marks above. Buy a course for the first week if you want a credential or
          live facilitation, but judge it by how much practice it includes. Then make the floor-ready check the gate for
          working a Saturday alone, and spend the manager’s time watching real interactions rather than playing the
          shopper.
        </p>
        <p>
          If you want a shopper who never gets tired of saying “just looking”, you can build one from your own range in{' '}
          <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> and score each practice visit on the six moments with the free
          minutes.
        </p>
      </Section>

      <CtaBlock
        headline="A hundred practice visits before the first busy Saturday"
        body="New associates rehearse “just looking”, “cheaper online” and the return question with an AI shopper built from your range, scored on the same six moments every time. Supervisors listen to one recording a day instead of playing the customer. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['hospitality-training-for-hotel-staff', 'sales-role-play-rubric', 'objection-handling-techniques', 'sales-onboarding-checklist']}
        />
      </section>
    </PostShell>
  )
}
