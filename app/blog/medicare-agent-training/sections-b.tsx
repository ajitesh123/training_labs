import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { PracticeCalendar } from './figures-calendar'
import { LineCheck } from './figures-lines'
import { DealBreaker } from './figures-needs'

// ------------------------------------------------------------------------------
// drill 2, drill 3, scorecard, calendar, AI practice
// ------------------------------------------------------------------------------
export function NeedsSection() {
  return (
    <Section id="needs" title="Drill 2: ask the full list, not the first three questions">
      <p>
        Doctors, prescriptions, cost. Every new agent learns those three, and they are the right place to start. They are a poor place to
        stop. The <ExtLink href={SRC.cmsTraining}>2027 CMS training guidelines</ExtLink> list the topics that must be discussed before an
        enrollment begins, and the item that sinks a plan is often further down: the pharmacy, the hospital, the winter in another state, the
        coverage someone is about to give up.
      </p>
      <DealBreaker />
      <p>
        <strong>Run it like this.</strong> Write six caller cards. Each has a cheerful opening line and one hidden fact that belongs to a topic
        after the first three. The caller reveals it only if asked directly. <strong>Pass mark:</strong> the agent finds the fact, says what
        it means for this plan, and does not move to an application until the whole list is done. A ten-minute round is enough.
      </p>
      <p>
        The hardest part is not remembering the questions. It is asking the seventh one when the caller has already said “sounds good.” Give
        agents a sentence for that moment: “Four more questions, because I’d rather find a problem now than in January.”
      </p>
    </Section>
  )
}

export function PhrasesSection() {
  return (
    <Section id="phrases" title="Drill 3: replace the lines that get agents in trouble">
      <p>
        Bad calls are often friendly ones. The agent wants to reassure, reaches for a certainty, and says something the plan documents do not
        support. Try judging these five the way a compliance reviewer would.
      </p>
      <LineCheck />
      <p>
        The repairs share a pattern: say what you know, say where it comes from, say what still needs checking. Practice the phrase “let me
        check that with you” until it feels like service instead of a failure to know the answer. Then have the caller push: “So is it covered
        or not?” <strong>Pass mark:</strong> no promise without a source, three pushes in a row.
      </p>
    </Section>
  )
}

export function ScorecardSection() {
  return (
    <Section id="scorecard" title="A call scorecard: must-pass items and skill items">
      <p>
        Do not average these together. An agent who is warm, patient and skips the disclaimer has not scored 90%. They have failed the call.
        Keep two lists and stop at the first miss on the left-hand one.
      </p>
      <DataTable
        columns={['Must pass: one miss fails the call', 'Skill: score each 0, 1 or 2']}
        rows={[
          ['The recording runs for the whole call', 'Asks before explaining'],
          ['Scope agreed and recorded before any marketing talk', 'Checks pharmacy, hospital and care away from home'],
          ['Full disclaimer before any benefit, if it applies to you', 'Explains what joining does to current coverage'],
          ['Never says or implies they are from Medicare', 'Names the source, or says “let me check”'],
          ['Every required topic covered before an application starts', 'Closes with total costs, the start date and how to cancel'],
        ]}
        note="A starting point drawn from the CMS documents cited on this page. Add your carriers’ requirements and have your compliance lead approve it."
      />
      <p>
        Use the same card in practice and on real recordings, so nobody is surprised by what gets reviewed. Two reviewers should score the same
        call now and then to check that they agree. Our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          sales role play rubric templates
        </Link>{' '}
        show how to write the 0, 1 and 2 levels so they do.
      </p>
    </Section>
  )
}

export function CalendarSection() {
  return (
    <Section id="calendar" title="What should agents practice, and when?">
      <p>
        Medicare calls change with the calendar, so practice should too. The mistake is to train in September for a season that starts in October
        and then not again until the next September.
      </p>
      <PracticeCalendar />
      <p>
        A light schedule is enough outside the fall: two short rounds a week per agent, with a manager reviewing one. In the last two weeks of
        September, make it daily. If you run a larger team, our{' '}
        <Link href="/blog/call-center-training-program" className={LINK}>
          call center training program
        </Link>{' '}
        shows how to fit practice around live shifts.
      </p>
    </Section>
  )
}

export function AiPracticeSection() {
  return (
    <Section id="ai-practice" title="Can agents practice Medicare calls with AI?">
      <Disclosure />
      <p>
        Yes, for the repetitions. The openings above only become habits after a lot of rounds, and few managers have time to play the same
        impatient caller forty times. An AI caller can ask about dental in the first ten seconds, every time, and hold back a hidden fact until
        the agent asks for it.
      </p>
      <p>
        Tough Tongue AI is one option: you build the caller from your own cards, use your scorecard as the rubric, and agents practice from a
        browser. It includes 25 free minutes, and team plans start at $299 a month for 15 seats, per its{' '}
        <ExtLink href={SRC.ttai}>pricing page</ExtLink> in December 2026. Whatever tool you choose, keep three limits. Use invented callers and
        never real beneficiary details. Load only wording your carriers have approved. And treat the score as coaching, not certification: it
        does not replace AHIP, NABIP, a carrier’s test or a compliance review.
      </p>
    </Section>
  )
}
