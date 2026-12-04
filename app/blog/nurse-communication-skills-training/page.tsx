import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, SRC, toc } from './content'
import { ShiftHero } from './figures-hero'
import { EvidenceSection, HandoffSection, SbarSection } from './sections-a'
import { CoursesSection, DelegationSection, PlanSection, SpeakingUpSection } from './sections-b'

export default function NurseCommunicationSkillsTrainingPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most nurse communication skills training is about talking with patients. A shift also depends on four conversations with colleagues: the call to a physician, the handoff, the request to an aide, and the moment an order looks wrong. Here are scripts for each, what the research says training changes, and what courses cost."
      />
      <ShiftHero />

      <Section id="quick-answer" title="What is nurse communication skills training?">
        <Callout label="Quick answer">
          <p>
            Nurse communication skills training is <strong>spoken practice</strong> for the conversations that
            decide whether care goes to plan. With colleagues, that means four:{' '}
            <strong>SBAR</strong> for calling a physician, <strong>I-PASS</strong> for handoffs, a{' '}
            <strong>repeat-back</strong> when you delegate, and <strong>CUS</strong> when something looks unsafe.
          </p>
          <p>
            Online courses cost <strong>$19 to $149</strong> and mostly teach the frameworks. Two-day courses with
            actors cost <strong>£500 to £695</strong> in the UK. The cheapest thing that works is a ten-minute
            drill on the unit every week.
          </p>
        </Callout>
        <p>
          This guide covers the team side on purpose. If you need the patient side, we have separate guides to
          patient communication training and to difficult conversations with patients, linked at the end. The
          skills overlap, but the pressure is different. A patient wants to understand. A physician at 2 am wants
          to know what you need.
        </p>
      </Section>

      <EvidenceSection />
      <SbarSection />
      <HandoffSection />
      <DelegationSection />
      <SpeakingUpSection />
      <CoursesSection />
      <PlanSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Nurses do not need another acronym. They need to have said the hard sentence out loud before the shift
          when it counts. SBAR, I-PASS, the repeat-back and CUS are all short enough to learn in an afternoon, and
          all of them fall apart under interruption unless they have been practiced that way.
        </p>
        <p>
          Our recommendation: start with one conversation, not four. Pick the one behind your unit’s most recent
          near miss, run a ten-minute drill on it every week for a month, and have a charge nurse listen to three
          real ones before and after. Buy a course if your nurses need contact hours. Put the rest of the budget
          into time away from the floor to practice.
        </p>
        <p>
          If you want to try a physician who interrupts you tonight, you can build one in{' '}
          <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> with the free minutes and see whether your request
          comes out before the pushback does.
        </p>
      </Section>

      <CtaBlock
        headline="Practice the 2 am call at 2 pm"
        body="Nurses rehearse SBAR calls, handoffs and speaking up with an AI physician or colleague built from your unit’s own cases, scored on the checklist you already use. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={[
            'patient-communication-training',
            'difficult-conversations-with-patients',
            'de-escalation-training-healthcare-workers',
            'sales-role-play-rubric',
          ]}
        />
      </section>
    </PostShell>
  )
}
