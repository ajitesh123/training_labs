import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, toc } from './content'
import { TubeHero } from './figures-hero'
import { EvidenceSection, IdentifySection, NeedleSection, PrepareSection } from './sections-a'
import { CoursesSection, PlanSection, PracticeToolsSection, ResultsSection, UrgentSection } from './sections-b'

export default function ClinicalCommunicationSkillsTrainingPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most clinical communication skills training is written for doctors giving bad news. But a patient having a blood test or a scan may never see a doctor that day. They meet a receptionist, a phlebotomist and a technologist, and a handful of short sentences decide whether the test is right and whether they come back."
      />
      <TubeHero />

      <Section id="quick-answer" title="What is clinical communication skills training?">
        <Callout label="Quick answer">
          <p>
            Clinical communication skills training teaches healthcare staff what to say to patients and colleagues, and how to check
            it was understood. For frontline staff, five moments matter most: <strong>preparing the patient, confirming who they are,
            the words before the needle, the question “what did you see?”, and passing on an urgent result</strong>.
          </p>
          <p>
            Online courses for these roles cost <strong>$12.88 to $277</strong> in December 2026. They teach the ideas. The change
            comes from saying the words out loud and being told how they landed, about ten minutes a week for five weeks.
          </p>
        </Callout>
        <p>
          This guide is for people who run labs, imaging departments and clinics, and for anyone who trains phlebotomists,
          technologists, medical assistants or front-desk staff.
        </p>
      </Section>

      <EvidenceSection />
      <PrepareSection />
      <IdentifySection />
      <NeedleSection />
      <ResultsSection />
      <UrgentSection />
      <CoursesSection />
      <PlanSection />
      <PracticeToolsSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          None of these five moments needs a gifted communicator. Each one is a sentence, and the better sentence is about as long as
          the one your team says now. That is good news, because a sentence can be practiced on a Tuesday morning before the doors
          open.
        </p>
        <p>
          Our recommendation: start with moment two. Stand in the waiting room tomorrow and count how many patients are asked a
          question they can answer with “yes”. It takes an hour, it costs nothing, and it is the one that can put the wrong
          name on someone’s blood. Fix that in a week, then work through the other four.
        </p>
      </Section>

      <CtaBlock
        headline="Practice with a patient who answers to the wrong name"
        body="Build an AI patient who mishears the fasting rule, says yes to everything and asks what you saw. Your staff practice out loud, and you score the sentence that matters. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={[
            'patient-communication-training',
            'nurse-communication-skills-training',
            'difficult-conversations-with-patients',
            'de-escalation-training-healthcare-workers',
          ]}
        />
      </section>
    </PostShell>
  )
}
