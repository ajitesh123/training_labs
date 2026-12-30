import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SHRM_MEDIAN_DAYS, SRC } from './content'
import { FeedbackDelay } from './figures-feedback'
import { WishListSorter } from './figures-musts'

// ------------------------------------------------------------------------------
// must-haves, the feedback deal, the form, calibration, practice
// ------------------------------------------------------------------------------
export function MustHavesSection() {
  return (
    <Section id="must-haves" title="How do you turn a wish list into three must-haves?">
      <p>
        Most managers arrive with a list. Every item on it sounds reasonable, and every item marked required removes some
        share of the people who could do the job. Two questions sort the list, asked about each item in turn:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>Would you reject an otherwise strong candidate without it?</strong> If yes, it is a must-have.
        </li>
        <li>
          <strong>Could a strong hire learn it in the first 90 days?</strong> If yes, it moves to the onboarding plan. If no
          to both, it leaves the ad.
        </li>
      </ol>
      <p>
        Keepable’s <ExtLink href={SRC.keepable}>intake form (December 2026)</ExtLink> asks a similar pair: what would make
        you reject a candidate straight away, and which must-haves a strong candidate could learn in the first three
        months. Asking them out loud, one item at a time, is what makes them work. A manager who wrote “bachelor’s degree”
        without thinking will usually drop it when asked whether they would turn down their best current employee for
        lacking one.
      </p>
      <WishListSorter />
      <p>
        Dropping an item from the ad is not the same as dropping it from the search. Harvard Business School and the
        Burning Glass Institute{' '}
        <ExtLink href={SRC.hbs}>followed firms that removed degree requirements from job postings</ExtLink> (February 2024)
        and found that about 45% of them changed in name only: they kept hiring the same people as before. Across the
        market, the change reached fewer than 1 in 700 hires. A requirement survives in the screener’s questions and the
        interviewers’ instincts long after it leaves the posting.
      </p>
      <p>
        So each must-have should leave the meeting with the question that checks it, and each dropped item should be said
        out loud, with the interviewers told too. Our guide to{' '}
        <Link href="/blog/recruiter-phone-screen-questions" className={LINK}>
          recruiter phone screen questions
        </Link>{' '}
        shows how the three must-haves above become scored questions on a 20-minute call.
      </p>
    </Section>
  )
}

export function FeedbackDealSection() {
  return (
    <Section id="feedback-deal" title="The feedback deal: what does the hiring manager commit to?">
      <p>
        An intake meeting is usually described as the recruiter collecting requirements. It works better as a two-way deal.
        The recruiter commits to a date for the first profiles. The manager commits to a turnaround for every round after
        that. <ExtLink href={SRC.shrmTips}>SHRM’s advice</ExtLink> names this as one of five habits for working with hiring
        managers: make sure the manager commits to a timeline for reviewing resumes and running interviews.
      </p>
      <p>
        Make the commitment specific enough to miss. “Quick feedback” cannot be missed. “A yes or no with one reason, within
        two business days, and interview slots on Tuesday and Thursday afternoons held from today” can. Agree, too, what
        happens when a deadline slips: a ten-minute call instead of a third reminder email.
      </p>
      <FeedbackDelay />
      <p>
        The days add up because every round waits. SHRM’s{' '}
        <ExtLink href={SRC.shrmBench}>2025 recruiting benchmarks</ExtLink> put the median time to fill for nonexecutive
        roles at {SHRM_MEDIAN_DAYS} days, from requisition to accepted offer. A manager who takes five days a round across
        four rounds spends 20 of them waiting. Candidates do not wait as patiently: in Metaview’s 2026 survey, 67% of teams
        said they lose qualified candidates to faster competitors every month.
      </p>
    </Section>
  )
}

