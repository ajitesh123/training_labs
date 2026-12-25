import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, toc } from './content'
import { CallHero } from './figures-hero'
import { ScenariosSection, SessionSection, WhyScriptsFailSection } from './sections-a'
import { PhysicianCardSection, ScoringSection, VariationsSection } from './sections-b'

export default function SbarRolePlayScenariosPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most SBAR role play scenarios give the nurse a script and the physician nothing to say, so the practice is a recital. Here are ten nurse-to-doctor calls with both sides written: the physician’s first reply, the pushback, the fact that is easy to skip, and the pass marks an observer can score in a 20-minute session."
      />
      <CallHero />

      <Section id="quick-answer" title="What makes a good SBAR role play scenario?">
        <Callout label="Quick answer">
          <p>
            A good <strong>SBAR role play scenario</strong> has <strong>two cards</strong>: the nurse’s, with the patient facts and one fact
            that is easy to leave out, and the physician’s, with a first reply, <strong>one pushback</strong> and a rule not to ask for the
            missing fact.
          </p>
          <p>
            Run it in threes (nurse, physician, observer) and score <strong>five marks</strong>: the problem in the first sentence, a
            baseline, an assessment said aloud, a request with a time, and a read-back. Ten scenarios are below.
          </p>
        </Callout>
        <p>
          The scenarios, cards and pass marks here are practice cases written for this post, not clinical guidance; adapt them to your
          unit’s protocols. The research and definitions come from studies and agency pages we read on December 25, 2026.
        </p>
      </Section>

      <WhyScriptsFailSection />
      <SessionSection />
      <ScenariosSection />
      <PhysicianCardSection />
      <ScoringSection />
      <VariationsSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          SBAR is easy to learn and hard to use on a busy night, because the hard parts are saying what you think and asking for something
          specific from someone who would rather not come. Model scripts teach the order. Role play under pushback teaches the rest.
        </p>
        <p>
          Our recommendation: write a physician’s card for every scenario, with one pushback and the rule not to rescue, and score every call
          on the five marks. Start new graduates with scenario 3, the stranger on cross-cover, and scenario 10, the fast order, then run one
          call a week rather than one workshop a year, since the skill fades between sessions.
        </p>
      </Section>

      <CtaBlock
        headline="Give every nurse a physician who pushes back"
        body="Turn these scenario cards into voice role plays where the AI physician follows the card, says “can it wait until morning?” and scores each call on the five marks. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['nurse-communication-skills-training', 'clinical-communication-skills-training', 'deliver-bad-news-over-the-phone', 'de-escalation-training-healthcare-workers']}
        />
      </section>
    </PostShell>
  )
}
