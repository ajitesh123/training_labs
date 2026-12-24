import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, toc } from './content'
import { ScriptCardHero } from './figures-hero'
import { ArrivalSection, HowToRunSection, MoneySection } from './sections-a'
import { PracticeSection, PrivacySection, ScheduleSection, ScoringSection, StaySection } from './sections-b'

export default function FrontDeskRolePlayScriptPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most front desk training tells agents what to practice and leaves the words to them. These twelve front desk role play scripts give the words: the guest’s line, the fact only the guest knows, what a passing reply sounds like, and the marks an observer checks, including the calls where the friendly answer breaks a rule."
      />
      <ScriptCardHero />

      <Section id="quick-answer" title="What is a front desk role play script?">
        <Callout label="Quick answer">
          <p>
            A <strong>front desk role play script</strong> is a short card for practicing one guest conversation: the guest’s opening line,
            a hidden fact only the person playing the guest knows, the lines that pass, and <strong>two or three pass marks</strong> an
            observer checks.
          </p>
          <p>
            Below are twelve, grouped by arrival, money, privacy and the stay. Run each in threes (desk, guest, observer) in about five
            minutes, and treat the privacy, service animal and accessibility lines as <strong>must-pass</strong>.
          </p>
        </Callout>
        <p>
          Agents already know their scenarios. What they rarely get is the wording for the ones with rules attached: what they may ask
          about a service dog, how to explain a mandatory fee, why a caller cannot have a room number. The rules cited here come from pages
          we opened on December 24, 2026; the scripts, hidden facts and example numbers are ours, so fit them to your property first.
        </p>
      </Section>

      <HowToRunSection />
      <ArrivalSection />
      <MoneySection />
      <PrivacySection />
      <StaySection />
      <ScoringSection />
      <ScheduleSection />
      <PracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          A front desk role play script works when it has the words, a hidden fact that rewards good questions, and pass marks an observer
          can check without guessing. Six of the twelve here carry rules (fees, holds, service animals, accessible rooms, room numbers and
          keys), and that is where practice pays off most.
        </p>
        <p>
          Our recommendation: start with the three privacy scripts, because the friendly instinct is the unsafe one. Run one script per
          agent at the start of each shift, score both tries, and keep the scores. In three weeks every agent has said every passing line
          out loud before a guest needed it.
        </p>
      </Section>

      <CtaBlock
        headline="Give the night shift a guest to practice with"
        body="Turn any script above into an AI guest who says the opening line, holds the hidden fact and scores each run against your pass marks, so agents can rehearse when no colleague is free. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['hospitality-training-for-hotel-staff', 'call-center-training-program', 'soft-skills-training-for-employees', 'retail-sales-training']}
        />
      </section>
    </PostShell>
  )
}
