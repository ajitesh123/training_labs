import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, SRC, toc } from './content'
import { MixedCallHero } from './figures-hero'
import { ObjectionsSection, RegisterSection, ScriptsSection, WhyHindiSection } from './sections-a'
import { AiPracticeSection, CoursesSection, NumbersSection, PlanSection, ScoringSection } from './sections-b'

export default function SalesTrainingInHindiPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most sales training in Hindi is a set of video lessons. Your customers do not talk like a lesson. They start in Hindi, switch to English for “fees” and “EMI”, and expect the caller to keep up. Here is how to pick the language your team trains in, write scripts the way customers speak, say rupee amounts without a pause, score a Hinglish call fairly, and run a four-week practice plan."
      />
      <MixedCallHero />

      <Section id="quick-answer" title="What should sales training in Hindi cover?">
        <Callout label="Quick answer">
          <p>
            Sales training in Hindi works best when it trains the language customers use on the phone, which for most
            Hindi-speaking buyers is <strong>Hinglish</strong>: Hindi grammar with English words for fees, EMI, course
            and policy. On top of the usual sales skills, train three things: <strong>matching the customer’s mix</strong>,
            saying <strong>amounts in lakh and hazaar</strong>, and handling <strong>objections</strong> like “sochke
            batata hoon” in the same register.
          </p>
          <p>
            Hindi video courses cost <strong>free to ₹2,499</strong> (December 2026) and teach the concepts. The practice
            is the part to plan: <strong>15 to 20 minutes a day for four weeks</strong>, scored on a sheet that rewards
            switching with the customer instead of penalising it.
          </p>
        </Callout>
        <p>
          This guide is for sales managers, trainers and founders running teams that sell in Hindi: admissions
          counsellors, insurance and loan agents, inside sales and D2C support. Figures come from pages we read in
          December 2026, each linked where it is used. The example lines, drills and pass marks are ours, written to be
          adapted to your products.
        </p>
      </Section>

      <WhyHindiSection />
      <RegisterSection />
      <ScriptsSection />
      <ObjectionsSection />
      <NumbersSection />
      <CoursesSection />
      <ScoringSection />
      <PlanSection />
      <AiPracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Sales training in Hindi is not short of content. Free and low-cost courses explain objection handling and
          closing in clear Hindi. What Hindi-speaking teams lack is rehearsal in the language their customers actually
          use: a Hinglish reply to “ghar pe puchna padega”, a fee said in lakh without a pause, and the habit of switching
          to English the moment the customer does.
        </p>
        <p>
          Our recommendation: keep your product training, buy a cheap Hindi course for the first week if you want a
          certificate, and spend the real effort on 15 to 20 minutes of practice a day for four weeks. Write scripts by
          transcribing your best callers, not by translating English ones. Score behaviour, never grammar, and make 10 of
          12 on the live-call check the gate for taking live calls alone.
        </p>
        <p>
          Before you pick an AI practice tool, run the six checks above with your own Hinglish script, in{' '}
          <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> with its free minutes and in any other tool on your list, and
          choose the one that follows your customers’ mix.
        </p>
      </Section>

      <CtaBlock
        headline="Rehearse the Hinglish call before the real one"
        body="Give every rep dozens of practice calls before the real ones: an AI buyer written from your own script, scored on the same sheet every time. Run the six checks with your Hinglish script on 25 free minutes and see for yourself."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['admissions-counselor-training', 'insurance-sales-training', 'objection-handling-script', 'bpo-training-program']}
        />
      </section>
    </PostShell>
  )
}
