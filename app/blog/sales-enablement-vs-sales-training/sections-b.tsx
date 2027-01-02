import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { CostPerRep } from './figures-cost'
import { ScopeAndSkill } from './figures-scope'

// ------------------------------------------------------------------------------
// what enablement teams do, what each option costs, what to do first
// ------------------------------------------------------------------------------
export function ScopeSection() {
  return (
    <Section id="scope" title="What does a sales enablement team do all day?">
      <p>
        More than one job. SBI and the Revenue Enablement Society asked{' '}
        <ExtLink href={SRC.sbi}>134 US sales organizations</ExtLink> what their enablement teams were responsible for, and then how good
        they thought they were at it.
      </p>
      <ScopeAndSkill />
      <p>
        Sales training is at the top of the list, which settles the question of whether the two are rivals. They are not. But look at the
        row that drops the furthest. Enablement exists to make sure things happen on real calls, and fewer than half of these teams think
        they are good at checking whether they do.
      </p>
      <p>
        That is useful if you are about to hire. Ask every candidate the same thing: “Tell me about something you trained that did not show
        up on calls. How did you find out?” Someone with a good answer will save you more than someone with a beautiful playbook. Our{' '}
        <Link href="/blog/sales-enablement-manager-job-description" className={LINK}>
          sales enablement manager job description
        </Link>{' '}
        turns that question into a full interview loop.
      </p>
    </Section>
  )
}

export function CostSection() {
  return (
    <Section id="cost" title="What does each one cost?">
      <p>
        Training is priced by the seat, so it costs the same per rep whether you have ten or a hundred. An enablement hire is one salary,
        so every extra rep makes it cheaper. Somewhere the two lines cross.
      </p>
      <CostPerRep />
      <p>
        With these prices they cross at 49 reps. It is a rough guide, and it compares a yearly cost with a one-off. Still, it lands close to
        how companies staff the job: in the SBI survey, teams of two to four enablement people supported{' '}
        <ExtLink href={SRC.sbi}>a median of 41 sellers each</ExtLink>.
      </p>
      <DataTable
        columns={['What you buy', 'Price in December 2026', 'What it fixes']}
        rows={[
          [<ExtLink key="a" href={SRC.ama}>AMA two-day selling seminar</ExtLink>, '$2,445 a person, $2,245 for members', 'Cannot do it yet'],
          [<ExtLink key="s" href={SRC.saleshood}>SalesHood, enablement software</ExtLink>, '$45, $65 or $85 a user a month', 'Cannot find it, or nobody tracks it'],
          [<ExtLink key="v" href={SRC.vendr}>Highspot, enablement software</ExtLink>, 'By quote. Vendr reports a median of $60,005 a year across 353 purchases', 'The same, for larger teams'],
          [<ExtLink key="h" href={SRC.salary}>A sales enablement manager</ExtLink>, '$120,291 average US salary, before bonus and benefits', 'Nobody owns it'],
          ['A sales manager’s protected hour', 'Their time', 'Nobody listens for it'],
        ]}
      />
      <p>
        For trainers, workshops and online courses, our guide to{' '}
        <Link href="/blog/how-much-does-sales-training-cost" className={LINK}>
          sales training cost
        </Link>{' '}
        has the full range. Notice what is missing from this table, though: none of these prices includes anyone checking a call.
      </p>
    </Section>
  )
}

export function FirstSection() {
  return (
    <Section id="first" title="What to do first, by team size">
      <DataTable
        columns={['Reps', 'Who owns it', 'Spend on', 'Wait on']}
        rows={[
          ['Under 10', 'The sales manager', 'One behavior a month, practiced weekly. One shared page with the five things reps ask for most', 'Enablement software and an enablement title'],
          ['10 to 40', 'One named person, part of their week', 'Training seats for the gaps the test finds. A simple content library. Teaching managers to coach', 'A big platform'],
          ['Over 40', 'A full-time enablement lead', 'The hire, then software if reps cannot find things, then outside trainers for real skill gaps', 'A second hire, until the first can show you a count that moved'],
        ]}
        note="Our judgment, using the cost figure above. Move up a row if you hire reps every month or sell a product that changes often."
      />
      <p>Whatever your size, the first month looks the same:</p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>Week one.</strong> Run the test on one behavior. Keep the two numbers.
        </li>
        <li>
          <strong>Week two.</strong> Do the one thing the numbers point to. Practice it, or make it findable, or put a manager on it.
        </li>
        <li>
          <strong>Weeks three and four.</strong> One clip per rep per week, one comment on that behavior and nothing else.
        </li>
        <li>
          <strong>End of month.</strong> Count five calls again. If the number moved, pick the next behavior. If it did not, go back to the
          three questions.
        </li>
      </ol>
      <p>
        If you are still choosing a behavior, start from our list of{' '}
        <Link href="/blog/sales-training-topics" className={LINK}>
          sales training topics
        </Link>{' '}
        and take the one your managers complain about most. If you trained it last quarter and it faded,{' '}
        <Link href="/blog/why-sales-training-fails" className={LINK}>
          why sales training fails
        </Link>{' '}
        covers what to do after the course.
      </p>
    </Section>
  )
}

export function PracticeToolsSection() {
  return (
    <Section id="practice-tools" title="Running the test without losing an afternoon">
      <Disclosure />
      <p>
        Five role plays of four minutes is not much work. Doing it for every rep, for every new behavior, is. The manager ends up playing
        the same buyer thirty times, and by the last one the buyer is tired and agreeable.
      </p>
      <p>
        This is where an AI buyer helps. With <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> you write the buyer once, put the behavior
        in the rubric as a yes or no, and every rep meets the same person with the same objections. In December 2026 it starts with 25 free
        minutes, Starter is $20 a month for 150 minutes, and Business is $299 a month for 15 seats.
      </p>
      <p>
        It gives you the “can they do it” number, and practice for those who cannot. It will not tell you why a rep who passes still skips
        the question with a real buyer. For that you need someone to listen to the call, and to ask.
      </p>
    </Section>
  )
}
