import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, SRC, toc } from './content'
import { FrontDeskShiftHero } from './figures-hero'
import { CoursesSection, NeverFinishesSection, WhatWorksSection } from './sections-a'
import { ConversationsSection, PlanSection, RunItSection, WalkSection } from './sections-b'

export default function HospitalityTrainingForHotelStaffPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most hospitality training for hotel staff teaches the system and the policies, then hopes the conversations take care of themselves. They do not. A room that is not ready, a disputed charge and a sold-out night each need words that were practiced before the guest arrived. Here is what to train, what the courses cost, what the evidence says works, and a drill you can run before every shift."
      />
      <FrontDeskShiftHero />

      <Section id="quick-answer" title="What should hospitality training for hotel staff include?">
        <Callout label="Quick answer">
          <p>
            Three layers: <strong>the property and its policies</strong>, <strong>the systems</strong>{' '}
            (property management, payments, keys), and <strong>the guest conversations</strong> that go
            wrong. Courses cover the first two cheaply; AHLEI’s online front desk course and exam costs{' '}
            <strong>$61.50</strong>.
          </p>
          <p>
            The third layer needs spoken practice: <strong>short role plays before shifts</strong>, scored
            on a checklist, with a supervisor involved. Start with six front desk moments: room not ready,
            upgrade offer, billing dispute, rate shopper, noise complaint and walking a guest.
          </p>
        </Callout>
        <p>
          This guide is for hotel general managers, front office managers and trainers at independent and
          branded properties. Prices and figures come from pages we read in December 2026, each linked
          with its date. The guest lines in the figures are ours, written to show each move.
        </p>
      </Section>

      <NeverFinishesSection />
      <CoursesSection />
      <WhatWorksSection />
      <ConversationsSection />
      <WalkSection />
      <RunItSection />
      <PlanSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Hotel training is cheap to buy and expensive to repeat. The courses cost less than a shift’s
          wages, but with monthly quits running at 3.5% to 4.2% across hotels and restaurants, a front desk
          team relearns the job every year, and the conversations are the part no course can check.
        </p>
        <p>
          Our recommendation: buy a short course for knowledge, then spend your real effort on spoken
          practice. Write three cards per role from your own reviews and logs, run one 15-minute drill in
          every pre-shift meeting, rehearse walking a guest with every new hire before their first late
          shift, and keep a supervisor in the loop, because that is what moved guest scores in the Cornell
          study.
        </p>
        <p>
          If you want new agents to rehearse between drills, you can build an AI guest in{' '}
          <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> with the free minutes and score each attempt
          against your own pass marks.
        </p>
      </Section>

      <CtaBlock
        headline="Let the night shift rehearse the walk before it happens"
        body="Build AI guests from your own reviews and policies: the early arrival, the disputed charge, the sold-out night. New agents practice out loud and get scored on your checklist. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['bpo-training-program', 'sales-role-play-rubric', 'de-escalation-training-healthcare-workers', 'patient-communication-training']}
        />
      </section>
    </PostShell>
  )
}
