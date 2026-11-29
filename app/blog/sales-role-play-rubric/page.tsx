import Link from 'next/link'
import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, SRC, toc } from './content'
import { RubricScoringHero } from './figures-hero'
import {
  CalibrateSection,
  DrillsSection,
  LevelsSection,
  RubricVsChecklistSection,
  ScenarioSection,
  TemplateSection,
  TryItSection,
  WeightsSection,
} from './sections'

const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

export default function SalesRolePlayRubricPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most role play feedback is a mood: “good energy, work on discovery.” A sales role play rubric turns it into something a rep can act on and a second manager would agree with. Here is a template you can copy, how to weight it by call type, how to write levels you can actually hear, and how to get your raters to agree."
      />
      <RubricScoringHero />

      <Section id="quick-answer" title="What is a sales role play rubric?">
        <Callout label="Quick answer">
          <p>
            A sales role play rubric is a scoring guide for practice calls: <strong>four to six criteria</strong>{' '}
            (such as discovery, objection handling and the next step), each with{' '}
            <strong>three to five levels described as behavior you can hear</strong>, plus{' '}
            <strong>weights</strong> that fit the call type and one or two <strong>pass or fail gates</strong>.
          </p>
          <p>
            Start with the five-criteria, four-level template below. Weight it for the call you are
            practicing, then have every manager score the same three recordings and rewrite any level they
            disagree on by more than one step.
          </p>
        </Callout>
        <p>
          The call at the top shows what a good sales role play rubric buys you. The rep opened well and
          asked a real follow-up question, then gave away 15 percent the moment price came up. A total of
          12 out of 20 says “fine.” The row-by-row score says exactly what to practice next. If you coach
          from recordings, our{' '}
          <Link href="/blog/sales-coaching-techniques" className={LINK}>
            sales coaching techniques for call reviews
          </Link>{' '}
          pair well with everything here.
        </p>
      </Section>

      <RubricVsChecklistSection />
      <TemplateSection />
      <WeightsSection />
      <LevelsSection />
      <TryItSection />
      <CalibrateSection />
      <DrillsSection />
      <ScenarioSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          A sales role play rubric is a short list of criteria with levels you can hear, weighted for the
          call you are practicing. The level descriptions do most of the work: they make feedback specific,
          make two managers agree, and make the next drill obvious.
        </p>
        <p>
          Our recommendation: copy the five-criteria template, change the words to your process, and add
          two gates. Weight it per call type the way the{' '}
          <ExtLink href={SRC.ncscDiscovery}>sales competitions</ExtLink> do. Run one calibration hour with
          your managers before any score counts for anything, keep the three recordings as anchors, and
          read every rep’s results by criterion, never by total alone.
        </p>
        <p>
          If you want to see your rubric score a practice call, you can attach it to an AI buyer in{' '}
          <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> and run a session with the free minutes.
        </p>
      </Section>

      <CtaBlock
        headline="Put your rubric on every practice call"
        body="Reps rehearse discovery, pricing objections and next steps with an AI buyer, and every attempt is scored against the rubric your managers calibrated, criterion by criterion. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['sales-coaching-techniques', 'sales-coaching-framework', 'objection-handling-techniques', 'sales-onboarding-checklist']}
        />
      </section>
    </PostShell>
  )
}
