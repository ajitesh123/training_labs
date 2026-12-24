import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, toc } from './content'
import { MeetingRunHero } from './figures-hero'
import { DrillsSection, RunSheetSection, WhyPracticeSection } from './sections-a'
import {
  AirtimeSection,
  BetweenSection,
  GamesSection,
  MeasureSection,
  PickSection,
  RemoteSection,
  WeeklySection,
} from './sections-b'

export default function SalesTrainingIdeasForMeetingsPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Most lists of sales training ideas for meetings give you thirty topics and no way to run them. This one gives you ten drills that fit a 30-minute slot, each with a set-up, a run, and a pass mark an observer can check, plus how to pick the drill from your calls and get every rep selling."
      />
      <MeetingRunHero />

      <Section id="quick-answer" title="What are good sales training ideas for a meeting?">
        <Callout label="Quick answer">
          <p>
            The best <strong>sales training ideas for a meeting</strong> are short drills on one moment from this week’s calls, run so
            that every rep says the line out loud: an <strong>objection relay</strong>, a cold call opener the buyer can cut off, saying
            the price and then staying quiet, or rewinding a real call clip.
          </p>
          <p>
            Fit them in a <strong>30-minute slot with 15 minutes of practice in threes</strong> and one pass mark per drill. Pick the drill
            from evidence, keep it for two or three weeks, and check that the line shows up on real calls.
          </p>
        </Callout>
        <p>
          A drill differs from a topic in one way: it ends with someone saying something to a buyer and someone else checking it. “Price
          objections” is a topic. “Say the price, then stay quiet while an observer counts the seconds” is a drill. The research cited here
          comes from pages we opened on December 24, 2026; the drills, timings and example replies are ours, so fit them to your team.
        </p>
      </Section>

      <WhyPracticeSection />
      <RunSheetSection />
      <DrillsSection />
      <PickSection />
      <AirtimeSection />
      <GamesSection />
      <WeeklySection />
      <RemoteSection />
      <BetweenSection />
      <MeasureSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          The weekly meeting is the cheapest training slot you have: the team is already there, and the time is already booked. Most of it
          goes to talking about selling. Turning half of it into practice, in threes, on one moment, with one pass mark, gives every rep a
          scored repetition each week without adding a single meeting.
        </p>
        <p>
          Our recommendation: start next week with the call clip rewind, because the clip picks the topic for you. Run the 30-minute sheet
          as written, keep the drill for three weeks, and count the behavior on five calls per rep before and after. If the count moves, you
          have a meeting format worth keeping. If it does not, change the drill, not the habit of practicing.
        </p>
      </Section>

      <CtaBlock
        headline="Give reps a buyer for this week’s drill"
        body="Build the buyer from your meeting’s drill, with the hidden fact and the pass mark, and let reps run it between meetings while managers see each run scored. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading slugs={['sales-training-topics', 'sales-role-play-rubric', 'sales-coaching-techniques', 'why-sales-training-fails']} />
      </section>
    </PostShell>
  )
}
