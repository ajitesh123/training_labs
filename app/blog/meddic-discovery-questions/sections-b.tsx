import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { FollowUpLadder, ScoreYourDeal } from './figures-ladder'

// ------------------------------------------------------------------------------
// the follow-up, pass marks, questions that backfire, practice
// ------------------------------------------------------------------------------
export function FollowUpSection() {
  return (
    <Section id="follow-up" title="What to ask when the answer is vague">
      <p>
        The opening question is easy to script. The second one is where discovery happens, because most buyers answer the
        first one politely and loosely. “We’ll decide soon” is not a lie. It is the answer to a question about the future,
        and nobody knows the future. The follow-up moves the conversation to things the buyer does know.
      </p>
      <FollowUpLadder />
      <p>Four follow-up moves cover almost every vague answer:</p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>Ask about the last time.</strong> “We’ll decide soon” becomes “What happened after you picked the last
          vendor?” The past has dates; the future has hopes.
        </li>
        <li>
          <strong>Ask for a unit.</strong> “It costs us a lot” becomes “In hours a week, or dollars a month?”
        </li>
        <li>
          <strong>Ask for a name.</strong> “Finance handles that” becomes “Who in finance?”
        </li>
        <li>
          <strong>Ask what happens on the date.</strong> “We need it by spring” becomes “What happens in April if it isn’t
          live?” This is how you find the event that makes the deadline real.
        </li>
      </ol>
      <p>
        Then stop. One follow-up per letter is a conversation; three in a row is cross-examination. If the second answer
        is still vague, write “unknown” in your notes, not your best guess, and put the letter on the next call’s agenda.
      </p>
    </Section>
  )
}

export function PassMarksSection() {
  return (
    <Section id="pass-marks" title="What counts as an answer? Score your deal">
      <p>
        A pass mark makes notes checkable. For each letter there are three states. <strong>None</strong>: you have not
        asked. <strong>Claim</strong>: someone said something, but without a number, a name or a date. <strong>Fact</strong>
        : the note meets the pass mark in the table above, and you can say who told you and when.
      </p>
      <ScoreYourDeal />
      <p>
        Two reps with the same deal show why this matters. The weak one writes the proposal after one call because the
        buyer loved the demo, with three letters at claim and one at none. The stronger one books a second call, puts the
        follow-ups for those four letters on the agenda, and brings someone who feels the problem. Our{' '}
        <Link href="/blog/meddic-certification" className={LINK}>
          MEDDIC certification guide
        </Link>{' '}
        shows the manager’s side: how a CRM full of green fields can still be hope.
      </p>
    </Section>
  )
}

export function BackfireSection() {
  return (
    <Section id="backfire" title="MEDDIC questions that backfire">
      <p>
        Some questions sound like MEDDIC and get the opposite of a fact. Each of these is common, and each has a version that
        works better:
      </p>
      <DataTable
        columns={['Question', 'Why it backfires', 'Ask instead']}
        rows={[
          ['“Are you the decision maker?”', 'Invites a yes to save face', '“Who approved the last purchase about this size?”'],
          ['“What’s your budget?”', 'Gets a low number or a dodge', '“What do you spend on this problem today, in money or staff time?”'],
          ['“Who’s your champion?”', 'Nobody calls themselves that', '“Who else wants this fixed, and would you bring them next time?”'],
          ['“How painful is this, from 1 to 10?”', 'A score with no cost behind it', '“What did it cost you last month?”'],
          ['“When do you want to close?”', 'It is your date, not theirs', '“What happens on that date if nothing changes?”'],
        ]}
      />
      <p>
        The budget swap comes from our sister site’s{' '}
        <ExtLink href={SRC.snapBant}>BANT vs MEDDIC guide</ExtLink>, which makes the point that asking what a buyer spends
        today gets a usable range more often than asking for a budget, and starts the metrics case at the same time.
      </p>
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice" title="How to practice MEDDIC discovery">
      <Disclosure />
      <p>
        Reading the table does not build the reflex. The follow-up has to come out in the moment, when the buyer says
        “we’ll decide soon” and the easy reply is “great”. That takes repetitions against a buyer who answers vaguely on
        purpose. A 15-minute drill, three times a week, is enough:
      </p>
      <DataTable
        columns={['Check', 'Pass mark']}
        rows={[
          ['Questions asked', '14 or fewer, spread through the call'],
          ['Follow-ups', 'At least one on every vague answer, and never three in a row'],
          ['Letters at fact', 'At least four of six after a 15-minute discovery'],
          ['Notes', 'Every fact has who said it; every gap is on the next agenda'],
        ]}
        note="Our suggested pass marks for training, built on Gong’s 11 to 14 question finding."
      />
      <p>
        Managers make the best buyers and have the least time. Peers go easy after a week, because they know the questions.
        An AI buyer is the third option: in <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> you can build one from your
        own deal notes who says “finance handles that” until the rep asks who, and score each run against the pass marks
        above. The free tier has 25 minutes, and team plans start at $299 a month for 15 seats (pricing read December 29,
        2026). For a scoring sheet, use our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          sales role play rubric
        </Link>
        , and for discovery and demo drills by deal type, our{' '}
        <Link href="/blog/saas-sales-training" className={LINK}>
          SaaS sales training
        </Link>{' '}
        guide.
      </p>
    </Section>
  )
}
