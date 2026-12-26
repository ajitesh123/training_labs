import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { SRC, meta, post, toc } from './content'
import { SwitchTrackHero } from './figures-hero'
import { EveryScriptSection, FirstContactSection, PaymentSection } from './sections-a'
import { ComplaintsSection, LawyersSection, PassMarksSection, SwitchTracksSection } from './sections-b'

export default function DebtCollectionScriptsPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most debt collection scripts cover the greeting and the payment ask, then stop. The calls that go wrong start when the consumer is not who you expected, the voicemail picks up, or they say “that’s not my debt.” Here are ten scripts, word for word, with the line each agent must say, what they must never say, and a pass mark to score."
      />
      <SwitchTrackHero />

      <Section id="quick-answer" title="What should a debt collection script include?">
        <Callout label="Quick answer">
          <p>
            A compliant <strong>debt collection script</strong> confirms identity before any detail, gives the{' '}
            <strong>“attempt to collect a debt”</strong> disclosure on the first call and “from a debt collector” on every later one, asks for
            payment and pauses, and <strong>reads back</strong> any arrangement.
          </p>
          <p>
            It also needs ready lines for <strong>voicemail, third parties, hardship, disputes, stop requests, lawyers and lawsuit
            questions</strong>, the moments behind most complaints. Ten scripts with pass marks are below.
          </p>
        </Callout>
        <p>
          The rules come from Regulation F (<ExtLink href={SRC.part}>12 CFR part 1006</ExtLink>) as published on eCFR, and the complaint
          counts from the CFPB’s 2026 FDCPA annual report, both read on December 26 and 27, 2026. The scripts are training examples written
          for this post, not legal advice.
        </p>
      </Section>

      <EveryScriptSection />
      <FirstContactSection />
      <PaymentSection />
      <SwitchTracksSection />
      <LawyersSection />
      <ComplaintsSection />
      <PassMarksSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          A debt collection script is less about persuasion than about switching. The payment conversation is a small part of the call. The
          lines that protect the consumer and the agency are the ones for the voicemail, the wrong person, the dispute, the stop request, the
          lawyer and the lawsuit question, and those are the ones agents improvise when the script does not have them.
        </p>
        <p>
          Our recommendation: print all ten scripts, make scripts 1, 2 and 3 pass-or-fail from the first week, and score at least five calls
          per agent each week on the switch-track scripts, where fluent agents still slip. Fix the script first when many agents fail the same
          mark, and coach the agent when only one does.
        </p>
      </Section>

      <CtaBlock
        headline="Let agents rehearse the dispute before the consumer raises it"
        body="Turn these ten scripts into voice role plays where an AI consumer disputes, asks you to stop calling or mentions a lawyer mid-call, and score each one on the pass marks. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['collections-agent-training', 'objection-handling-script', 'call-center-training-program', 'insurance-sales-objections']}
        />
      </section>
    </PostShell>
  )
}
