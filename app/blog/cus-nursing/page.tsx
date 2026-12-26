import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { SRC, meta, post, toc } from './content'
import { SameWorryHero } from './figures-hero'
import { EachWordSection, ExamplesSection, WhySilentSection } from './sections-a'
import { CusVsSbarSection, PracticeSection, TwoChallengeSection } from './sections-b'

export default function CusNursingPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="CUS in nursing is three phrases a nurse can say when an order or a plan looks wrong: I’m concerned, I’m uncomfortable, this is a safety issue. Most guides stop at the acronym. Here is what each word signals, the lines for eight real situations, what to do after the second no, and a 15-minute drill with pass marks."
      />
      <SameWorryHero />

      <Section id="quick-answer" title="What is CUS in nursing?">
        <Callout label="Quick answer">
          <p>
            <strong>CUS</strong> is a TeamSTEPPS speaking-up tool: say <strong>“I’m concerned”</strong> with the fact you noticed, then{' '}
            <strong>“I’m uncomfortable”</strong> with why it matters, and if it is still not resolved, <strong>“this is a safety issue”</strong>{' '}
            with the action you are taking.
          </p>
          <p>
            If the safety issue is not acknowledged, go to your supervisor. Under the <strong>two-challenge rule</strong>, voice the concern at
            least twice, then move up the chain of command and tell the team.
          </p>
        </Callout>
        <p>
          The definitions come from AHRQ’s <ExtLink href={SRC.cus}>CUS</ExtLink> and{' '}
          <ExtLink href={SRC.rule}>two-challenge rule</ExtLink> pages, reviewed May 2023 and read on December 26, 2026. The cases, lines and
          pass marks below are practice material written for this post, not clinical guidance; adapt them to your unit’s policies.
        </p>
      </Section>

      <WhySilentSection />
      <EachWordSection />
      <ExamplesSection />
      <TwoChallengeSection />
      <CusVsSbarSection />
      <PracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          CUS works because it moves the weight from the speaker to the words. A junior nurse does not have to sound forceful or certain. They
          have to say three agreed phrases, each with a fact, and name what they are holding. The two-challenge rule then decides when the
          conversation leaves the bedside.
        </p>
        <p>
          Our recommendation: teach CUS in one sentence and practice it in many calls. Run the 15-minute drill monthly with a prescriber who
          pushes back twice, start with the dose and discharge cases, add the peer case once the basics hold, and tell physicians in the same
          orientation that hearing “this is a safety issue” means stopping to look.
        </p>
      </Section>

      <CtaBlock
        headline="Practice saying “this is a safety issue” before you need it"
        body="Turn these eight cases into voice role plays where the AI prescriber brushes off the first two challenges and the call is scored on the five pass marks. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['sbar-role-play-scenarios', 'nurse-communication-skills-training', 'clinical-communication-skills-training', 'de-escalation-training-healthcare-workers']}
        />
      </section>
    </PostShell>
  )
}
