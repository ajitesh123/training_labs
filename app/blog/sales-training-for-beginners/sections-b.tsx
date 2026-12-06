import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { PlanBoard, PracticeCallsCalc } from './figures-plan'

// ------------------------------------------------------------------------------
// plan, daily drill, mistakes, managers
// ------------------------------------------------------------------------------
export function PlanSection() {
  return (
    <Section id="four-week-plan" title="A four-week sales training plan for beginners">
      <p>
        The plan gives each of the first four skills a week and adds the fifth in week four, when you run whole calls.
        Every day has a short piece to learn and a drill to say out loud. Friday is a check: three recorded calls scored
        against one pass mark. If you miss the mark, repeat the week. A week repeated is cheaper than a habit you have to
        unlearn on real buyers.
      </p>
      <PlanBoard />
      <p>
        Two choices make the plan work. First, each week has one pass mark you can hear on a recording, not a feeling
        like “more confident”. Second, the drills are narrow. On Tuesday of week three you practice one objection three
        times, not a whole call. Narrow drills are how musicians and athletes practice, and they work for talking too:
        you hear the difference between attempt one and attempt three on the same line.
      </p>
      <p>
        No sales job yet? Pick a product you know well as a customer, such as your gym, your bank’s app or the software
        you use at work, and write the buyer brief for it. Choose a buyer who has a real reason to say no: a small
        business owner who already uses a competitor, or a parent who thinks the price is too high. The product matters
        less than the buyer. If you can ask that buyer two good questions, tie one benefit to their answer and book a
        next step, you can learn any product in a week once you are hired. Mention the plan in interviews, too: “I ran
        60 recorded practice calls in four weeks” is a stronger answer than a list of course certificates, and our guide
        to the{' '}
        <Link href="/blog/sales-role-play-interview" className={LINK}>
          sales role play interview
        </Link>{' '}
        shows what hiring managers will ask you to do.
      </p>
      <p>
        Week three leans on two of our guides. The{' '}
        <Link href="/blog/objection-handling-techniques" className={LINK}>
          objection handling techniques
        </Link>{' '}
        post explains acknowledge, ask, answer and check in more depth, and the{' '}
        <Link href="/blog/objection-handling-script" className={LINK}>
          objection handling script
        </Link>{' '}
        gives word-for-word replies to “not interested” and when to stop.
      </p>
    </Section>
  )
}

export function DailyDrillSection() {
  return (
    <Section id="daily-drill" title="The 30-minute daily drill">
      <Disclosure />
      <p>Each session has the same three parts, so you never spend the first ten minutes deciding what to do:</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Learn, 10 minutes.</strong> One idea from a course, a book or this plan. Write the one line you will try
          today.
        </li>
        <li>
          <strong>Drill, 15 minutes.</strong> Three calls of about five minutes against a buyer with a short brief: their
          job, their problem, what they use now and one objection to raise.
        </li>
        <li>
          <strong>Review, 5 minutes.</strong> Listen to one recording and score it against the week’s pass mark.
        </li>
      </ul>
      <PracticeCallsCalc />
      <p>
        At the default settings that is 60 practice calls and 300 minutes of selling out loud in four weeks. Cut it to
        three days a week and you still get 36 calls. The number that matters is not the total, it is that the calls are
        spread out. Twenty short sessions beat one long Saturday, because each one starts from the last recording.
      </p>
      <p>
        The hard part is the buyer. A friend or colleague is the best partner when they will push back; a patient friend
        who agrees with everything teaches you nothing. Our guide to{' '}
        <Link href="/blog/cold-call-practice" className={LINK}>
          cold call practice
        </Link>{' '}
        covers free ways to find a partner. Another option is an AI buyer: in{' '}
        <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> you write the buyer brief once and call that buyer whenever you
        have 15 minutes, with each call scored. Per its pricing page in December 2026, it starts with 25 free minutes, and
        the Starter plan is $20 a month for 150 minutes, enough for about two weeks of this plan.
      </p>
    </Section>
  )
}

export function MistakesSection() {
  return (
    <Section id="mistakes" title="Four mistakes beginners make in sales training">
      <p>Each of these looks like progress and is not. The fix is the same every time: practice the stronger version out loud.</p>
      <ol className="list-decimal space-y-3 pl-6">
        <li>
          <strong>Watching instead of saying.</strong> Finishing three courses feels productive. But a beginner who has
          watched ten hours of video and said nothing out loud will still freeze on the first “that’s too expensive”.
          Keep the ratio at about one minute of learning for every one to two minutes of drilling.
        </li>
        <li>
          <strong>Memorizing a full script.</strong> A script is useful for the first 20 seconds of a call. After that,
          the buyer goes off the page. Memorize the opener and your questions; practice everything else as moves, not
          lines.
        </li>
        <li>
          <strong>Hearing every objection as a no.</strong> “Send me some information” usually means “I am not sure this
          is worth my time yet”. The weak response is “sure, what’s your email?”. The stronger one is “happy to. So I send
          the right thing, what would you want it to answer?”
        </li>
        <li>
          <strong>Ending without a next step.</strong> “I’ll follow up next week” is not a next step. “Can we put 20
          minutes on Thursday at 10 to show your partner?” is. Week four exists to make that question automatic.
        </li>
      </ol>
    </Section>
  )
}

export function ManagersSection() {
  return (
    <Section id="managers" title="If you are training a new rep">
      <p>
        Everything above works the same when a manager runs it for a new hire, with two changes. Write the buyer briefs
        from your real buyers, including the objections your team hears most, and listen to the Friday recordings
        yourself. Fifteen minutes a week on three recordings tells you more than an hour of ride-alongs.
      </p>
      <p>
        Do not move a new rep to live calls on a date. Move them when they clear the week-four pass mark. For the rest of
        a new hire’s first 90 days, from systems access to first live deals, use our{' '}
        <Link href="/blog/sales-onboarding-checklist" className={LINK}>
          sales onboarding checklist
        </Link>
        , and to score the recordings consistently across reps, start from a{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          sales role play rubric
        </Link>
        .
      </p>
    </Section>
  )
}
