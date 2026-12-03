import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, SRC, toc } from './content'
import { ScriptCardHero } from './figures-hero'
import { ShapeSection, SixScriptsSection, WhatScriptIsSection } from './sections-a'
import { PracticeSection, SecondNoSection, TemplateSection, WriteYourOwnSection } from './sections-b'

export default function ObjectionHandlingScriptPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most objection handling scripts give you a clever first line and leave you alone with what happens next. Here are word-for-word scripts for the six brush-offs reps hear most on cold calls, each with the reply that earns the next step and the one that ends the call well, plus a template to write your own."
      />
      <ScriptCardHero />

      <Section id="quick-answer" title="What is a good objection handling script?">
        <Callout label="Quick answer">
          <p>
            A good objection handling script is <strong>three moves in under 40 words</strong>: agree with
            something true, give <strong>one reason</strong> you called that names a problem people in the
            buyer’s role have, and end on <strong>a question</strong> they can answer.
          </p>
          <p>
            For “I’m not interested”: “That’s fair, you weren’t expecting me. I called because [people like
            you] tell us [problem]. Is that happening at [your company], or am I off base?” Handle the objection{' '}
            <strong>once</strong>. If the buyer says no again, thank them and end the call, and if they ask not
            to be called, stop and log it.
          </p>
        </Callout>
        <p>
          An objection handling script is the line a rep says in the first seconds after a buyer pushes back,
          written in advance and practiced out loud. This guide gives six of them word for word, shows the
          same three-move shape in each, and adds the part most scripts skip: what to say on the second turn.
        </p>
      </Section>

      <WhatScriptIsSection />
      <ShapeSection />
      <SixScriptsSection />
      <SecondNoSection />
      <TemplateSection />
      <WriteYourOwnSection />
      <PracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          An objection handling script is not a way to win an argument with a buyer. It is a short, honest
          first reply that gives them one reason to keep talking, and a plan for both answers they might give
          back. Agree, give one reason, ask one question, and handle the objection once.
        </p>
        <p>
          Our recommendation: start with the “not interested” template, fill the problem slot from your own
          recorded calls, and write the two endings before you write anything else. Then add the other five
          scripts in the order you hear the objections. Practice each one out loud twenty times against
          someone who is allowed to say no, and score the runs on the moves, not the words.
        </p>
        <p>
          If you want those repetitions tonight, you can set up a buyer who says “not interested” in{' '}
          <ExtLink href={SRC.app}>Tough Tongue AI</ExtLink> with the free minutes and see how many runs it takes
          before your reply passes all five checks.
        </p>
      </Section>

      <CtaBlock
        headline="Rehearse the six brush-offs before the next call block"
        body="Build an AI buyer from your own scripts and objections, decide when it opens up and when it says no again, and score every run on the moves your team agreed. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['objection-handling-techniques', 'cold-call-practice', 'sales-role-play-rubric', 'sales-coaching-techniques']}
        />
      </section>
    </PostShell>
  )
}
