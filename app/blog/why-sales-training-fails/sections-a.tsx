import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { BrokenLinkFinder } from './figures-chain'
import { ResultsDip } from './figures-dip'

// ------------------------------------------------------------------------------
// the statistic, the dip, six causes
// ------------------------------------------------------------------------------
export function StatisticSection() {
  return (
    <Section id="statistic" title="Where does the 87% statistic come from?">
      <p>
        Search for why sales training fails and you will meet the number within a minute: 87% of it is forgotten in 30 days.
        Some recent articles have gone looking for the source and concluded that{' '}
        <ExtLink href={SRC.clario}>no study exists</ExtLink>. They are nearly right. There is a source, and it says something
        more useful than the slide does.
      </p>
      <p>
        In November 1979 Neil Rackham, later known for SPIN Selling, wrote an article defending coaching.{' '}
        <ExtLink href={SRC.rackham1979}>He reported that Xerox had run several studies</ExtLink>, and that in one of them, 87
        percent of the skills change was lost when nobody followed up with coaching. He gave no time period. He also said
        that losses for knowledge, as opposed to skill, were generally much smaller. In 1990{' '}
        <ExtLink href={SRC.rackham1990}>he and John Wilson retold it</ExtLink> with “within one month” added, and said that
        systematic coaching could turn the loss into a gain.
      </p>
      <p>
        After that, the condition fell off. A <ExtLink href={SRC.sbi}>2016 consultancy post</ExtLink> has it as new
        knowledge lost within 12 weeks. By 2023, a{' '}
        <ExtLink href={SRC.atd2023}>sponsor’s note in an ATD report</ExtLink> has reps forgetting information within a month,
        credited to Gartner. A finding about missing coaching had become a fact about bad memory, and the two call for
        different fixes. If memory is the problem, you send reminders. If follow-up is the problem, you need managers.
      </p>
      <p>
        We did not find the Xerox study itself, so we would not put 87% on a slide in any form. There is no universal number
        to replace it with either. Will Thalheimer reviewed 69 test conditions from 14 studies and found people forgot{' '}
        <ExtLink href={SRC.thalheimer}>anywhere from 0% to 94%</ExtLink>. The famous forgetting curve came from{' '}
        <ExtLink href={SRC.ebbinghaus}>one man in the 1880s memorizing nonsense syllables</ExtLink>, and its best-known{' '}
        <ExtLink href={SRC.murre}>modern replication</ExtLink>, in 2015, also had one subject.
      </p>
    </Section>
  )
}

export function DipSection() {
  return (
    <Section id="dip" title="Why do reps go back to the old way?">
      <p>
        Rackham’s explanation has aged better than his number. A new skill makes you worse before it makes you better. The
        rep who used to open with a smooth pitch now opens with a question they have said four times in their life. It comes
        out stiff, the buyer is confused, and the call goes badly. His article calls this the results dip.
      </p>
      <ResultsDip />
      <p>
        Seen this way, going back to the old habit is a sensible decision. The rep has a quota and evidence from two bad
        calls. Telling them the training was important does not change that evidence. What changes it is someone who was
        expecting the dip, who can say “that was supposed to feel strange, your second sentence is the problem, say it again
        like this”.
      </p>
      <p>
        So warn people about it. At the end of the workshop, tell reps their next few calls may be worse, and tell managers
        what week that will be. It costs one slide, and it turns a bad call from proof that the training failed into
        something everyone was told would happen.
      </p>
    </Section>
  )
}

export function CausesSection() {
  return (
    <Section id="causes" title="Six places sales training breaks">
      <p>
        Follow-up is the most common break, and it is not the only one. When Andy Springer of RAIN Group asked a webinar
        audience why their training did not last,{' '}
        <ExtLink href={SRC.atdPoll}>lack of follow-up by sales managers came top</ExtLink>, ahead of sellers reverting to old
        habits, weak support from leadership, and sellers not engaging. That is a poll of one audience, but it fits the dip
        above. Think of training as a chain: the first break matters most, because the links after it have nothing to hold.
      </p>
      <BrokenLinkFinder />
      <p>
        Two of these deserve more attention than they get. The first is the wrong problem. Here is a quick test: ask a rep to
        do the thing in a role play, with no warning. If they do it well, they already have the skill, and something about
        the job is stopping them from using it. A team that is paid on bookings this month will not slow down for discovery
        because of a workshop.
      </p>
      <p>
        The second is having no target. “Improve discovery” cannot fail, because nobody can say what it would sound like.
        “Asks what happens if nothing changes, before showing the product” can be heard on a recording and counted. Rackham
        thought most skills programs would work twice as well with half the content, and cutting to one behavior is the
        easiest way to find out. If you want a list to choose from, our{' '}
        <Link href="/blog/sales-training-topics" className={LINK}>
          sales training topics
        </Link>{' '}
        post marks which ones need practice and which only need explaining.
      </p>
    </Section>
  )
}