export function FormSection() {
  return (
    <Section id="form" title="A one-page recruiter intake meeting form">
      <p>
        Here is the form, with the Brightwell example filled in. Copy the field names into your applicant tracking system
        or a shared document. One page is the limit, because the manager has to read it back in three minutes.
      </p>
      <DataTable
        columns={['Field', 'What to write', 'Example']}
        rows={[
          ['Role and people', 'Title, hiring manager, recruiter, meeting date', 'Night dispatch supervisor; Marcus Hale; December 30'],
          ['Why now', 'One event and what it cost', 'A 1 a.m. breakdown sat until the day team arrived at 6'],
          ['90-day outcomes', 'Two or three, each with a number', 'Night on-time pickups from 88% to 93% by April'],
          ['Must-haves (3 at most)', 'Each with the screen question that checks it', 'Led a shift of 5+; works nights; has handled a bad night alone'],
          ['Teach in 90 days', 'Items moved to onboarding', 'McLeod software; hours-of-service rules'],
          ['Dropped', 'Items removed from the ad, said out loud', 'Bachelor’s degree; 5+ years'],
          ['Pay and level', 'Approved range; who signs above it', '$68,000 to $78,000; VP of Ops above that'],
          ['Interview loop', 'Names, lengths, the decision maker', 'Screen 20 min; Marcus 45 min; day lead 30 min. Marcus decides'],
          ['The pitch', 'Why a strong person says yes, and why they say no', 'Yes: a new lead role with a clear target. No: four nights a week'],
          ['Feedback deal', 'Turnaround per round; first calibration date', 'Yes or no with a reason in 2 business days; 3 profiles Thursday'],
        ]}
        note="The example is made up. Pay figures, names and percentages are for illustration."
      />
      <p>
        Send it within the hour, while the meeting is fresh. A form the manager reads the next morning is still a draft,
        and the first correction they make is usually the most useful line on it.
      </p>
    </Section>
  )
}

export function CalibrationSection() {
  return (
    <Section id="calibration" title="After the meeting: the calibration check">
      <p>
        Some managers will say “I’ll know it when I see it” no matter how well you ask. Take them at their word and show
        them. Within two business days, send three real profiles and ask for a yes or no with one reason for each. Pick them
        on purpose: one clearly in, one clearly out on a single must-have, and one borderline. The borderline profile teaches
        the most.
      </p>
      <p>
        In our example, Marcus says no to the borderline candidate: “She ran a day shift. Nights are different.” Nobody had
        said that in the meeting. The must-have becomes “has led a night or overnight shift”, the form goes back to Marcus the
        same afternoon, and the next twenty profiles are better for it. TapTalent’s form makes this a rule: revisit the
        intake after the first 5 to 10 candidates have been reviewed.
      </p>
      <p>
        It is also the cheapest meeting in the search, which may be why it is the first to go when teams are stretched; that
        31% figure from the LHRA study above is the warning. Ten minutes of calibration in week one saves rejecting fifteen
        profiles one at a time in week three.
      </p>
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice" title="How do recruiters practice intake meetings?">
      <Disclosure />
      <p>
        The hard part is not knowing the questions. It is asking the second one to someone senior who is in a hurry. New
        recruiters accept the first answer because pushing back feels rude, so the skill has to be rehearsed before it is
        needed. A colleague plays the hiring manager from a card with one of three habits:
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>The rusher:</strong> “Just repost the old ad, I need someone by the first.” The test is whether the
          recruiter gets the 90-day outcome anyway.
        </li>
        <li>
          <strong>The vague one:</strong> “I’ll know it when I see it.” The test is whether the recruiter books the
          calibration instead of guessing.
        </li>
        <li>
          <strong>The over-specifier:</strong> twelve must-haves, all of them firm. The test is whether the recruiter asks
          the two questions item by item without arguing.
        </li>
      </ul>
      <p>
        Score the practice the way you would score the real thing: count how many lines on the finished form hold a number,
        a name, a date or an event, out of ten, and check that the pay sign-off and the feedback date are on it. Our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          role play rubric guide
        </Link>{' '}
        shows how to write score levels two observers will agree on, and the{' '}
        <Link href="/blog/role-play-exercises-for-managers" className={LINK}>
          role play exercises for managers
        </Link>{' '}
        work from the other side of the table.
      </p>
      <p>
        When no manager has time to play the part, an AI can. In{' '}
        <ExtLink href="https://app.toughtongueai.com">Tough Tongue AI</ExtLink> you can describe Marcus, give him the vague
        answers to start with, and have him give the specific answer only after a good follow-up. The{' '}
        <ExtLink href={SRC.ttai}>pricing page</ExtLink> listed 25 free minutes and a $20 Starter plan with 150 minutes a
        month when we checked in December 2026. Our{' '}
        <Link href="/blog/recruiter-training-program" className={LINK}>
          recruiter training program
        </Link>{' '}
        guide places the intake meeting in a six-week plan alongside the other four conversations a new recruiter has to
        learn.
      </p>
    </Section>
  )
}
