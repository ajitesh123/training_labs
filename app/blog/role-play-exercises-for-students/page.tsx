import { Callout } from '@/components/blog/post/callout'
import { CtaBlock } from '@/components/blog/post/cta-block'
import { FaqSection } from '@/components/blog/post/faq-section'
import { PostHeader } from '@/components/blog/post/post-header'
import { PostShell, Section } from '@/components/blog/post/post-shell'
import { RelatedReading } from '@/components/blog/post/related-reading'
import { meta, post, toc } from './content'
import { RoleCardHero } from './figures-hero'
import { CollegeSection, HighSchoolSection, MiddleSchoolSection, RoleCardsSection, WhySection } from './sections-a'
import { AtHomeSection, DebriefSection, GradeSection, RunItSection } from './sections-b'

export default function RolePlayExercisesForStudentsPage() {
  return (
    <PostShell toc={toc}>
      <PostHeader
        category={meta.category}
        date={meta.date}
        readTime={meta.readTime}
        title={post.title}
        lede="Role play exercises for students work when each student has something to do and someone is listening for it. Here are twelve exercises for middle school, high school and college, each with two role cards and a pass mark, plus a way to run them that gets every student talking instead of five."
      />
      <RoleCardHero />

      <Section id="quick-answer" title="What are good role play exercises for students?">
        <Callout label="Quick answer">
          <p>
            Good role play exercises for students practice a conversation they will really have: asking for help, saying no, apologizing,
            asking for an extension, calling a stranger, or going to office hours. Give each student a <strong>role card with a goal</strong>{' '}
            and one fact the other side does not know, and a <strong>pass mark</strong> of three or four things a classmate can hear.
          </p>
          <p>
            Run them in <strong>trios</strong>: speaker, partner and observer, four minutes of play, three of debrief, then rotate. In a
            50-minute period that gives every student a turn in each seat, where a fishbowl at the front gives five students one turn.
          </p>
        </Callout>
        <p>
          This guide is for teachers, advisors and career staff who want students to practice everyday communication rather than act out a
          story. The exercises are grouped by level, but most of them work a level up or down with small changes to the cards.
        </p>
      </Section>

      <WhySection />
      <RoleCardsSection />
      <MiddleSchoolSection />
      <HighSchoolSection />
      <CollegeSection />
      <RunItSection />
      <DebriefSection />
      <GradeSection />
      <AtHomeSection />

      <Section id="faq" title="FAQ">
        <FaqSection faqs={post.faqs} />
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          The difference between a role play students remember and one they dread is rarely the scenario. It is whether each student had a goal,
          whether anyone was listening for something specific, and whether they got to say the better line before the bell.
        </p>
        <p>
          Our recommendation: pick one exercise from your level this week, print the two cards and the pass mark, and run it in trios with a
          hard four-minute stop. Debrief speaker first, rewind one moment, and grade the second attempt. If it works, add exercise 6, the phone
          call, next week. It is the one students avoid, and the one they will need first.
        </p>
      </Section>

      <CtaBlock
        headline="Give every student a partner who never gets tired of card B"
        body="Students practice phone calls, interviews and hard conversations by voice with an AI partner built from your role cards, and see their pass mark after each try. Start with 25 free minutes."
      />

      <section className="mb-12">
        <h2 className="tl-mono mb-4 text-sm font-semibold text-ink">[ Related reading ]</h2>
        <RelatedReading
          slugs={['role-play-in-teaching', 'mock-interviews-for-college-students', 'classroom-management-role-play-scenarios', 'soft-skills-training-for-employees']}
        />
      </section>
    </PostShell>
  )
}
