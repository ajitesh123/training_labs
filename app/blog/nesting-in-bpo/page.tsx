import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, SRC, toc } from './content'
import { GlidePathHero } from './figures-hero'
import { AfterNestingSection, GlidePathSection, HowLongSection, NestingDaySection } from './sections-a'
import { ExitRuleSection, MissedExitSection, NonVoiceSection, PracticeSection } from './sections-b'

export default function NestingInBpoPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Nesting in BPO is the stretch between the classroom and the floor, when new agents take real customer calls with a safety net. Most guides stop at the definition and a range of weeks. This one covers the weekly targets, what a nesting day should hold, how to decide who exits, and what to do with the agents who do not."
      />
      <GlidePathHero />

      <Section id="quick-answer" title="What is nesting in BPO?">
        <Callout label="Quick answer">
          <p>
            <strong>Nesting in BPO</strong> is the supervised period after classroom training when new agents handle live calls, chats or
            emails with lower targets and a trainer or subject matter expert close by. It usually lasts <strong>one to four weeks</strong>.
          </p>
          <p>
            Run it as a glide path: handle time allowances that shrink each week, harder call types added as quality holds, and support that
            moves further away. Let agents exit on <strong>evidence, not a date</strong>: the client’s QA bar met over several days, with no
            critical errors.
          </p>
        </Callout>
        <p>
          The term comes from the nesting bay, the protected group of seats where a new batch sits together near its trainers. ICMI’s 2006
          training report called it transition training and described it as a “nesting area” where new hires handle real contacts in a
          controlled setting. Reliasourcing describes the usual path in three stages: classroom training, nesting, then production. Nesting is the only stage where a new
          agent meets real customers and still has someone beside them.
        </p>
        <p>
          The sources in this guide are pages we opened on December 23, 2026: BPO and workforce planning guides, the COPC standard, and surveys
          from ProcedureFlow, ContactBabel and ICMI. The weekly plans, the shift and the example agents in the figures are ours, built to show
          the method; adjust every number to your process and your client’s targets.
        </p>
      </Section>

      <HowLongSection />
      <GlidePathSection />
      <NestingDaySection />
      <ExitRuleSection />
      <MissedExitSection />
      <AfterNestingSection />
      <NonVoiceSection />
      <PracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Nesting in BPO is short, usually one to four weeks, and it decides more about a new agent’s first months than any classroom module.
          The period itself is not the hard part. The hard parts are the targets that move each week, the daily loop of one fix, practice and a
          score, and the rule that decides who leaves.
        </p>
        <p>
          Our recommendation: before the next batch starts, write three things on one page and agree them with the client. The glide path, week
          by week. The exit rule, with the quality bar, the count, the window and the critical errors. And the plan for agents who miss it,
          by reason. Then hold to it. Release 8.0 of the <ExtLink href={SRC.copcR8}>COPC CX Standard</ExtLink> requires that people who make
          frequent errors be disabled from transactions until the issue is fixed. A written exit rule, with its critical errors, is how you
          show you already do that for new agents.
        </p>
      </Section>

      <CtaBlock
        headline="Give nesting agents the calls the queue won’t"
        body="New agents rehearse the exact call type they keep failing, with an AI customer built from your process and scored on your QA form, in the last twenty minutes of the shift. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading slugs={['bpo-training-program', 'call-center-training-program', 'collections-agent-training', 'sales-onboarding-checklist']} />
      </section>
    </PostShell>
  )
}
