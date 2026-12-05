import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, SRC, toc } from './content'
import { CollectionsCallHero } from './figures-hero'
import { CallModelSection, HardMomentsSection, WhatToLearnSection } from './sections-a'
import { CoursesSection, IndiaRulesSection, PracticePlanSection, UsRulesSection } from './sections-b'

export default function CollectionsAgentTrainingPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Collections agent training usually means a compliance course and a few days of shadowing. Then a new agent hears “I lost my job” or “that isn’t my debt” on a live call and says the wrong thing. Here is the call model, the rules agents must say out loud in the US and India, what courses cost, and a four-week practice plan."
      />
      <CollectionsCallHero />

      <Section id="quick-answer" title="What is collections agent training?">
        <Callout label="Quick answer">
          <p>
            Collections agent training teaches three things: the <strong>rules</strong> for your market, a{' '}
            <strong>call model</strong> agents follow every time, and the <strong>hard moments</strong> where calls go
            wrong. In the US the rules are the FDCPA and Regulation F: the debt collector disclosure, calls only between{' '}
            <strong>8 a.m. and 9 p.m.</strong> local time, and the <strong>7-in-7</strong> call limit. In India, RBI
            rules from January 1, 2027 limit recovery calls to <strong>08:00 to 19:00</strong> and require an IIBF
            certificate.
          </p>
          <p>
            Online courses teach the rules for <strong>$36.75 to $300</strong> a module. Few of them score an agent
            saying the words on a call, so plan <strong>four weeks of scored practice</strong> before anyone works live
            accounts.
          </p>
        </Callout>
        <p>
          This guide is for team leads and trainers at agencies, lenders and BPOs who run collections calls. It covers
          consumer debt collection by phone in the US and India, with a note on UK courses. It is not legal advice: have
          your compliance team approve the scripts you train.
        </p>
      </Section>

      <WhatToLearnSection />
      <CallModelSection />
      <HardMomentsSection />
      <UsRulesSection />
      <IndiaRulesSection />
      <CoursesSection />
      <PracticePlanSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Collections training fails in a predictable place. Agents pass the compliance course, then meet a consumer who
          is scared, angry or sure the debt is not theirs, and fall back on pushing for payment. The complaint data
          shows where that happens: disputes, threats and statements that were not true.
        </p>
        <p>
          Our recommendation: buy a short course for the rules, then spend your real training time on scored practice.
          Teach the eight checkpoints as the spine of every call. Drill the four hard moments until the switch from
          collecting to listening is automatic. Make the compliance items pass or fail, and move agents to live accounts
          only after they clear the week-four mark on recorded calls. In India, start now: the January 2027 rules make
          every call a recording someone may review.
        </p>
        <p>
          If you want to hear how your agents handle “I lost my job” before a real borrower says it, you can build that
          borrower in <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> with the free minutes and run it tonight.
        </p>
      </Section>

      <CtaBlock
        headline="Let agents hear “that isn’t my debt” before a borrower says it"
        body="New collectors rehearse hardship, dispute and stop-calling moments with an AI borrower built from your scripts, scored on your compliance checklist. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['bpo-training-program', 'sales-role-play-rubric', 'objection-handling-script', 'insurance-sales-training']}
        />
      </section>
    </PostShell>
  )
}
