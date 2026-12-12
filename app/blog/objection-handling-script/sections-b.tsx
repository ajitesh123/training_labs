import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { Disclosure, ExtLink } from '@/components/blog/post/prose'
import { SRC } from './content'
import { PracticeScorecard } from './figures-practice'
import { StopRuleMap } from './figures-stop'
import { ScriptTemplate } from './figures-template'

const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// ------------------------------------------------------------------------------
// the second no, the template, writing your own, practice
// ------------------------------------------------------------------------------
export function SecondNoSection() {
  return (
    <Section id="second-no" title="What to say when they say no again">
      <p>
        Handle an objection once. If the buyer gives you the same no a second time, the script’s job is to end
        the call well: thank them, leave your name, and get off the phone. Pushing past a second no costs more
        than the call. The buyer remembers your number, and the next call, with a better reason, may never be
        answered.
      </p>
      <StopRuleMap />
      <p>
        There is a third answer, and it is not an objection. When a buyer says “take me off your list” or
        “don’t call me again,” stop. In US consumer telemarketing, the{' '}
        <ExtLink href={SRC.ftc}>FTC’s Telemarketing Sales Rule guidance</ExtLink> says it is a violation to
        call a consumer who has asked not to be called again, and a seller only gets the rule’s safe harbor for
        honest mistakes if it has written do-not-call procedures, has trained its staff on them and keeps a
        do-not-call list. Most business-to-business calls are exempt from the rule, but calls to a business
        line that sell to an employee for their own use are not. Whatever your market, the reply is the same:
        confirm, apologize for the interruption, and log the request before the next dial. This is a summary,
        not legal advice; check the rules for your country and industry. Selling at someone’s home has its own rules,
        which our{' '}
        <Link href="/blog/solar-sales-training" className={LINK}>
          solar sales training guide
        </Link>{' '}
        covers.
      </p>
      <p>
        Put the stop rule in the script itself, in writing. New reps often believe that persistence means
        asking a third time. Persistence means calling a different person at the account next month with a
        better reason, not arguing with the one who already said no twice.
      </p>
    </Section>
  )
}

export function TemplateSection() {
  return (
    <Section id="template" title="An objection handling script template">
      <p>
        You do not need six separate scripts to start. The “not interested” reply works as a template: the
        fixed words stay, and four slots change with your buyer. Fill the slots once for each segment you call,
        and you have the opening for most brush-offs.
      </p>
      <ScriptTemplate />
      <p>Copy it as plain text and fill the brackets:</p>
      <pre className="overflow-x-auto whitespace-pre-wrap border-2 border-ink bg-sheet p-4 font-mono text-[13px] leading-relaxed text-ink">
        {`Buyer: [the objection, in their words]
Rep:   That’s fair, [acknowledge what is true].
       I called because [people in their role] tell us [their problem, in their words].
       Is that happening at [their company or team], or am I off base?

If they open up:   Answer in one line. Ask for [15 minutes] with two times.
If they say no again: Thank them. Leave your name. End the call. Log the reason.
If they ask not to be called: Confirm. Apologize. Add them to the do-not-call list.`}
      </pre>
      <p>
        The hardest slot is the problem. A weak fill describes your product: “we help restaurants optimize
        labor.” A strong fill describes a moment the buyer has lived through last week: “one Friday call-out
        means rebuilding the whole schedule by hand.” If you cannot name a moment like that, you are not ready
        to call that segment yet.
      </p>
    </Section>
  )
}

export function WriteYourOwnSection() {
  return (
    <Section id="write-your-own" title="How to write scripts from your own calls">
      <p>
        The scripts above are examples. Yours should come from your buyers’ words, and{' '}
        <ExtLink href={SRC.crazyEgg}>Crazy Egg’s guide</ExtLink> makes the same point: recordings of past
        calls are the best source for the objections you will actually hear. A one-afternoon process:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>Pull 20 recent calls</strong> where the buyer objected in the first minute. Write each
          objection down exactly as the buyer said it, not as your team summarizes it.
        </li>
        <li>
          <strong>Group them.</strong> Most will fall into five or six buckets. Write one script per bucket,
          starting with the bucket you hear most.
        </li>
        <li>
          <strong>Find the problem line in the wins.</strong> In calls that turned into meetings, what did the
          buyer say they were struggling with? Use their phrasing for the reason slot.
        </li>
        <li>
          <strong>Write both endings</strong> for each script: the next step when they open up, and the exit
          when they say no again.
        </li>
        <li>
          <strong>Read each reply out loud and cut it</strong> until it fits in one breath. If you trip over a
          phrase, the buyer will hear it as a script.
        </li>
        <li>
          <strong>Review monthly.</strong> Listen to five calls per objection, keep the lines that worked, and
          rewrite the ones that did not. A script is a draft that your calls keep editing.
        </li>
      </ol>
      <p>
        Managers can run this as a team exercise: each rep brings two objections from their own calls, the
        team writes the replies together, and the best version goes into the playbook. Our guide to{' '}
        <Link href="/blog/sales-coaching-techniques" className={LINK}>
          sales coaching techniques
        </Link>{' '}
        covers how to review those calls without turning it into a lecture.
      </p>
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice" title="Practice until it stops sounding like a script">
      <p>
        A script you have only read is a script you will recite, and buyers hear recitation within a sentence.
        The fix is repetition out loud against someone who pushes back, scored on the moves rather than the
        exact words. Memorize the shape and the question; let the rest come out in your own voice.
      </p>
      <PracticeScorecard />
      <p>
        Two ways to get those repetitions. With a partner: one rep plays the buyer and says the objection,
        the other replies, and the buyer decides whether to open up or say no again, without telling the rep
        in advance. Five rounds per objection, then swap. Our{' '}
        <Link href="/blog/cold-call-practice" className={LINK}>
          cold call practice
        </Link>{' '}
        guide has more drills, and our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          sales role play rubric
        </Link>{' '}
        shows how to turn the five checks into a scorecard a manager can use.
      </p>
      <Disclosure />
      <p>
        Or practice alone with an AI buyer. In <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink>, you can
        describe the buyer, the objection and the rule (open up only if the reply names a real problem, say no
        again otherwise), and score each run against your own checks. Plans start with 25 free minutes, then
        $20 a month for 150 minutes (pricing page, December 2026). The point is not the tool; it is getting
        the twenty repetitions that make the reply sound like you, before the buyer who matters picks up.
      </p>
    </Section>
  )
}
