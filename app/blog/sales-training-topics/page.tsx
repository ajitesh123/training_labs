import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, SRC, toc } from './content'
import { TopicBoardHero } from './figures-hero'
import { KnowDoReviewSection, RoleSections } from './sections-a'
import { ChooseSection, MeetingPlanSection } from './sections-b'

export default function SalesTrainingTopicsPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most lists of sales training topics are one long column: prospecting next to pipeline management next to negotiation. That is not how teams learn. Here are 40 topics sorted by the role that needs them, tagged by whether they can be learned from reading or only through practice, with a way to pick the first few and a weekly meeting plan to run them."
      />
      <TopicBoardHero />

      <Section id="quick-answer" title="What are the most important sales training topics?">
        <Callout label="Quick answer">
          <p>
            The core sales training topics are <strong>product and customer knowledge</strong>, your{' '}
            <strong>sales process</strong>, <strong>prospecting</strong>,{' '}
            <strong>qualification</strong>, <strong>discovery</strong>, <strong>demos</strong>,{' '}
            <strong>presenting value</strong>, <strong>pricing</strong>,{' '}
            <strong>objection handling</strong> and <strong>negotiation</strong>, plus renewals and
            expansion for account managers and coaching for sales managers.
          </p>
          <p>
            Sort them by role and by how they are learned. In our list of 40, about a quarter are
            knowledge you can teach with reading; <strong>23 are skills that only improve with
            practice</strong>; the rest are habits you check on real calls. Train five or six a
            quarter, chosen from what your calls show is weakest.
          </p>
        </Callout>
        <p>
          This guide is for sales managers, enablement leads and founders who run their own sales
          training. The topics and the know, do, review tags are our own classification, built from
          the lists published by training firms and from the skill gaps sales leaders report in 2026
          surveys. Each figure says which numbers are data and which are examples.
        </p>
      </Section>

      <KnowDoReviewSection />
      <RoleSections />
      <ChooseSection />
      <MeetingPlanSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          There is no shortage of sales training topics. The 40 here cover what new reps, SDRs,
          account executives, account managers and sales managers need, and published lists from
          training firms add more. The hard part is choosing, and teaching each topic the way it is
          actually learned.
        </p>
        <p>
          Our recommendation: pick one symptom you can measure, choose the two or three topics behind
          it, and run them for a quarter in a 30-minute weekly slot that is mostly role play. Teach
          Know topics with reading and a quiz, so meeting time goes to Do topics. Check Review topics
          on real calls with the same rubric you use in practice. Then replay the weakest topic
          instead of moving on to a new one.
        </p>
        <p>
          If you want reps to get repetitions between meetings, they can practice any Do topic on this
          list with an AI buyer in <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink>, starting with
          the free minutes.
        </p>
      </Section>

      <CtaBlock
        headline="Turn your training topics into weekly reps"
        body="Pick a topic, like talking about price or a renewal with bad usage, and let every rep rehearse it with an AI buyer built from your playbook, scored on your rubric. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['sales-training-ideas-for-meetings', 'sales-role-play-rubric', 'sales-coaching-techniques', 'how-much-does-sales-training-cost']}
        />
      </section>
    </PostShell>
  )
}
