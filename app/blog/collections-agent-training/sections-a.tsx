import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { HardMomentPlayer } from './figures-call'
import { ComplaintSkillMap } from './figures-complaints'

// ------------------------------------------------------------------------------
// what to learn, the call model, the hard moments
// ------------------------------------------------------------------------------
export function WhatToLearnSection() {
  return (
    <Section id="what-to-learn" title="What does a collections agent need to learn?">
      <p>
        Collections is a job people learn at the desk. The{' '}
        <ExtLink href={SRC.bls}>Bureau of Labor Statistics</ExtLink> counted 160,200 bill and account collectors in
        2025, with a median wage of $22.61 an hour in May 2025, and describes the training as on the job. Many work in
        call centers for third-party agencies rather than for the original lender. BLS expects the job count to shrink
        10% by 2035 and still projects about 11,200 openings a year, all of them replacing people who leave. In plain
        terms: there is always a new class to train.
      </p>
      <p>
        The stakes for getting it wrong are public. The{' '}
        <ExtLink href={SRC.cfpbAnnual}>CFPB’s 2025 Consumer Response report</ExtLink> says it received about 387,400
        debt collection complaints in 2025, and that complaints about debts consumers did not recognize rose 240% against
        the average of the two years before. Most complaints describe something that was said, or not said, on a call or
        in a letter. That makes them a useful map of what to train.
      </p>
      <ComplaintSkillMap />
      <p>
        Read the chart as a training plan. The top issue, collecting a debt the consumer says they do not owe, is a
        dispute-handling skill. The third, threats of negative or legal action, is about how an agent describes next
        steps under pressure. The CFPB’s own{' '}
        <ExtLink href={SRC.fdcpaReport}>FDCPA annual report</ExtLink> notes that not-owed complaints have been the top
        issue every year since it began taking debt collection complaints in 2013.
      </p>
      <p>
        So a training program has three layers. First, the <strong>rules</strong> for your market. Second, a{' '}
        <strong>call model</strong> agents follow on every call. Third, the <strong>hard moments</strong> where calls go
        wrong: hardship, disputes, requests to stop, and the wrong person answering. Most courses cover the first layer
        well. The second and third only stick when agents say the words out loud and someone scores them, which is the
        point{' '}
        <ExtLink href={SRC.bridgeforce}>Bridgeforce makes about remote collections training</ExtLink>: practice over
        lecture, built from the hardest call types.
      </p>
    </Section>
  )
}

export function CallModelSection() {
  return (
    <Section id="call-model" title="The collections call model: eight checkpoints">
      <p>
        A call model gives every agent the same spine, so a manager can hear where a call went off track. ACA
        International teaches one in its{' '}
        <ExtLink href={SRC.acaSkills}>Essential Collection Skills and Techniques course</ExtLink> as eight collection call
        checkpoints. Here is what each one asks of the agent, and the mistake new agents make most at that step.
      </p>
      <DataTable
        columns={['Checkpoint', 'What the agent does', 'The common mistake', 'What to score']}
        rows={[
          ['1. Verify the consumer', 'Confirms they have the right person before saying why they called', 'Names the debt before verifying', 'Right party confirmed first'],
          ['2. Identify yourself', 'Gives name, company and the required disclosure', 'Rushes or skips the disclosure', 'Disclosure said in full'],
          ['3. Request payment in full', 'Asks plainly for the balance', 'Opens with a discount or a plan', 'Clear ask for the full amount'],
          ['4. Pause', 'Stops talking and waits', 'Fills the silence with an offer', 'Silence held'],
          ['5. Listen for challenges', 'Asks why the account fell behind', 'Hears “I can’t” and argues', 'Reason captured in notes'],
          ['6. Negotiate solutions', 'Offers options that fit what was heard', 'Offers a plan the consumer cannot keep', 'Amount based on stated budget'],
          ['7. Confirm arrangements', 'Reads back amount, date and method', 'Ends with “so we’re good?”', 'Full read-back'],
          ['8. Close the call', 'Sets what happens next and how to reach them', 'Hangs up without a next step', 'Next contact agreed'],
        ]}
        note="Checkpoint names from ACA International’s course page (December 2026); mistakes and scoring columns are ours."
      />
      <p>
        The order matters more than it looks. Verifying before identifying protects the consumer’s privacy: if a
        roommate answers and the agent has already said “I’m calling about a debt,” the damage is done. And the pause at
        checkpoint four is where new agents lose the most money. A weak agent asks for $1,240, hears two seconds of
        silence, and offers a payment plan the consumer never asked for. A stronger agent asks, waits, and lets the
        consumer answer first. The hero sheet at the top of this page plays one call through all eight checkpoints.
      </p>
    </Section>
  )
}

export function HardMomentsSection() {
  return (
    <Section id="hard-moments" title="How should agents handle hardship, disputes and stop requests?">
      <p>
        Four moments decide most bad calls. Each has a reply that feels natural under pressure and is wrong, and a reply
        that takes practice. Switch between them below.
      </p>
      <HardMomentPlayer />
      <p>
        The weak replies share a habit: the agent keeps pushing toward payment after the consumer has changed the
        subject. A hardship story, a dispute and a request to stop calling each need the agent to stop selling and
        switch tracks. That switch is hard to learn from a slide, because on a live call it has to happen in a second,
        often while the consumer is upset.
      </p>
      <p>
        Hardship calls also overlap with objection handling in sales: you acknowledge, ask one question, then propose
        something specific. Our guide to{' '}
        <Link href="/blog/objection-handling-techniques" className={LINK}>
          objection handling techniques
        </Link>{' '}
        covers that structure in more depth. The difference in collections is that some “objections” are legal events.
        A dispute is not something to overcome. It is something to record and route.
      </p>
    </Section>
  )
}
