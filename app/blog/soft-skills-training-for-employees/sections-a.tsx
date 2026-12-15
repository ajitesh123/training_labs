import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { SRC } from './content'
import { RolePlayCards } from './figures-deck'
import { PayoffDates } from './figures-payoff'
import { TransferJars } from './figures-transfer'

// ------------------------------------------------------------------------------
// naming the behavior, the trial, transfer, the six role plays
// ------------------------------------------------------------------------------
export function NameItSection() {
  return (
    <Section id="name-it" title="Start by naming what you would hear">
      <p>
        Search for soft skills training and you will find the same lists: communication, teamwork, empathy, adaptability. Nobody can
        practice a list. Robert Half’s guide makes the useful point that each one has to become{' '}
        <ExtLink href={SRC.roberthalf}>a measurable, real-world task</ExtLink>. We would go one step further and make it a sentence.
      </p>
      <p>
        The test is simple. Put two people in the room and ask them afterward whether it happened. If they could disagree, rewrite
        it.
      </p>
      <DataTable
        columns={['On the form', 'Still too vague', 'Two people would agree']}
        rows={[
          ['Communication', 'Communicates clearly with stakeholders', 'Says what they need, and by when, in the first sentence'],
          ['Teamwork', 'Supports colleagues', 'Reports a problem the day they see it'],
          ['Empathy', 'Shows understanding', 'Asks a second question before offering a fix'],
          ['Openness', 'Is receptive to feedback', 'Asks for an example before explaining'],
          ['Assertiveness', 'Speaks up', 'States the risk once and offers another way'],
        ]}
      />
      <p>
        Where do the right ones come from? Not from a list of the top ten skills. Take the last five things that went wrong on your
        team and ask which sentence, said a week earlier, would have helped. Two or three of them will repeat. Train those.
      </p>
    </Section>
  )
}

export function EvidenceSection() {
  return (
    <Section id="evidence" title="Does soft skills training pay?">
      <p>
        The best evidence comes from a sewing floor. Researchers worked with a large garment exporter in Bengaluru, India, and put{' '}
        <ExtLink href={SRC.jpe}>2,703 workers into a randomized trial</ExtLink>. Those chosen got two hours a week for a year, mostly
        on communication, problem solving and managing time, with some health, money and legal basics. They sewed the same seams as before, and they became 13.5% more productive.
      </p>
      <PayoffDates />
      <p>
        Three details matter for your own program. First, the sessions were active:{' '}
        <ExtLink href={SRC.paper}>people took turns in role plays, watched each other and gave feedback</ExtLink>. Second, coworkers
        on the same lines who had no training also sped up, which is what you would expect if the skill is working together. Third,
        wages did not move. If your team makes the company more money this way, think about that before you present the return.
      </p>
      <p>
        One trial in one industry is not proof for your office. The OECD’s 2026 Employment Outlook calls it{' '}
        <ExtLink href={SRC.oecd}>“among the very few, if not the only”</ExtLink> studies of its kind. Anyone who quotes you a precise
        return on soft skills is guessing.
      </p>
    </Section>
  )
}

export function TransferSection() {
  return (
    <Section id="transfer" title="Why does it stay in the training room?">
      <p>
        People usually enjoy these courses, pass the quiz and then carry on as before. A review of 117 studies measured the drop at
        each step.
      </p>
      <TransferJars />
      <p>
        The same review looked at which programs lost less. The answers are cheap, and most courses leave them out.
      </p>
      <DataTable
        columns={['What helped at work', 'What to do about it']}
        rows={[
          ['Training the managers too. The effect at work was about 0.30 larger, when the average is 0.27', 'Managers do the role plays first, in front of the team'],
          ['Making it count, through appraisals or a manager who notices', 'Pick one behavior every two weeks and mention it when you hear it'],
          ['Practicing situations people brought themselves', 'Use the cards below once, then write your own'],
          ['Showing a bad version as well as a good one', 'Play it badly on purpose first. People laugh, and they remember'],
          ['Setting a goal for using it', 'Each person names the meeting where they will try it this week'],
        ]}
        note={
          <>
            Source: <ExtLink href={SRC.taylor}>Taylor, Russ-Eft and Chan, 2005</ExtLink>. The right-hand column is ours.
          </>
        }
      />
      <p>
        One finding is uncomfortable for anyone selling days of training. More hours built more skill in class, but had almost no
        link with how much people used it at work.
      </p>
    </Section>
  )
}

export function RolePlaysSection() {
  return (
    <Section id="role-plays" title="Six role play activities for employees">
      <p>
        Role play gets a bad name when the scene is fake and everyone is watching. These six avoid that. They take five minutes, they
        happen in threes, and the partner’s card holds something back, as real colleagues do.
      </p>
      <RolePlayCards />
      <p>Run each one the same way, so nobody spends energy on the rules:</p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>One minute.</strong> Read your own card. Do not show it.
        </li>
        <li>
          <strong>Two minutes.</strong> Play it. The observer says nothing and marks the sheet.
        </li>
        <li>
          <strong>One minute.</strong> The observer reads out the marks, and the partner turns over the card.
        </li>
        <li>
          <strong>One minute.</strong> Play only the first two sentences again. This is where the learning is, so do not skip it.
        </li>
      </ol>
      <p>
        Two of the cards have research behind them. On asking for help, Stanford’s Francis Flynn found that people{' '}
        <ExtLink href={SRC.flynn}>thought they would have to ask 50% more people</ExtLink> than they did, and wrongly believed that
        hinting works better than asking. On feedback, a review of 607 effects found that{' '}
        <ExtLink href={SRC.kluger}>more than a third of feedback made performance worse</ExtLink>, and that it helped less as it
        moved from the task to the person. That is why the handover card is about the note. Feedback that{' '}
        <ExtLink href={SRC.future}>looks ahead to next time</ExtLink> also leaves people more willing to change.
      </p>
      <p>
        If your team faces customers, our sister site has{' '}
        <ExtLink href="https://www.toughtongueai.com/blog/customer-service-role-play-scenarios">customer service role play scenarios</ExtLink>{' '}
        written for that.
      </p>
    </Section>
  )
}
