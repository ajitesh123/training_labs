import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, SRC, toc } from './content'
import { GapHero } from './figures-hero'
import { ArchitectureSection, HumanBaselineSection, MeasuredSection } from './sections-a'
import { InterruptionsSection, PausesSection, TestSection, WhyTrainingSection } from './sections-b'

export default function VoiceAiLatencyPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="The first thing people judge in AI roleplay is not the script or the voice. It is the gap after they stop talking, and what happens when they pause, say “mm-hm” or cut in. Here is what voice AI latency is, what the 2026 measurements show, why pauses and interruptions matter as much as speed, and a ten-minute test you can run on any tool."
      />
      <GapHero />

      <Section id="quick-answer" title="What is voice AI latency?">
        <Callout label="Quick answer">
          <p>
            Voice AI latency is the <strong>gap between the moment you stop talking and the moment you
            hear the reply</strong>. People answer each other within about <strong>200 milliseconds</strong>.
            Voice agents measured on real calls in 2026 took <strong>1.3 to 1.7 seconds</strong> at the
            median, and past about <strong>two seconds</strong> callers think the line has dropped.
          </p>
          <p>
            For AI roleplay, speed is only half of realism. The other half is turn-taking: the AI
            should <strong>wait through a pause</strong>, <strong>keep going through “mm-hm”</strong>,
            and <strong>stop when you really interrupt</strong>. Test all three before you buy.
          </p>
        </Callout>
        <p>
          The strip at the top shows the gap three ways. Two people barely leave one: in{' '}
          <ExtLink href={SRC.stivers}>a ten-language study</ExtLink> the median was 100 milliseconds.
          The two AI lanes come from{' '}
          <ExtLink href={SRC.coach}>one coaching tool built both ways</ExtLink> in 2026, and the
          difference between them is the difference between a slow colleague and a bad phone line.
        </p>
        <p>
          This guide is for training and enablement leads choosing an AI roleplay tool, and for
          anyone who has tried one and found it “felt off” without being able to say why. Usually
          it is one of three things: the reply is late, the AI jumps in when you pause, or it talks
          over you when you interrupt.
        </p>
      </Section>

      <HumanBaselineSection />
      <MeasuredSection />
      <ArchitectureSection />
      <PausesSection />
      <InterruptionsSection />
      <WhyTrainingSection />
      <TestSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Voice AI latency is the gap a listener hears between their last word and the reply. People
          leave about 100 to 200 milliseconds; the voice agents measured in 2026 left 1.3 to 1.7
          seconds at the median; and somewhere past two seconds the conversation breaks. Published
          numbers often measure a smaller piece than that, so measure the whole gap yourself.
        </p>
        <p>
          Our recommendation: judge an AI roleplay tool on three things together. Replies should
          start in about a second on most turns and never leave two seconds of silence. The AI
          should wait through a one-second pause to think and talk through a “mm-hm,” but stop
          within about half a second when you really cut in. And it should stay in character when
          you push. Run the ten-minute test on the scenario you will actually use, listen to the
          recording, and pick the tool that passes all three rather than the one with the best
          latency claim.
        </p>
        <p>
          You can run the test on a sales scenario in <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink>{' '}
          with the free minutes, then run it on any other tool you are considering.
        </p>
      </Section>

      <CtaBlock
        headline="Test the pause, the “mm-hm” and the cut-in yourself"
        body="Reps practice discovery calls and pricing objections with an AI buyer that holds its position, built from your playbook and scored on your rubric. Run the ten-minute realism test with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['chatgpt-sales-training', 'best-ai-sales-training-tools-2026', 'ai-roleplay-pricing', 'objection-handling-techniques']}
        />
      </section>
    </PostShell>
  )
}
