import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, toc } from './content'
import { BikeSaleHero } from './figures-hero'
import { BikeSection, FourMoreSection, JobOfferSection, PickSection } from './sections-a'
import { DebriefSection, MoreExercisesSection, PracticeSection, RunSheetSection } from './sections-b'

export default function NegotiationExercisesForStudentsPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most lists of negotiation exercises for students name a game and stop. Without numbers you cannot post results, and without results the debrief turns into opinions. Here are six exercises with secret role sheets, point tables and timings, how to run one in a single period, and the debrief that makes it stick."
      />
      <BikeSaleHero />

      <Section id="quick-answer" title="What are good negotiation exercises for students?">
        <Callout label="Quick answer">
          <p>
            Start with a <strong>single-issue sale</strong> where each side has a secret walk-away price, then a{' '}
            <strong>multi-issue job offer</strong> scored in points, then a <strong>group dispute</strong> with hidden reasons. Run each in one
            period: brief, prepare, negotiate, <strong>post every pair’s result on the board</strong>, and debrief by comparing results.
          </p>
          <p>
            The comparison does most of the teaching. In one study, 48% of student pairs who compared two example cases before negotiating used
            the strategy those cases taught, against 16% of pairs who read them separately.
          </p>
        </Callout>
        <p>
          These negotiation exercises for students are free to copy for class use and run from middle school to law school. If you need
          polished simulations with teaching notes, the Harvard and Kellogg catalogs are listed near the end, with prices. Each exercise
          here lists its players, its minutes, a pass mark you can tick while you walk the room, and questions for the debrief.
        </p>
      </Section>

      <PickSection />
      <BikeSection />
      <JobOfferSection />
      <FourMoreSection />
      <RunSheetSection />
      <DebriefSection />
      <MoreExercisesSection />
      <PracticeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          The negotiation exercises that teach the most have three things: numbers, secrets and a results board. Start with the bike sale,
          move to the job offer, add a group dispute, and save the lease renewal for older students. Keep the same shape every class, and
          protect the debrief over everything else.
        </p>
        <p>
          Our recommendation: run exercise 1 this week in one period, post every result, and spend fifteen minutes on the four debrief
          questions. Before the job offer, hand out two short cases to compare. If you teach law or an MBA, add one paid simulation from PON
          or Kellogg each term for the teaching notes.
        </p>
      </Section>

      <CtaBlock
        headline="Give every student the other side of the table"
        body="Turn your exercise into an AI counterpart that keeps to the secret role sheet, so students can run the job offer or the lease renewal again at home and get feedback on what they said. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['role-play-exercises-for-students', 'negotiation-training-for-sales', 'role-play-in-teaching', 'mock-interviews-for-college-students']}
        />
      </section>
    </PostShell>
  )
}
