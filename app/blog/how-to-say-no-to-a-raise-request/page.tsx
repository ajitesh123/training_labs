import Link from 'next/link'
import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { LINK, meta, post, toc } from './content'
import { RaiseNoHero } from './figures-hero'
import { FirstMinuteSection, RangeSection, WhichNoSection } from './sections-a'
import { ComesWithSection, PracticeSection, PushbackSection, RightsSection } from './sections-b'

export default function SayNoToRaisePage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Someone good asks for more money and the answer is no. Said badly, that no sounds like a maybe or a cover, and they start looking. Here is how to say no to a raise request so it lands: what to say in the first minute, the numbers to show, what must come with the no, and the rules on what they may ask."
      />
      <RaiseNoHero />

      <Section id="quick-answer" title="How do you say no to a raise request?">
        <Callout label="Quick answer">
          <p>
            To <strong>say no to a raise request</strong>, give the answer in the first minute, then the one real reason. Show
            where their pay sits in the range for the role, say what would change the answer, and set a date to review it. Send the
            same points in writing that day.
          </p>
          <p>
            Skip any of those and the no sounds like a maybe or a cover. If you cannot explain the no with numbers, check whether
            it should be a yes before you say it.
          </p>
        </Callout>
        <p>
          This guide is for managers and owners who have been asked and have to answer no. The examples follow one made-up case:
          Lena, an account manager on $76,000, asks for $84,000. Every study, price and law cited was read on 2 January 2027. For a
          hard talk without a manager’s authority behind it, see our guide to{' '}
          <Link href="/blog/how-to-give-feedback-to-a-coworker" className={LINK}>
            giving feedback to a coworker
          </Link>
          .
        </p>
      </Section>

      <WhichNoSection />
      <RangeSection />
      <FirstMinuteSection />
      <ComesWithSection />
      <RightsSection />
      <PushbackSection />
      <PracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Saying no to a raise request is not the hard part. The hard part is everything that has to come with it: the real reason,
          the numbers behind it, a path the person controls and a date you keep. Most employees already suspect they are underpaid,
          so a no that hides the range confirms the suspicion, and a no with no path gives them a reason to look elsewhere.
        </p>
        <p>
          Our recommendation: before the meeting, work out which no it is and pull the range for the role. Open with the answer,
          show compa-ratio and range position, name the result or role that changes the answer, and book the review before they
          leave. Rehearse it once out loud with someone who pushes back, because the first time you hear “so it’s a maybe?” should
          not be in the real meeting.
        </p>
      </Section>

      <CtaBlock
        headline="Rehearse the no before you say it"
        body="Build an AI employee from your own case: the pay range, the reason and a hidden pushback line. Practice until the answer comes in the first minute and the date comes every time. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['role-play-exercises-for-managers', 'how-to-give-feedback-to-a-coworker', 'deliver-bad-news-over-the-phone', 'soft-skills-training-for-employees']}
        />
      </section>
    </PostShell>
  )
}
