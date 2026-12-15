import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { ObserverSheet } from './figures-observer'
import { SelfRatingCloud } from './figures-selfrating'

// ------------------------------------------------------------------------------
// observer sheet, self-rating, cost, plan, practice tools
// ------------------------------------------------------------------------------
export function ObserverSection() {
  return (
    <Section id="observer" title="The observer’s sheet: yes or no, never 1 to 5">
      <p>
        The third person makes or breaks the exercise. Asked “how was that?”, most observers say “really good”. Asked whether a
        particular sentence was said, they have to answer. Try it.
      </p>
      <ObserverSheet />
      <p>
        Four lines are plenty. Write them as things that were said or not said, agree them before anyone starts, and give the sheet
        to the observer only. If you want a graded version with levels, we have templates in{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          sales role play rubric
        </Link>
        , and the structure works outside sales.
      </p>
    </Section>
  )
}

export function SelfRatingSection() {
  return (
    <Section id="self-rating" title="Why you should skip the self-rating">
      <p>
        Many programs measure themselves with a form: how confident are you at listening, before and after? People do feel better
        after a course. That tells you little, because we are poor judges of this kind of skill.
      </p>
      <SelfRatingCloud />
      <p>
        It may be worse than that. In two studies with 927 people, those who said their social skills were above average{' '}
        <ExtLink href={SRC.heck}>scored lower on tests of social intelligence</ExtLink> than those who did not. So count instead. Pick
        two behaviors, sit in on ten real conversations and write down how often each one happened. Do it again two months and six
        months later. The garment trial is a warning against judging any sooner.
      </p>
    </Section>
  )
}

export function CostSection() {
  return (
    <Section id="cost" title="What does soft skills training for employees cost?">
      <p>
        Less than you might fear if you run it yourself, and up to about $2,900 a person if you send people out. These are the prices we
        could read on a public page.
      </p>
      <DataTable
        columns={['Course', 'Price, December 2026', 'Length', 'Good for']}
        rows={[
          [<ExtLink key="p" href={SRC.pryorRapport}>Pryor Learning, Build Rapport and Work Well with Others</ExtLink>, '$149', 'One day, live online', 'A shared vocabulary'],
          [<ExtLink key="t" href={SRC.pryorTact}>Pryor Learning, Communicate with Tact and Professionalism</ExtLink>, '$299 online, $599 in person', 'Two days', 'People new to office work'],
          [<ExtLink key="u" href={SRC.udemy}>Udemy Business, Team plan</ExtLink>, '$360 a person a year, sometimes discounted', 'Self-paced library', 'Teams of 2 to 50'],
          [<ExtLink key="l" href={SRC.linkedin}>LinkedIn Learning for Teams</ExtLink>, '$379.88 a seat a year', 'Self-paced library', 'Up to 20 seats'],
          [<ExtLink key="d" href={SRC.carnegie}>Dale Carnegie Course, live online</ExtLink>, '$2,195', 'Eight 3-hour sessions', 'One person who wants weekly practice in a group'],
          [<ExtLink key="a" href={SRC.ama}>AMA, Communicating Up, Down and Across the Organization</ExtLink>, '$2,895, or $2,595 for members', 'Two days', 'One manager at a time'],
        ]}
      />
      <p>
        For comparison, the Bengaluru program cost about $88 a worker for roughly 80 hours, counting trainers and lost sewing time.
        Wages there are much lower, so do not copy the figure. Copy the idea: local trainers, short weekly sessions, on site.
      </p>
      <p>
        A video library is the easiest of these to buy and the easiest to ignore. If you have one, use it for the first ten minutes of
        a session and spend the other twenty on the cards.
      </p>
    </Section>
  )
}

export function PlanSection() {
  return (
    <Section id="plan" title="An eight-week soft skills training plan">
      <p>
        One skill every two weeks, 30 minutes a week, in threes. Four skills is enough for one quarter. Before week one, choose the
        four from your own bad weeks and count how often each behavior happens now.
      </p>
      <DataTable
        columns={['Weeks', 'Skill', 'First week', 'Second week', 'Pass mark']}
        rows={[
          ['1 and 2', 'Asking for help', 'The late ask, played badly and then well', 'A real request each person has to make this week', 'What, by when and why in two sentences'],
          ['3 and 4', 'Raising a problem early', 'The slip', 'Something that is late right now', 'The bad news is in the first sentence'],
          ['5 and 6', 'Listening', 'The new schedule', 'A complaint you heard this month', 'Two questions, then the problem said back'],
          ['7 and 8', 'Giving and taking feedback', 'The handover note and your emails', 'One real piece of feedback, rehearsed, then given', 'About the task, with a next time'],
          ['Months 2 and 6 after', 'All four', 'Ten real conversations', 'The same count as before week one', 'Higher than the first count'],
        ]}
      />
      <p>
        Managers go first, every time. It is the most useful thing on this page, and they will try to get out of it. If a manager
        will not play the slip in front of the team, the team has learned what happens to people who bring bad news.
      </p>
      <p>
        If the habit fades after week eight, the fixes are in{' '}
        <Link href="/blog/why-sales-training-fails" className={LINK}>
          why sales training fails
        </Link>
        . The causes are the same in every department.
      </p>
    </Section>
  )
}

export function PracticeToolsSection() {
  return (
    <Section id="practice-tools" title="Who plays the difficult colleague?">
      <Disclosure />
      <p>
        Threes work best for teams who sit together. They work less well for night shifts, remote staff, or someone who would rather
        not be bad at this in front of a friend.
      </p>
      <p>
        For them, <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> can play the partner’s card. You write the situation and the thing
        the colleague holds back, put your four yes or no lines into the rubric, and people practice out loud on their own. In December
        2026 it starts with 25 free minutes, Starter is $20 a month for 150 minutes, and Business is $299 a month for 15 seats. It does
        not know your office politics, and it cannot replace the manager who notices when someone gets it right on Thursday.
      </p>
      <p>
        Before you roll any tool out to everyone, agree what would count as success. Our guide to{' '}
        <Link href="/blog/pilot-success-criteria" className={LINK}>
          pilot success criteria
        </Link>{' '}
        has a one-page version.
      </p>
    </Section>
  )
}
