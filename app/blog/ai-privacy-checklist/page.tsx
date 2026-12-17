import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, toc } from './content'
import { WhoIsRealHero } from './figures-hero'
import { ChecklistSection, DeleteSection, InventedSection, WhoseDataSection } from './sections-a'
import { LawsSection, NoteSection, OurAnswersSection, ScoreSection } from './sections-b'

export default function AiPrivacyChecklistPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Your legal team will ask what happens to customer data. In a practice call there isn’t any. There is a recording of your own employee getting something wrong, with a score on it. This AI privacy checklist starts there."
      />
      <WhoIsRealHero />

      <Section id="quick-answer" title="What should an AI privacy checklist ask a training vendor?">
        <Callout label="Quick answer">
          <p>
            Ask what goes into a practice call, who hears it, how long it stays, and who sees the score. Do not sign until three answers are in
            writing: <strong>no supplier trains models on your recordings</strong>, <strong>how many days</strong> audio, transcript and score
            are kept, and <strong>who can open a score</strong>.
          </p>
          <p>
            Then do two things the vendor cannot do for you. <strong>Invent every customer</strong>, so no real person’s details go in. And{' '}
            <strong>keep practice scores out of performance reviews</strong>.
          </p>
        </Callout>
        <p>
          This is for whoever has to approve an AI roleplay or coaching tool: a head of sales, someone in L&D, or the person in legal who was sent
          a link at four o’clock on a Friday.
        </p>
      </Section>

      <WhoseDataSection />
      <InventedSection />
      <ChecklistSection />
      <DeleteSection />
      <ScoreSection />
      <LawsSection />
      <NoteSection />
      <OurAnswersSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          A long security questionnaire feels thorough and can still miss the point. Nobody on your team lies awake over encryption. They wonder
          who is going to hear the call where they froze.
        </p>
        <p>
          Our recommendation: invent the customers, get questions 5, 7 and 10 in writing, give scores to the rep and one coach, and send the note
          before the first login. You can do all of it in a week. Then people will practice the things they are bad at, and you bought the tool
          for exactly that.
        </p>
      </Section>

      <CtaBlock
        headline="Bring the twelve questions"
        body="Book half an hour with the founder and go through the list one by one, or try a practice call with an invented customer first. 25 minutes are free."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading slugs={['pilot-success-criteria', 'ai-roleplay-pricing', 'chatgpt-sales-training', 'role-play-exercises-for-managers']} />
      </section>
    </PostShell>
  )
}
