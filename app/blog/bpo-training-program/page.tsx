import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, SRC, toc } from './content'
import { BatchTrackHero } from './figures-hero'
import { CurriculumSection, MockCallsSection, PhasesSection } from './sections-a'
import { AiPracticeSection, AttritionSection, MeasureSection, NestingSection } from './sections-b'

export default function BpoTrainingProgramPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="A BPO training program has one job: turn a batch of new hires into agents a client trusts on its live queue, as fast as quality allows. Here is how long each phase takes, what India’s national standards say the hours should be spent on, why scored mock calls decide who passes certification, and how attrition changes the real cost of every agent who makes it."
      />
      <BatchTrackHero />

      <Section id="quick-answer" title="What is a BPO training program?">
        <Callout label="Quick answer">
          <p>
            A BPO training program takes new hires from joining day to a client’s live queue in five
            steps: <strong>orientation</strong>, <strong>foundation skills</strong>,{' '}
            <strong>product and systems training</strong>, a <strong>client certification
            test</strong>, and <strong>nesting</strong>, where agents take real calls with a trainer
            nearby. For most voice processes that takes about <strong>4 to 10 weeks</strong>.
          </p>
          <p>
            India’s national standard for a domestic voice customer care executive is{' '}
            <strong>450 hours, 272 of them practical</strong>. The part most programs under-build is
            the practice: scored mock calls on every major call type before the certification test.
          </p>
        </Callout>
        <p>
          The phases at the top come from{' '}
          <ExtLink href={SRC.piton}>PITON-Global’s description of Philippine call center training</ExtLink>{' '}
          and match what Indian BPOs call NHT (new hire training), process training and nesting.
          The order rarely changes. What changes is the length of each phase, how much of the
          classroom is practice rather than slides, and whether agents leave nesting because a date
          arrived or because their quality scores proved they were ready.
        </p>
        <p>
          This guide covers each of those choices, with the published numbers behind them. It is
          written for training managers, process trainers and operations leads building or fixing a
          new-hire program for a voice process.
        </p>
      </Section>

      <PhasesSection />
      <CurriculumSection />
      <MockCallsSection />
      <NestingSection />
      <AttritionSection />
      <MeasureSection />
      <AiPracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          A BPO training program runs about 4 to 10 weeks for most voice processes, and the sequence
          is settled: orientation, foundation skills, product and systems, certification, nesting.
          The differences between a program that ships agents and one that bleeds them are inside
          the phases.
        </p>
        <p>
          Our recommendation: make at least half of classroom time practice, as India’s national
          standards do; start scored mock calls on the client’s QA form the day systems training
          starts; require a pass on every major call type before certification; and end nesting on
          a written quality rule, not a date. Then measure every batch on completion, first-attempt
          certification, days in nesting, early QA and 90-day survival, and fix the classroom when a
          whole batch misses the same item.
        </p>
        <p>
          If you want to see what an AI customer feels like before building a scenario around your
          own call drivers, you can try one in <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink>{' '}
          with the free minutes.
        </p>
      </Section>

      <CtaBlock
        headline="Give every trainee the mock calls a trainer cannot"
        body="New agents rehearse your billing disputes, refunds and escalations with an AI customer built from your call drivers, scored on your QA form, before they meet a real one in nesting. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['sales-onboarding-checklist', 'sales-role-play-rubric', 'cold-call-practice', 'hospitality-training-for-hotel-staff']}
        />
      </section>
    </PostShell>
  )
}
