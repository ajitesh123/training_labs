import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { NeverAskSwap, ScoreSheet } from './figures-sheet'

// ------------------------------------------------------------------------------
// score sheet, never ask, before and after the call, practice
// ------------------------------------------------------------------------------
export function ScoreSheetSection() {
  return (
    <Section id="score-sheet" title="A phone screen score sheet, with a decision rule">
      <p>
        Hireqwik’s <ExtLink href={SRC.hireqwik}>template guide</ExtLink> names the two parts most phone screen templates
        leave out: the rating scale and the decision rule. Without them, two recruiters can ask the same questions and reach
        opposite conclusions about the same person. The sheet below has both. Knockouts are pass or fail. The three
        must-haves are scored 1 to 4. Motivation, pay and timing are notes for the hiring manager, not scores.
      </p>
      <ScoreSheet />
      <p>
        Agree the rule with the hiring manager at intake, before there is a candidate to argue about, and write down why a
        “hold” exists: it is for one specific doubt that one more question can settle, not a parking lot. Score straight
        after the call, before you look at the next candidate, as{' '}
        <ExtLink href={SRC.peopleops}>People Ops Club’s template</ExtLink> advises; scores drift once you start comparing.
        And write what the person said, in their words. Our{' '}
        <Link href="/blog/recruiter-training-program" className={LINK}>
          recruiter training program
        </Link>{' '}
        guide shows a note a hiring manager can act on next to one they cannot.
      </p>
    </Section>
  )
}

export function NeverAskSection() {
  return (
    <Section id="never-ask" title="What should a recruiter never ask on a phone screen?">
      <p>
        The risky questions on a screen are rarely hostile. They are friendly, and they slip out exactly when the call is
        going well. A recruiter says “it’s nights” and follows it with “do you have kids?” because that is what you would
        ask a neighbor. Pick a topic to see the swap.
      </p>
      <NeverAskSwap />
      <p>
        The pattern is the same each time: ask about a requirement of the job, never about the part of someone’s life you
        guess might get in the way. The <ExtLink href={SRC.eeocFamily}>EEOC’s page on family questions</ExtLink> lists
        pregnancy, marital status, children and child care arrangements as inquiries that may be regarded as evidence of
        intent to discriminate. Its pages on <ExtLink href={SRC.eeocCitizen}>citizenship</ExtLink>,{' '}
        <ExtLink href={SRC.eeocHealth}>disability</ExtLink> and{' '}
        <ExtLink href={SRC.eeocArrest}>arrest records</ExtLink> follow the same logic. When a candidate volunteers something
        personal, thank them, do not follow up, keep it out of your notes, and go back to the job: “The schedule is four
        nights a week. Can you work it?”
      </p>
      <p>
        Pay is the rule that catches experienced recruiters, because asking used to be routine. As of December 2026,{' '}
        <ExtLink href={SRC.salaryBan}>18 states and Washington, D.C.</ExtLink> bar private employers from asking applicants
        what they earned before, and cities add their own. A screen that states the range and asks where in it the person
        needs to land works in every state. Our recruiter training guide has an eight-question quiz on the rest of these
        rules, if you want to test a new recruiter before their first live call.
      </p>
    </Section>
  )
}

export function BeforeAfterSection() {
  return (
    <Section id="before-after" title="Before and after the call">
      <p>
        <strong>Before.</strong> Text first. In a <ExtLink href={SRC.pew}>Pew Research Center survey</ExtLink> of 10,211 US
        adults (July 2020), only 19% said they generally answer a cellphone call from an unknown number, while 67% let it
        ring and check the voicemail. A text with your name, the company, the role and a time turns a cold number into an
        expected call. If they still miss it, leave a voicemail that says why you are calling.
      </p>
      <p>
        <strong>Opening.</strong> Say how long the call will take, what you will cover and that you are taking notes. It
        takes fifteen seconds and it lets you interrupt a long answer later without seeming rude: “Let me stop you there so
        we have time for the pay question.”
      </p>
      <p>
        <strong>Closing.</strong> End with a date, not “we’ll be in touch”. Then keep it. People Ops Club’s template sets
        two business days to advance, hold or reject, and tells you to send the rejections yourself. Candidates notice when
        nobody does: in Greenhouse’s 2025 report, 63% of US candidates said they had been ghosted after a job interview,
        and the first conversation with a recruiter was named as often as the hiring manager interview, at 29% each.
      </p>
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice" title="How do you train recruiters to run a phone screen?">
      <Disclosure />
      <p>
        Knowing the eight questions takes ten minutes. Running them with a real person who rambles, dodges or overshares
        takes practice. Role-play the candidates who break the structure, one at a time, and score the recruiter on whether
        the sheet still got filled in:
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>The rambler</strong> gives a four-minute answer to the crew question. The skill is a polite interruption
          that steers back: “How many people were on that shift?”
        </li>
        <li>
          <strong>The vague one</strong> says “I’m a people person”. The skill is one follow-up, the same one everyone
          gets.
        </li>
        <li>
          <strong>The volunteer</strong> mentions a sick parent while talking about nights. The skill is not following up,
          and returning to the schedule.
        </li>
        <li>
          <strong>The pay-first caller</strong> asks for the range before you have introduced yourself. The skill is
          saying it plainly.
        </li>
        <li>
          <strong>The passive candidate</strong> is not looking. The skill is finding their reason to move before the
          must-have questions.
        </li>
      </ul>
      <p>
        Write the score levels for the recruiter the same way you wrote them for candidates; our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          role play rubric guide
        </Link>{' '}
        shows how to make two observers agree. Colleagues can play these candidates for a week before they run out of
        patience. An AI candidate does not: in{' '}
        <ExtLink href="https://app.toughtongueai.com">Tough Tongue AI</ExtLink> you can describe the rambler or the
        volunteer and have a new recruiter screen them until the sheet comes back complete. The{' '}
        <ExtLink href={SRC.ttai}>pricing page</ExtLink> listed 25 free minutes and a Business plan at $299 a month for 15
        seats when we checked in December 2026.
      </p>
    </Section>
  )
}
