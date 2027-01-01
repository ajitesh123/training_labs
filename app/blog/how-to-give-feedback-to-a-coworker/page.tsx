import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, toc } from './content'
import { PeerFeedbackHero } from './figures-hero'
import { MovesSection, PeerSection, WhySection } from './sections-a'
import { NothingChangesSection, PracticeSection, PushbackSection, RolePlaysSection } from './sections-b'

export default function FeedbackToCoworkerPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="You are not their boss, so you cannot tell them what to do. You can still tell them what happened and what it did to the work. Here is how to give feedback to a coworker in five moves, six role plays to practice with the pushback you will actually hear, and what to do if nothing changes."
      />
      <PeerFeedbackHero />

      <Section id="quick-answer" title="How do you give feedback to a coworker?">
        <Callout label="Quick answer">
          <p>
            To <strong>give feedback to a coworker</strong>, talk privately and soon. Ask if now is a good time, name one
            specific moment, say what it did to you or the work, make a request rather than an instruction, and ask how they
            see it.
          </p>
          <p>
            Keep it about the task, not their character, and rehearse the opening out loud first. If two honest conversations
            change nothing, tell them you will raise it with your manager, then do.
          </p>
        </Callout>
        <p>
          This guide is for anyone who works alongside people they do not manage: teammates, project partners, the colleague in
          the next seat. The examples use made-up names, and the research behind them was read on 1 January 2027.
        </p>
      </Section>

      <WhySection />
      <PeerSection />
      <MovesSection />
      <RolePlaysSection />
      <PushbackSection />
      <NothingChangesSection />
      <PracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Feedback between coworkers fails in two ways: it never gets said, or it gets said as a verdict. The research says your
          coworker probably wants it more than you think, and that it works best when it stays on a specific piece of work. The
          five moves do both: ask, one moment, the effect, a request, their view.
        </p>
        <p>
          Our recommendation: pick the one piece of feedback you have been sitting on longest. Write the moment, the effect and
          the request in three sentences, say them out loud twice, and have the conversation within two days. If it goes badly,
          you have lost five awkward minutes. If you never have it, you will keep paying for it every week.
        </p>
      </Section>

      <CtaBlock
        headline="Rehearse the conversation before you have it"
        body="Describe your coworker and the moment you need to raise, then practice it by voice with an AI colleague who pushes back the way real people do. Get your opening line right before it counts. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['role-play-exercises-for-managers', 'soft-skills-training-for-employees', 'sales-coaching-techniques', 'sales-coaching-framework']}
        />
      </section>
    </PostShell>
  )
}
