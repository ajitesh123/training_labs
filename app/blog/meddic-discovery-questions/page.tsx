import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { SRC, meta, post, toc } from './content'
import { DealSheetHero } from './figures-hero'
import { HowManySection, QuestionsSection, WhichCallSection } from './sections-a'
import { BackfireSection, FollowUpSection, PassMarksSection, PracticeSection } from './sections-b'

export default function MeddicDiscoveryQuestionsPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Every MEDDIC question list gives you the first question. The deal is won or lost on the second one, the follow-up you ask when the buyer says “we’ll decide soon”. Here are the MEDDIC discovery questions for each letter, the vague answer you will hear, the follow-up that gets a fact, which call to ask it on, and the note to write down."
      />
      <DealSheetHero />

      <Section id="quick-answer" title="What are good MEDDIC discovery questions?">
        <Callout label="Quick answer">
          <p>
            Good <strong>MEDDIC discovery questions</strong> ask for a number, a name or a date, ideally about something
            that already happened: which number would move and what it is today (Metrics), who approved the last purchase
            this size (Economic buyer), what would rule an option out (Decision criteria), what happened after the last
            vendor was picked (Decision process), what made them take the call now (Identify pain), and who else wants
            this fixed (Champion).
          </p>
          <p>
            Ask <strong>11 to 14 questions per call</strong>, not all of them, and save one{' '}
            <strong>follow-up</strong> for every vague answer.
          </p>
        </Callout>
        <p>
          This guide is for account executives and SDRs running discovery with MEDDIC or MEDDPICC, and for the managers who
          coach them. MEDDIC dates to 1996, when, according to{' '}
          <ExtLink href={SRC.meddiccHistory}>MEDDICC’s history of the framework</ExtLink>, Dick Dunkel built it at PTC from
          a study of why deals were won and lost. The letters have not changed much since. What changes from rep to rep is
          whether a vague answer gets written down as a fact.
        </p>
        <p>
          The questions and answers in this guide use one made-up deal throughout: a field-service scheduling app sold to
          Northwind Heating & Air, an HVAC company with 60 technicians. The research behind the numbers was read on 29
          December 2026.
        </p>
      </Section>

      <HowManySection />
      <WhichCallSection />
      <QuestionsSection />
      <FollowUpSection />
      <PassMarksSection />
      <BackfireSection />
      <PracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          MEDDIC discovery questions are the easy part. You can find 48 of them in one place. The skill is in three habits:
          ask no more than 11 to 14 questions on a call and spread them out, give the letters your contact cannot answer to
          later calls, and follow every vague answer with one question about the past, a unit, a name or a date.
        </p>
        <p>
          Our recommendation: before your next discovery call, pick the three letters it is for, write the opening question
          and the follow-up for each, and after the call, score each letter as none, claim or fact. Whatever is not a fact
          goes on the next agenda. Practice the follow-ups against a buyer who answers vaguely until they come out without
          thinking.
        </p>
      </Section>

      <CtaBlock
        headline="Practice the second question, not just the first"
        body="Build an AI buyer from your own deal who says “finance handles that” and “we’ll decide soon” until your rep follows up, then score each letter as none, claim or fact. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading slugs={['meddic-certification', 'saas-sales-training', 'sales-role-play-rubric', 'sales-coaching-techniques']} />
      </section>
    </PostShell>
  )
}
