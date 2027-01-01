import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, toc } from './content'
import { DeskMorningHero } from './figures-hero'
import { CoursesSection, EmergencySection, PrivacySection, ResultsSection } from './sections-a'
import { DeskSection, PlanSection, PracticeSection, PrepSection } from './sections-b'

export default function MedicalReceptionistTrainingPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Medical receptionist courses teach terminology, billing and the scheduling screen. Then the phone rings and someone says their dad has chest pain. Here is medical receptionist training for the calls that carry the risk: what to say, what never to say, and a two-week plan to practice them before they happen for real."
      />
      <DeskMorningHero />

      <Section id="quick-answer" title="What should medical receptionist training cover?">
        <Callout label="Quick answer">
          <p>
            Good <strong>medical receptionist training</strong> covers the systems (scheduling, insurance, the patient record)
            and, above all, six conversations: asking about emergencies before putting anyone on hold, results requests, family
            callers, voicemail, prep instructions such as fasting, and the upset patient at the desk.
          </p>
          <p>
            Most receptionists learn on the job in a few days to a month. Spend that time on scripted role plays with pass
            marks, then supervised live calls, then unannounced mock calls before the new hire works the phones alone.
          </p>
        </Callout>
        <p>
          This guide is for practice managers training a new front desk hire, and for receptionists who want to be ready before
          their first shift. The scripts use a made-up clinic, Cedar Lane, and every figure and price was read on 1 January
          2027. Let your clinicians sign the red-flag list.
        </p>
      </Section>

      <CoursesSection />
      <EmergencySection />
      <ResultsSection />
      <PrivacySection />
      <PrepSection />
      <DeskSection />
      <PlanSection />
      <PracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          A medical receptionist course teaches the systems. Your practice has to teach the conversations, because those are
          where a slip becomes a missed heart attack, a privacy complaint or a wasted blood draw. The good news from the
          research is that small, exact sentences work: one question before hold, one clear fasting instruction at booking,
          one limited voicemail.
        </p>
        <p>
          Our recommendation: write the six scripts on one page, have your clinicians sign the red-flag list, and give every
          new receptionist two weeks that end with unannounced mock calls. Rehearse the emergency call at least once a month
          with the whole front desk, because it is the call everyone hopes never comes and the one nobody can afford to
          fumble.
        </p>
      </Section>

      <CtaBlock
        headline="Let your new receptionist take the hard calls first in practice"
        body="Build AI callers from your own red-flag card and scripts: the chest-pain call, the relative who wants details, the patient who wants their result read out. Your team practices until the right words come first. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['patient-communication-training', 'difficult-conversations-with-patients', 'de-escalation-training-healthcare-workers', 'front-desk-role-play-script']}
        />
      </section>
    </PostShell>
  )
}
