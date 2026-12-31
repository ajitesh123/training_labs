import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, toc } from './content'
import { RolePlayHero } from './figures-hero'
import { AnswersSection, QuestionsSection, RolePlaySection, StagesSection } from './sections-a'
import { AskThemSection, CredentialingSection, FieldRideSection, PaySection, PracticeSection } from './sections-b'

export default function MedicalDeviceSalesInterviewQuestionsPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="A medical device sales interview is four to six rounds, a day in a rep’s car and a role play with a surgeon who already likes your competitor. Here are the medical device sales interview questions managers ask at each stage, what a strong answer contains, the credentialing and pay questions candidates fumble, and a week of practice that covers all of it."
      />
      <RolePlayHero />

      <Section id="quick-answer" title="What questions are asked in a medical device sales interview?">
        <Callout label="Quick answer">
          <p>
            Common <strong>medical device sales interview questions</strong> are: why medical device sales; your best result,
            with the number; a deal you lost; a time you learned something technical fast; how you would win a surgeon loyal to
            a competitor; whether you are comfortable in the OR and with on-call hours; and your pay expectations.
          </p>
          <p>
            Most processes add a <strong>role play</strong> and a <strong>field ride</strong> with a working rep. Strong answers
            are specific, carry a number, stay honest about clinical experience and end by asking for a next step.
          </p>
        </Callout>
        <p>
          This guide is for candidates, from career changers to reps moving over from other industries, and for the managers who
          interview them. The examples use a made-up surgical stapler and made-up candidates. The research behind the numbers was
          read on 31 December 2026.
        </p>
      </Section>

      <StagesSection />
      <QuestionsSection />
      <AnswersSection />
      <RolePlaySection />
      <FieldRideSection />
      <CredentialingSection />
      <PaySection />
      <AskThemSection />
      <PracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Medical device sales interview questions are predictable. What separates candidates is whether their answers are
          specific, honest about clinical experience and built around numbers, and whether they ask for the next step at the end
          of every round. The role play and the field ride decide more offers than any single question, and both reward the same
          habit: ask before you talk, then listen.
        </p>
        <p>
          Our recommendation: write five stories with a number in each, score them against the three marks per question, and
          rehearse the surgeon role play out loud at least three times with someone who pushes back. Gather your immunization and
          training records before the final round, bring posted pay data to the pay question, and treat the field ride as the
          interview it is.
        </p>
      </Section>

      <CtaBlock
        headline="Run the surgeon role play before the panel does"
        body="Practice with an AI surgeon who already uses a competitor, has four minutes and pushes back on every claim, then see which marks you earned. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['medical-device-sales-training', 'sales-role-play-interview', 'healthcare-sales-training', 'sales-role-play-rubric']}
        />
      </section>
    </PostShell>
  )
}
