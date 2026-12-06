import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { BenefitTranslator, CourseDaySplit } from './figures-skills'

// ------------------------------------------------------------------------------
// skills, benefits, courses
// ------------------------------------------------------------------------------
export function FiveSkillsSection() {
  return (
    <Section id="five-skills" title="What should a beginner learn first in sales?">
      <p>
        Beginner courses cover a long list: prospecting, rapport, questioning, presenting, objections, closing, follow-up.
        It is all useful, and it is too much to practice at once. Five skills carry a basic sales call, and they build on
        each other in this order:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>Understand the buyer.</strong> Who buys, what problem they have, and what they use today. You cannot ask
          good questions about a problem you cannot describe.
        </li>
        <li>
          <strong>Ask, then summarize.</strong> Open questions (“how do you handle that today?”) and a one-sentence
          summary of what you heard, before you mention your product.
        </li>
        <li>
          <strong>Explain value as benefits.</strong> What a feature does for this buyer, ideally in words they used.
        </li>
        <li>
          <strong>Handle pushback.</strong> Price, timing, “send me some information”, “we already use something”.
          Clarify what the objection means before you answer it.
        </li>
        <li>
          <strong>Ask for a next step.</strong> A specific action on a specific day, not “I’ll follow up”.
        </li>
      </ol>
      <p>
        The hero above shows one line from each week of the plan below. Notice that week one has no pitch in it at all.
        That is deliberate. The most common beginner habit is talking about the product in the first 30 seconds, and the
        fastest fix is a week in which you are not allowed to.
      </p>
      <p>
        What is missing from the list is deliberate. Prospecting lists, closing techniques with names, negotiation
        tactics and CRM habits all matter, and you will learn them in your first months on the job. They are also the
        topics that beginner courses spend the most time on, because they are easy to teach on a slide. The five skills
        above are harder to teach and easier to practice, which is why the plan spends its time on them. A rep who asks
        good questions and books a clear next step will pick up the rest; a rep who knows six closing techniques but
        pitches in the first 30 seconds will not get far enough to use them.
      </p>
    </Section>
  )
}

export function BenefitsSection() {
  return (
    <Section id="benefits" title="Features vs benefits: the skill that changes how buyers hear you">
      <p>
        Every beginner course teaches “features and benefits”, and BOTI’s one-day course outline puts it plainly as
        answering the client’s real question: what is in it for me? The trap is that a generic benefit is not much better
        than a feature. “Saves you time” is something every seller says. What lands is the benefit tied to something
        this buyer told you two minutes ago.
      </p>
      <BenefitTranslator />
      <p>
        This is why skill two comes before skill three. If you did not ask, you have nothing to tie the benefit to. A
        weak call goes “we have automatic bank feeds, invoice matching and multi-currency”, and the buyer nods politely.
        A stronger call asks how month-end goes, hears “three days of matching invoices by hand”, and then mentions only
        the one feature that fixes that. Fewer features, said later, sell more.
      </p>
    </Section>
  )
}

export function CoursesSection() {
  return (
    <Section id="courses" title="Sales training courses for beginners: free and paid">
      <p>
        A course is the fastest way to learn the vocabulary and the shape of a sales conversation. These are six options
        we checked in December 2026, from free self-paced courses to one-day classroom programs, with what each one
        includes for practice.
      </p>
      <DataTable
        columns={['Course', 'Price (Dec 2026)', 'Length', 'Practice included']}
        rows={[
          [<ExtLink key="h" href={SRC.hubspot}>HubSpot Academy, Inbound Sales Certification</ExtLink>, 'Free', '3 hr 6 min: 7 lessons, 22 videos', '5 quizzes; no live practice'],
          [<ExtLink key="c" href={SRC.cursa}>Cursa, Sales Training for Beginners</ExtLink>, 'Free, with a free certificate', '5 hr 52 min of video', 'Multiple-choice exercises'],
          [<ExtLink key="co" href={SRC.coursera}>Coursera, Practical Selling Techniques (Chris Croft)</ExtLink>, 'Free to enroll', 'About 10 hours, 7 modules', 'AI-graded assignments'],
          [<ExtLink key="r" href={SRC.reed}>Reed.co.uk beginner CPD courses</ExtLink>, '474 of 593 listings at £10 to £50', '30 minutes to 60 hours, self-paced', 'Varies by course; check the listing'],
          [<ExtLink key="p" href={SRC.ptp}>PTP, Sales: An Introduction (UK)</ExtLink>, '£450 in person; £375 live virtual day', '1 day', '75 minutes of role plays'],
          [<ExtLink key="b" href={SRC.boti}>BOTI, Sales Fundamentals (South Africa)</ExtLink>, 'R5,654 for one; R2,940 each for 10 (ex VAT)', '1 day, 08:30 to 16:00', 'Practice in pairs in every module'],
        ]}
        note="Prices read from each provider’s page in December 2026. Coursera certificate terms vary by course and plan, so check before you enroll."
      />
      <p>
        The free courses are good, and for a beginner the HubSpot course is a sensible first three hours. But look at the
        last column. The self-paced options teach you what to say and test you with quizzes; none of them puts you on a
        call with someone who pushes back. The classroom courses do include role plays, and that is most of what you are
        paying for. Even then, the practice is a small slice of the day.
      </p>
      <CourseDaySplit />
      <p>
        PTP publishes its full timetable, which makes the arithmetic easy: 75 minutes of role plays in a day that runs
        from 09:30 to 16:30. Split between partners, each delegate sells out loud for somewhere between 25 and 38
        minutes. That is valuable, especially with a trainer watching, but it is between a twelfth and an eighth of what the
        four-week plan below gives you. Use a course for the ideas, then get the repetitions somewhere else. If you want a
        credential as well, our comparison of{' '}
        <Link href="/blog/sales-certification-programs" className={LINK}>
          sales certification programs
        </Link>{' '}
        sorts them by what you do to pass.
      </p>
    </Section>
  )
}
