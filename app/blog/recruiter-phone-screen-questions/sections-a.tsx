import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { AnswerScorer, CallPlan } from './figures-answers'

// ------------------------------------------------------------------------------
// length, the questions in order, weak and strong answers
// ------------------------------------------------------------------------------
export function LengthSection() {
  return (
    <Section id="length" title="How long should a recruiter phone screen be?">
      <p>
        Shorter than most calendars assume. The best data we found comes from{' '}
        <ExtLink href={SRC.phonescreen}>PhoneScreen.AI (October 2026)</ExtLink>, which sells an automated screener and
        reported on 2,486 completed screens for 83 hiring teams, mostly for hourly and high-volume roles. The questioning
        part of the median screen took 4.4 minutes, the middle half ran 2.7 to 6.9 minutes, and about nine in ten finished
        under ten. Screens with eight or more questions took a median 6.6 minutes. That excludes the pitch and the
        candidate’s own questions, and a human recruiter talks more than software, but the lesson holds: length comes from
        the number of questions, not the slot in the calendar.
      </p>
      <p>
        For professional roles, guides plan longer. Dover’s <ExtLink href={SRC.dover}>recruiter screen (November 2026)</ExtLink>{' '}
        runs 30 minutes; Hireqwik’s <ExtLink href={SRC.hireqwik}>template (November 2026)</ExtLink> fits a structured call
        into 15. Interview Signal’s advice is the useful one: <ExtLink href={SRC.interviewersignal}>choose by what the call
        must settle</ExtLink>, not by habit.
      </p>
      <CallPlan />
      <p>
        Either way, a screen is not a first interview. It checks whether there is evidence for each must-have and whether
        the basics work for both sides. Selling the company in depth and testing how someone thinks belong to the stages
        after it, with the people who passed.
      </p>
    </Section>
  )
}

export function QuestionsSection() {
  return (
    <Section id="questions" title="Recruiter phone screen questions, in the order to ask them">
      <p>
        Order matters as much as wording. Knockouts go first, so neither side spends twenty minutes on a call that was over
        in minute one, and the pay range goes in the first sentence. In Greenhouse’s{' '}
        <ExtLink href={SRC.greenhouse}>2025 Workforce and Hiring Report</ExtLink>, being told the salary was one of the
        most common points at which US candidates ghosted an employer (22%). Better they hear it from you now than walk away
        after the panel.
      </p>
      <p>
        The example screen is for the night dispatch supervisor from our{' '}
        <Link href="/blog/recruiter-intake-meeting" className={LINK}>
          recruiter intake meeting
        </Link>{' '}
        guide. The hiring manager agreed three must-haves there: has led a shift of five or more, has handled a bad night
        alone, and can work nights. Each one becomes a scored question below.
      </p>
      <DataTable
        columns={['#', 'Ask', 'Listen for', 'Mark']}
        rows={[
          ['1', '“Before anything else: the job is four nights a week, 6 p.m. to 4:30 a.m., at our yard, paying $68,000 to $78,000. Does any part of that rule it out for you?”', 'A clear yes or no. “Should be fine” earns one more question.', 'Knockout'],
          ['2', '“Are you legally authorized to work in the United States?”', 'Yes or no. Nothing else.', 'Knockout'],
          ['3', '“What made you reply to this one, and why now?”', 'A reason about the work, not only about leaving', 'Note'],
          ['4', '“Tell me about the largest shift or crew you’ve led. How many people, and what did you decide on your own?”', 'A number of people and one decision made alone', '1 to 4'],
          ['5', '“Tell me about your worst night at work in the last year. What went wrong, and what did you do before morning?”', 'Steps in order, a result, what changed after', '1 to 4'],
          ['6', '“How long have you worked nights, and what made it work or stop working?”', 'Months or years, and the routine behind it', '1 to 4'],
          ['7', '“Where in the range do you need to land, when could you start, and what else are you in process for?”', 'A number inside the range, a date, any competing offers', 'Note'],
          ['8', '“What would you need to know about this job before you’d say yes?”', 'Their real worry, which the hiring manager should hear', 'Note'],
        ]}
        note="Swap the role details for your own; keep the order. Ask every candidate for the role the same questions in the same sequence."
      />
      <p>
        <ExtLink href={SRC.shrm}>SHRM’s tips for recruiters</ExtLink> cover the same ground from a different angle: what
        the person liked and disliked in past roles, what made them stay, what pushed them to leave, pay, location and
        goals. Use whichever wording you like. What makes it a structured screen is that the questions are fixed before the
        first call and every candidate hears them in the same order.
      </p>
      <p>
        If you are the candidate reading this, these are the questions you are most likely to hear. Prepare one specific
        story for each requirement in the job ad, with a number in it, and know where in the posted range you need to
        land. Our{' '}
        <Link href="/blog/mock-interviews-for-college-students" className={LINK}>
          mock interview guide
        </Link>{' '}
        has a way to rehearse them out loud.
      </p>
    </Section>
  )
}

export function AnswersSection() {
  return (
    <Section id="answers" title="What does a weak, an okay and a strong answer sound like?">
      <p>
        A score means nothing unless the levels were written before the call. Write four for each scored question, in
        plain words, and give every answer the highest level it fully reaches. Then try it on the answers below: they are
        the kind a recruiter hears in one afternoon for the same job.
      </p>
      <AnswerScorer />
      <p>
        The gap between a 2 and a 4 is often not the candidate. It is a missing follow-up. When an answer is thin, ask
        once, and ask everyone the same way: “How many people?”, “What happened next?”, “What would you do differently?”
        Then score what you heard. A recruiter who digs three times with one candidate and none with another is comparing
        their own curiosity, not two people.
      </p>
    </Section>
  )
}
