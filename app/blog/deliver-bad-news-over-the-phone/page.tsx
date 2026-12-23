import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, toc } from './content'
import { FirstMinuteHero } from './figures-hero'
import { BeforeYouDialSection, FirstMinuteSection, PhoneOrInPersonSection, WhoAnsweredSection } from './sections-a'
import { AfterCallSection, FamilyCallsSection, PortalFirstSection, PracticeSection } from './sections-b'

export default function DeliverBadNewsOverThePhonePage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most guides to breaking bad news assume a quiet room and a face you can read. Over the phone you have neither, and you may not even know who picked up. Here is how to deliver bad news over the phone, from the checks before you dial to the first minute word for word, calls to family, voicemail, and how to practice."
      />
      <FirstMinuteHero />

      <Section id="quick-answer" title="How do you deliver bad news over the phone?">
        <Callout label="Quick answer">
          <p>
            To <strong>deliver bad news over the phone</strong>, prepare first: the result confirmed, twenty quiet minutes, and the next step
            ready. On the call, <strong>confirm you have the right person</strong>, ask if it is a good time and a private place, give a short
            warning, then say the news in one plain sentence and <strong>stop talking</strong>.
          </p>
          <p>
            Respond to the emotion before adding facts, ask what they understood, and end with a next step that has a day and a time. Never
            leave the result on a voicemail.
          </p>
        </Callout>
        <p>
          This guide is for clinicians, nurses and the staff who make these calls: results lines, front desks, care coordinators. It adds the
          phone-specific steps to the in-person methods most people were taught, such as SPIKES. The research and guidance cited are pages we
          opened on December 23, 2026: the American Family Physician guidance, studies in JAMA Dermatology, JAMA Network Open, the Journal of
          General Internal Medicine and BMC Medical Education, HHS guidance on HIPAA, and the GRIEV_ING training manual. The example calls are
          ours. Privacy rules here are US rules; follow your own organization’s policy and local law.
        </p>
      </Section>

      <PhoneOrInPersonSection />
      <BeforeYouDialSection />
      <FirstMinuteSection />
      <WhoAnsweredSection />
      <FamilyCallsSection />
      <PortalFirstSection />
      <AfterCallSection />
      <PracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Bad news by phone is common, and patients often ask for it. The evidence does not say the phone itself does harm. It says a rushed,
          careless call does: the wrong person on the line, a result left on a machine, the facts delivered to someone driving, and a silence
          filled too fast.
        </p>
        <p>
          Our recommendation: write down your first minute, word for word, and rehearse it out loud until it is yours. Confirm the person,
          check the setting, ask what they have already seen, warn, say it plainly, and wait. Then practice the three calls that go wrong most
          often, the relative who answers, the voicemail and the patient who has been reading the portal, before you have to make them for real.
        </p>
      </Section>

      <CtaBlock
        headline="Rehearse the call before the real one"
        body="Staff practice results calls, family calls and voicemails with an AI patient or relative built from your own cases, on a phone with no face to read, scored on your must-pass items. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['difficult-conversations-with-patients', 'patient-communication-training', 'nurse-communication-skills-training', 'clinical-communication-skills-training']}
        />
      </section>
    </PostShell>
  )
}
