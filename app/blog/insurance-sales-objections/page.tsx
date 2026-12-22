import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, SRC, toc } from './content'
import { ThreeLinesHero } from './figures-hero'
import { LifeSection, RenewalsSection, ThreeRepliesSection } from './sections-a'
import { MedicareSection, NeverSaySection, PracticeSection, TableSection } from './sections-b'

export default function InsuranceSalesObjectionsPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Insurance sales objections sound the same in every line and mean different things in each. “Too expensive” is usually a guess in life insurance, a real bill in home and auto, and a question with legal limits on the answer in Medicare. Here are replies for each line, the 2026 numbers behind them, and the lines agents must not say."
      />
      <ThreeLinesHero />

      <Section id="quick-answer" title="What are the most common insurance sales objections?">
        <Callout label="Quick answer">
          <p>
            The most common <strong>insurance sales objections</strong> are price, “I already have coverage,” “I need to talk to my spouse,”
            “send me something,” and “I’ll think about it.” On home and auto renewals, the big one is{' '}
            <strong>“my premium went up and I never filed a claim.”</strong>
          </p>
          <p>
            The reply depends on the line. In life insurance, about <strong>three in four</strong> people overestimate the price, so ask what
            they guessed. In home and auto, the increase is real, so show what changed and offer to shop it. In Medicare, the rules decide some
            of the words, starting with never calling a $0 premium <strong>“free.”</strong>
          </p>
        </Callout>
        <p>
          This guide is for new agents and the managers who train them. The data comes from pages we opened on December 22, 2026: the{' '}
          <ExtLink href={SRC.limraToolkit}>2026 Insurance Barometer Study</ExtLink>, NerdWallet and Matic premium reports, the Bureau of Labor
          Statistics, the NAIC model laws and the federal Medicare marketing rules. The example replies are ours. Check your carrier’s approved
          wording and your state’s rules before you use them; this is not legal advice.
        </p>
      </Section>

      <ThreeRepliesSection />
      <LifeSection />
      <RenewalsSection />
      <MedicareSection />
      <TableSection />
      <NeverSaySection />
      <PracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Insurance sales objections are not one list. The words repeat across lines, but the reply has to match what the client is actually
          looking at: a guess about life insurance, a real renewal bill, or a Medicare plan with rules on how you describe it.
        </p>
        <p>
          Our recommendation: build your objection sheet by line, not by objection. For each line, write the question you ask first, the thing
          you check, and the promise you never make, then drill the two-objection round until the second reply comes out as calmly as the
          first. Start with the renewal call if you sell home and auto. It is the objection your clients are most likely to be right about,
          and the one where an honest “let me shop it by Friday” keeps them.
        </p>
      </Section>

      <CtaBlock
        headline="Rehearse the second objection, not just the first"
        body="Agents practice life, home, auto and Medicare objections with an AI client built from your own objection list, who pushes back twice and gets scored on your must-pass items. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading slugs={['insurance-sales-training', 'medicare-agent-training', 'objection-handling-script', 'financial-advisor-sales-training']} />
      </section>
    </PostShell>
  )
}
