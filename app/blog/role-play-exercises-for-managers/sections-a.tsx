import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { EXERCISES } from './exercises'
import { ToldThoughtHeard } from './figures-gap'
import { OpeningPicker } from './figures-opening'
import { TableOfThree } from './figures-threes'

// ------------------------------------------------------------------------------
// the gap, the ten exercises, the opening line, the run sheet
// ------------------------------------------------------------------------------
export function GapSection() {
  return (
    <Section id="the-gap" title="What did the employee hear?">
      <p>
        Most role play sheets tell you to watch the manager. Were they calm? Did they listen? Did they use an example? Those are fair
        questions, and a manager can pass all of them while the employee walks out with the wrong idea.
      </p>
      <p>
        Researchers have measured how often that happens. In one of{' '}
        <ExtLink href={SRC.schaerer}>six studies published in 2018</ExtLink>, MBA students played a manager who had to tell an employee
        that a promotion was very unlikely: a 10% chance. They had 15 minutes to prepare, and they sat face to face.
      </p>
      <ToldThoughtHeard />
      <p>
        The same team checked real reviews at a nonprofit, with{' '}
        <ExtLink href={SRC.sugarcoat}>173 managers and 566 employees</ExtLink>. The worse the review, the further apart the two sides
        were. These managers were not being cowardly. They thought they had said it.
      </p>
      <p>
        What closed the gap was small. In later rounds, done by email, it went away when managers were warned that people would not hear
        the message the way they meant it. It also went away when the employee sent one line first, asking for the feedback to be as accurate as possible. Knowing that
        someone will check seems to be enough to make people say the thing.
      </p>
      <p>So build the check into the exercise. We call it the slip, and it takes a minute:</p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>Before the role play, the manager writes down the one sentence that has to land, folds it and puts it on the table.</li>
        <li>Afterward, the person who played the employee writes down what they heard, also in one sentence.</li>
        <li>Put the two next to each other. Nobody needs to give a speech about what they see.</li>
      </ol>
    </Section>
  )
}

export function ExercisesSection() {
  return (
    <Section id="exercises" title="Ten role play exercises for managers">
      <p>
        These are the conversations managers postpone. Each one has a card for the manager, a card the manager never sees, and the
        sentence that should be on the slip at the end. Cut them up, change the names and use details from your own teams.
      </p>
      <DataTable
        columns={['The manager’s card', 'The employee’s hidden card', 'The slip should say']}
        rows={EXERCISES.map((e, i) => [
          <span key="m">
            <strong className="block">
              {i + 1}. {e.name}
            </strong>
            <span className="font-normal text-ink-2">{e.manager}</span>
          </span>,
          e.hidden,
          <span key="s" className="text-ink">
            {e.slip}
          </span>,
        ])}
        note="All ten are invented. The quiet sentence is there because managers miss it in real life too. More on that below."
      />
      <p>
        If you only have time for three, do the late report, the no to a raise and the quiet sentence. The first two teach managers to say
        it. The third teaches them to notice. For the whole no-to-a-raise conversation, with the pay numbers to show, see{' '}
        <Link href="/blog/how-to-say-no-to-a-raise-request" className={LINK}>
          how to say no to a raise request
        </Link>
        .
      </p>
      <p>
        Do not skip the bad news. VirtualSpeech looked at 199 manager role plays built on its platform and found that promotions, pay and
        layoffs made up <ExtLink href={SRC.virtualspeech}>6% of the scenarios and 1% of the practice</ExtLink>. People build the scary
        one and then never open it.
      </p>
    </Section>
  )
}

export function OpeningSection() {
  return (
    <Section id="opening" title="The slip is decided in the first sentence">
      <p>
        When the Predictive Index asked 399 managers why their last hard conversation fell short, the top answer, at 42%, was{' '}
        <ExtLink href={SRC.pi}>knowing what to say but not how to say it</ExtLink>. That is nearly always a problem with the opening.
        Try a few.
      </p>
      <OpeningPicker />
      <p>
        The openings that work have the same shape: the fact, then the date or the decision, then one real question. There is no
        compliment in front, because the compliment is what gets written down.
      </p>
      <p>
        Being direct does not mean being abrupt. In a 2017 study of 145 people who compared ways of hearing bad news,{' '}
        <ExtLink href={SRC.manning}>most wanted it straight</ExtLink>, but for news between two people a short warning helped. “I have bad
        news about the job” is enough. One sentence is a warning. Four sentences are padding, and by then they have guessed.
      </p>
    </Section>
  )
}

export function RunSheetSection() {
  return (
    <Section id="run-sheet" title="How to run it: 21 minutes, in threes">
      <p>
        The usual format is two brave people at the front and everyone else watching. It is unpleasant for the two and a rest for the
        others. Groups of three fix both problems.
      </p>
      <TableOfThree />
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>Read, one minute.</strong> Everyone reads their own card. The employee’s card stays hidden.
        </li>
        <li>
          <strong>Write, one minute.</strong> The manager writes the sentence that must land.
        </li>
        <li>
          <strong>Play, three minutes.</strong> The observer says nothing and marks the four lines below.
        </li>
        <li>
          <strong>Slip, one minute.</strong> The employee writes what they heard. Compare the two sentences, then turn over the hidden card.
        </li>
        <li>
          <strong>Again, one minute.</strong> Replay only the opening. If you are short of time, cut anything except this.
        </li>
      </ol>
      <p>
        Change the exercise every round, so the second manager is not copying the first. From the second session on, ask people to bring
        a conversation they need to have this month. A review of 117 studies found that this kind of training carried over to work better
        when some of the scenarios were{' '}
        <ExtLink href={SRC.taylor}>written by the people practicing</ExtLink>.
      </p>
      <p>
        New managers often want to start with something less personal. The six cards in our guide to{' '}
        <Link href="/blog/soft-skills-training-for-employees" className={LINK}>
          soft skills training for employees
        </Link>{' '}
        are a gentler first session, and their teams can use them too.
      </p>
    </Section>
  )
}
