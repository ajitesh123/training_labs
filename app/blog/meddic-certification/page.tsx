import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, toc } from './content'
import { CertificateHero } from './figures-hero'
import { CostSection, OfficialSection, TestsSection } from './sections-a'
import { EvidenceSection, PlanSection, PracticeToolsSection, QuestionsSection, WorthItSection } from './sections-b'

export default function MeddicCertificationPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="A MEDDIC certification is one of the cheaper things you can buy in sales training, and it takes an afternoon or two. What it proves is narrower than the name suggests: most levels test whether you know the letters, not whether you can ask a buyer about them. Here are the prices, what each one makes you do, who can call theirs official after a 2026 court ruling, and a four-week plan for the rest."
      />
      <CertificateHero />

      <Section id="quick-answer" title="What does MEDDIC certification cost, and is it worth it?">
        <Callout label="Quick answer">
          <p>
            MEDDIC certification costs <strong>$297 to $597</strong> for most sellers: MEDDIC Academy charges $297 or $597,
            and MEDDICC charges $499 for its MEDDPICC Masterclass. A free introduction exists without a certificate, and the
            trainer level costs <strong>$3,970</strong>.
          </p>
          <p>
            It is worth it if you want an <strong>enterprise software sales job</strong> or your team already uses MEDDIC.
            Most levels are lessons and a quiz, so plan <strong>about four hours of practice</strong> on the questions
            themselves.
          </p>
        </Callout>
        <p>
          This guide is for sellers deciding whether to pay, and managers deciding whether to pay for a team. We read every
          price and requirement on the providers’ own pages in December 2026 and link each one. The example questions and the
          freight deal are ours.
        </p>
      </Section>

      <CostSection />
      <TestsSection />
      <OfficialSection />
      <WorthItSection />
      <QuestionsSection />
      <EvidenceSection />
      <PlanSection />
      <PracticeToolsSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          MEDDIC certification is a fair buy at the low end. For about $300 you get the vocabulary, a certificate an
          employer can verify, and a reason to think about your pipeline differently. It will not make you better at the
          conversations, and the providers that are clear about their tests do not claim otherwise.
        </p>
        <p>
          Our recommendation: start with the free introduction. If you are job hunting, buy the $297 course or the $499
          Masterclass, cancel any renewal you do not need, and prepare one deal story for the interview. If you run a team,
          change the deal review first, with one question, “who said so, and when?”, and pay for certificates only once
          reps are asking for them. Either way, put four hours into saying the eight questions out loud.
        </p>
      </Section>

      <CtaBlock
        headline="Practice on a buyer who says “I make the call” and does not"
        body="Turn a deal you lost into an AI buyer, with the CFO nobody mentioned and the renewal on the same desk. Reps ask the eight questions by voice and get scored on the facts they came back with. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['sales-certification-programs', 'sandler-sales-training-cost', 'sales-role-play-interview', 'sales-coaching-framework']}
        />
      </section>
    </PostShell>
  )
}
