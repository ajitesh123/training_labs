import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { ClipToDrill } from './figures-drills'
import { AirtimeCalculator, SpacingCalendar } from './figures-time'

// ------------------------------------------------------------------------------
// picking, airtime, games, spacing, remote, between meetings, measuring
// ------------------------------------------------------------------------------
export function PickSection() {
  return (
    <Section id="pick" title="How to pick this week’s drill">
      <p>
        Pick from evidence, not from a calendar of topics. Before the meeting, listen to three or four calls from the past week, or read
        the scorecards if you use them, and write down the moment that went wrong most often. That moment decides the drill.
      </p>
      <ClipToDrill />
      <p>
        Keep the same drill for two or three weeks. The first week, reps learn the format and the line. The second and third weeks are where
        the line becomes their own, and where you start to hear it on calls. Switching every week feels productive and mostly produces
        reps who can describe ten techniques and use none. For how to find the moment in a call review, see our guide to{' '}
        <Link href="/blog/sales-coaching-techniques" className={LINK}>
          sales coaching techniques
        </Link>
        .
      </p>
    </Section>
  )
}

export function AirtimeSection() {
  return (
    <Section id="airtime" title="Get every rep selling, not one volunteer">
      <p>
        The format decides how many reps practice. A volunteer at the front of the room is the default, because it is easy to run and
        everyone can watch. It is also the format where one rep sells and the rest of the team learns by watching, which is the rereading
        problem again.
      </p>
      <AirtimeCalculator />
      <p>
        With nine reps and a 15-minute block, a volunteer sells for about seven minutes and eight reps watch. In threes, every rep sells for
        about four minutes, plays a buyer once and scores someone else once. Pairs give more selling time per rep, but nobody is free to
        check the pass mark, so use pairs for warm-ups such as the voicemail drill and threes for anything you score.
      </p>
      <p>
        Some reps dread roleplay in front of peers. Three habits lower the stakes: the manager sells first, badly on purpose, so the room
        sees that a miss is normal; buyer cards are realistic rather than cruel; and observers report what they heard against the pass mark,
        not what they would have said.
      </p>
    </Section>
  )
}

export function GamesSection() {
  return (
    <Section id="games" title="Sales training games: which ones are worth meeting time">
      <p>
        Sales training games come in two kinds. Knowledge games, such as quizzes and trivia, check what reps know. Speaking games, such as
        the relay and the hang-up hand, check what reps can say under pressure. Both have a place.
      </p>
      <p>
        In a 2025 field experiment published in the{' '}
        <ExtLink href={SRC.friess}>Journal of Personal Selling & Sales Management</ExtLink>, Friess and colleagues randomly assigned 512
        sales agents at a multinational telecom company to a gamified or a regular virtual training. Among the 147 who completed the
        follow-up survey, the gamified group recalled 16% more of the training’s factual content a week later, and reported more enjoyment
        and motivation. The effect was larger for experienced reps (18.8%) than for newer ones (13.4%).
      </p>
      <p>
        That is declarative knowledge: facts about products and customers. A rep cannot say what they do not know, but knowing it is not
        saying it well to a buyer who pushes back. Use both: a three-minute quiz in the “show” block, then a spoken drill. The authors also
        note that competition can stress some people, so score the line, not the person.
      </p>
    </Section>
  )
}

export function WeeklySection() {
  return (
    <Section id="weekly" title="Why fifteen minutes a week beats one long workshop">
      <p>
        Two hours of training can be one afternoon or eight weekly meetings. Research on spaced practice favors the second, including a
        study of sales training itself.
      </p>
      <SpacingCalendar />
      <p>
        <ExtLink href={SRC.kauffeld}>Kauffeld and Lehmann-Willenbrock (2010)</ExtLink> compared spaced and massed versions of a sales
        training with 64 bank employees, 32 in each group. The spaced group showed better quality of transfer to the job, rated their own
        sales competence higher, and improved on the bank’s key figures. It did not use the new skills more often than the massed group;
        it used them better.
      </p>
      <p>
        The wider literature points the same way. A meta-analysis by{' '}
        <ExtLink href={SRC.cepeda}>Cepeda and colleagues (2006)</ExtLink> pooled 839 assessments from 317 experiments in 184 articles and
        found that spreading learning across days, rather than packing it into one day, markedly improves how much people retain, and that
        the best gap between sessions grows with how long the learning has to last. A weekly meeting is a ready-made spacing schedule. If
        your training keeps fading after the workshop, our guide on{' '}
        <Link href="/blog/why-sales-training-fails" className={LINK}>
          why sales training fails
        </Link>{' '}
        covers the reinforcement side in more depth.
      </p>
    </Section>
  )
}

export function RemoteSection() {
  return (
    <Section id="remote" title="Running the drills on Zoom or Teams">
      <p>
        Every drill here works in a video meeting with breakout rooms. A few changes keep it from dragging:
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>Assign the threes before the meeting, so the 15 minutes are not spent shuffling people between rooms.</li>
        <li>Send each buyer their card in a private chat message, so the seller cannot see the hidden fact.</li>
        <li>Ask observers to type “pass” or “miss” and the quoted line into the room’s chat, which leaves a written record of the session.</li>
        <li>Run votes for the relay in the main room’s chat: one number per rep, counted out loud.</li>
        <li>Use your tool’s timer or message-all feature, if it has one, to call the rotations every five minutes.</li>
      </ul>
      <p>
        Keep cameras on for the seller and the buyer. On a video sales call the buyer sees the rep’s face after the price, and that moment
        is worth practicing too.
      </p>
    </Section>
  )
}

export function BetweenSection() {
  return (
    <Section id="between" title="Practice between meetings">
      <Disclosure />
      <p>
        A good meeting gives each rep one or two scored runs a week: enough to learn a line, not enough to make it automatic. The rest
        happens between meetings, with two reps at their desks, a recorded voicemail, or an AI buyer.
      </p>
      <p>
        Tough Tongue AI, which publishes Training Labs, is built for that last option. You set up the buyer from this week’s drill, with the
        hidden fact and the pass mark, and reps can run it as often as they like while managers see each run scored. Per its{' '}
        <ExtLink href={SRC.ttai}>pricing page (December 2026)</ExtLink>, it starts with 25 free minutes, individual plans start at $20 a month
        for 150 minutes, and the Business plan is $299 a month for 15 seats and 2,990 minutes, with unused minutes rolling over. An AI buyer
        is good for volume. It does not replace the meeting, where reps hear each other’s lines and the manager decides what to fix next.
      </p>
    </Section>
  )
}

export function MeasureSection() {
  return (
    <Section id="measure" title="How to tell if it’s working">
      <p>
        Measure the behavior on real calls, not how the session felt. Before the first drill, take five recent calls per rep and count how
        many show the behavior you are training, for example a question before any answer to a price objection. Count again after three
        weeks of the drill.
      </p>
      <p>
        If the count has moved, keep the drill one more week and then move on to the next moment. If it has not, change the drill before
        you change the topic: more repetitions, a harder buyer card, or a pass mark that is easier to observe. A shared{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          role play rubric
        </Link>{' '}
        keeps the scoring in the meeting and on calls the same, so the two numbers mean the same thing.
      </p>
    </Section>
  )
}
