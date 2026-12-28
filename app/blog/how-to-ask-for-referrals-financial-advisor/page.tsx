import Link from 'next/link'
import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { LINK, SRC, meta, post, toc } from './content'
import { ReferralPathHero } from './figures-hero'
import { MomentsSection, OneSentenceSection, ShouldYouAskSection } from './sections-a'
import { CoiSection, IntroductionSection, PracticeSection, ScriptsSection, ThankYouSection } from './sections-b'

export default function AskForReferralsFinancialAdvisorPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most advice on how to ask for referrals as a financial advisor is about phrasing the ask. The 2026 data points somewhere else: practices that never asked grew faster from referrals than practices that asked every few months. What helped was a clear description of who the advisor serves. Here is that sentence, when to say it, the scripts and the rules on thanking clients."
      />
      <ReferralPathHero />

      <Section id="quick-answer" title="How should a financial advisor ask for referrals?">
        <Callout label="Quick answer">
          <p>
            To <strong>ask for referrals as a financial advisor</strong>, ask rarely and specifically. Write one sentence that
            names <strong>who you help, when, and with which decision</strong>, and say it when a client thanks you or mentions
            someone in that situation. Then offer a no-obligation conversation and a short note the client can forward.
          </p>
          <p>
            In the Kitces Research 2026 study, practices that <strong>never proactively asked</strong> had 5.4% referral-driven
            client growth, against <strong>3.0% for those asking more than once a year</strong>. Thank every referrer, but check
            any gift with compliance: under the SEC marketing rule, a paid referral is a compensated testimonial.
          </p>
        </Callout>
        <p>
          This guide is for financial advisors and planners, and the managers who coach them. The numbers come from the{' '}
          <ExtLink href={SRC.kitces}>Kitces Research 2026 marketing study</ExtLink> and the SEC rule text, both read on 28
          December 2026. The scripts are written for this post as examples. They are not compliance advice, so have your firm
          review any wording you adopt.
        </p>
        <p>
          The referral moment is one of six client conversations covered in our{' '}
          <Link href="/blog/financial-advisor-sales-training" className={LINK}>
            financial advisor sales training
          </Link>{' '}
          guide. This one goes deeper on that moment alone.
        </p>
      </Section>

      <ShouldYouAskSection />
      <OneSentenceSection />
      <MomentsSection />
      <ScriptsSection />
      <IntroductionSection />
      <ThankYouSection />
      <CoiSection />
      <PracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Asking for referrals more often does not seem to bring more of them. In the 2026 Kitces data, the practices that grew
          most from referrals were the ones that asked least, and the habit most linked to growth, a clear description of the
          ideal client, was one of the least used. Clients refer when they know exactly who to send and when the next step is
          easy.
        </p>
        <p>
          Our recommendation: this week, write your one sentence from your ten favourite clients, put it on your website, and
          practise saying it after a thank-you until it sounds like a fact. Stop asking for names. Watch for the moment a client
          mentions someone else, and have a three-sentence note ready to forward. Thank every referrer in words, and keep gifts
          out of it unless compliance has signed off.
        </p>
        <p>
          To rehearse the thank-you and the mention with a client who reacts the way yours do, you can set one up in{' '}
          <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> with the free minutes.
        </p>
      </Section>

      <CtaBlock
        headline="Practise the referral moment, not the referral ask"
        body="Set up an AI client who thanks you, mentions a sister who is retiring or calls worried after a market drop, and check that you say your one sentence and nothing more. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['financial-advisor-sales-training', 'insurance-sales-training', 'objection-handling-techniques', 'sales-coaching-techniques']}
        />
      </section>
    </PostShell>
  )
}
