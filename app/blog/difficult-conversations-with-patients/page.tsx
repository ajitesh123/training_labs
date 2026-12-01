import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, SRC, toc } from './content'
import { SixConversationsHero } from './figures-hero'
import { AngryPatientSection, SeriousNewsSection, SixConversationsSection, WhyHardSection } from './sections-a'
import { ErrorsSection, GoalsOfCareSection, PracticeSection, RefusalsSection } from './sections-b'

export default function DifficultConversationsWithPatientsPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most advice on difficult conversations with patients treats them as one thing. They are not. Telling someone their scan shows cancer, calming a man who has waited two hours, and admitting a dosing error each need a different first sentence. Here are the six conversations clinicians dread, the move to lead with in each, what the evidence says, and how to practice before the real one."
      />
      <SixConversationsHero />

      <Section id="quick-answer" title="How do you have a difficult conversation with a patient?">
        <Callout label="Quick answer">
          <p>
            Prepare the facts and the one message the patient must leave with. Then work out{' '}
            <strong>which kind of conversation</strong> it is, because each needs a different first
            move: a <strong>warning shot</strong> before serious news, <strong>naming the
            emotion</strong> when someone is angry, <strong>finding the real disagreement</strong>{' '}
            when they refuse, <strong>showing you heard</strong> before declining a request, an{' '}
            <strong>early apology</strong> after harm, and <strong>asking what matters</strong>{' '}
            before discussing goals of care.
          </p>
          <p>
            After the first move, the rest is shared: short sentences, silence after hard news, a
            check that the patient understood, and a clear plan for what happens next.
          </p>
        </Callout>
        <p>
          This guide is for physicians, nurses, pharmacists, therapists and the people who train
          them. It draws on published guidance from VitalTalk, Ariadne Labs, AHRQ and American Family
          Physician, and on a 2026 meta-analysis of how often clinicians find visits difficult. The
          example lines are ours, written to show each move; the moves are theirs.
        </p>
      </Section>

      <WhyHardSection />
      <SixConversationsSection />
      <SeriousNewsSection />
      <AngryPatientSection />
      <RefusalsSection />
      <ErrorsSection />
      <GoalsOfCareSection />
      <PracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Clinicians rate about one visit in six as difficult, and less experienced clinicians rate
          more of them that way. That is good news in disguise: it points to a skill that improves,
          not a kind of patient to avoid.
        </p>
        <p>
          Our recommendation: stop treating “difficult conversation” as one category. Learn the six,
          write your first sentence for each, and practice them out loud until the stronger opening is
          the one that comes out when you are tired. Use SPIKES and “I wish, I worry” for serious
          news, name the feeling before the facts with an angry patient, look for the real objection
          behind a refusal, show you heard before declining a request, follow the CANDOR checklist
          within the hour after harm, and use REMAP or the Serious Illness Guide when goals of care
          are on the table.
        </p>
        <p>
          If you want to rehearse one of these before it happens, you can talk to an AI patient in{' '}
          <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> with the free minutes.
        </p>
      </Section>

      <CtaBlock
        headline="Rehearse the hard sentence before the patient hears it"
        body="Build an AI patient or relative from your own cases, then practice serious news, refusals and apologies out loud, with feedback scored on your checklist. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['patient-communication-training', 'de-escalation-training-healthcare-workers', 'de-escalation-training-for-teachers', 'voice-ai-latency']}
        />
      </section>
    </PostShell>
  )
}
