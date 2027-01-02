import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { RangePosition, UnderpaidBelief } from './figures-pay'
import { NoSorter } from './figures-talk'

// ------------------------------------------------------------------------------
// which no, where their pay sits, what to say in the first minute
// ------------------------------------------------------------------------------
export function WhichNoSection() {
  return (
    <Section id="which-no" title="Before you answer: which no is it?">
      <p>
        Most raise requests arrive at a bad moment: the end of a one-to-one, a corridor, a message late on a Friday. Do not answer
        there unless you already have the numbers and the authority. Say “Thanks for asking. I want to look at it properly. Can we
        meet next Thursday?” and put the meeting in the calendar before you walk away. A slow clear answer beats a fast vague one.
      </p>
      <p>
        Then work out which no you are giving, because each needs different evidence and a different path. There are four common
        reasons: the raise budget for this cycle is committed, their pay is at the top of the range for the role, they are not yet
        meeting an expectation the raise depends on, or their pay is already at market. Managers often reach for the budget reason
        in every case because it feels the least personal. It backfires. When the budget comes back and the answer is still no, the
        person learns the first reason was not the real one.
      </p>
      <NoSorter />
      <p>
        One more check before the meeting: is the answer really no? If their pay sits low in the range and they are meeting every
        expectation, you will struggle to explain a refusal, and the figure below will show it. A no you cannot explain with numbers
        is often a raise you have not yet budgeted for. Take it to whoever holds the budget before you take it to the employee.
      </p>
    </Section>
  )
}

export function RangeSection() {
  return (
    <Section id="the-range" title="Show where their pay sits in the range">
      <p>
        Most people asking for a raise believe they are underpaid, and many of them are not. Payscale’s{' '}
        <ExtLink href={SRC.payscaleFair}>2025 Fair Pay Impact Report</ExtLink>, built on 327,583 salary survey responses, found
        that 63% of employees paid at market believe they are paid below it, up from 57% in 2021. Even among people paid above
        market, 47% think they are underpaid.
      </p>
      <UnderpaidBelief />
      <p>
        That belief has a cost. In the same report, employees who think they are paid below market were 45% more likely to plan a
        job search in the next six months, and people who rated their employer’s pay process as very transparent were 59% less
        likely to be looking for a new job than those who rated it opaque. A{' '}
        <ExtLink href={SRC.pew}>Pew Research Center survey (March 2022)</ExtLink> of people who quit in 2021 found low pay (63%) and
        no opportunities for advancement (63%) tied as the top reasons. A no that hides the numbers and offers no path touches
        both.
      </p>
      <p>
        So bring two numbers. <strong>Compa-ratio</strong> is pay divided by the midpoint of the range, and{' '}
        <strong>range position</strong> is how far pay has moved from the minimum to the maximum; both are defined in{' '}
        <ExtLink href={SRC.payscaleMetrics}>Payscale’s guide to compensation metrics</ExtLink>. In our example, Lena earns $76,000
        in a $62,000 to $78,000 range. The midpoint is $70,000, so her compa-ratio is 1.09 and her range position is 88%. Her ask of
        $84,000 is above the top of the range, which means no raise inside her current role could pay it.
      </p>
      <RangePosition />
      <p>
        Showing this is not the same as hiding behind it. Say what the range is based on, when it was last checked against the
        market, and what the next role pays. If you do not have a range for the job, that is the first thing to fix, because the
        person in front of you may be entitled to ask for it, as the section on what they may ask explains.
      </p>
    </Section>
  )
}

export function FirstMinuteSection() {
  return (
    <Section id="first-minute" title="What to say: the no in the first minute">
      <p>
        Open with the answer. “I looked at your request properly, and the answer is no: I can’t move you to $84,000 this year.” A
        long preface about how much you value them makes the person guess where it is going, and they stop listening to the part
        that matters. Praise belongs after the no, tied to something specific, or it sounds like padding.
      </p>
      <p>
        This is the conversation managers find hardest to get right. In{' '}
        <ExtLink href={SRC.vsScores}>VirtualSpeech’s analysis of 7,190 practice role plays</ExtLink> from January to October 2026,
        telling someone they did not get a promotion, the closest scenario in that set to a refused raise, had the lowest average
        score of the eight it measured: 5.9 out of 10, with only 9% of attempts scoring 8 or above. The example at the top of this
        post plays both versions: a soft no that leaves Lena with nothing, and a clear no that leaves her with five things.
      </p>
      <DataTable
        columns={['Instead of', 'Say', 'Why']}
        rows={[
          ['“We’re looking into it.”', '“The answer is no for this cycle.”', 'A no they can hear'],
          ['“Budgets are tight.”', '“The raise budget is committed until March.”', 'A reason with a date'],
          ['“You’re paid well already.”', '“You’re at $76,000, near the top of a $62,000 to $78,000 range.”', 'Numbers, not a verdict'],
          ['“HR won’t approve it.”', '“This is my decision, and here is why.”', 'You own it'],
          ['“Maybe next year.”', '“We’ll review it on 15 April. It depends on two renewals you lead.”', 'A condition and a date'],
        ]}
        note="Example lines for the post’s example. Use your own figures and dates."
      />
      <p>
        If you manage people and have not rehearsed this, our{' '}
        <Link href="/blog/role-play-exercises-for-managers" className={LINK}>
          role play exercises for managers
        </Link>{' '}
        include a no-to-a-raise drill in which the person playing the employee keeps asking “so it’s a maybe?” until they hear a
        clear no and a date.
      </p>
    </Section>
  )
}
