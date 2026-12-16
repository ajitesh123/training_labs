import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { CashierRanks } from './figures-cashiers'
import { TwoCountTest } from './figures-test'
import { TransferPull } from './figures-transfer'

// ------------------------------------------------------------------------------
// the difference, the one-hour test, can against does, what else could be wrong
// ------------------------------------------------------------------------------
export function DifferenceSection() {
  return (
    <Section id="difference" title="The difference, using one sentence">
      <p>
        Definitions of these two words tend to slide past each other, so take a single behavior: the rep asks about budget before the
        demo. Here is what each side does about it.
      </p>
      <DataTable
        columns={['', 'Sales training', 'Sales enablement']}
        rows={[
          ['The question it answers', 'Can the rep ask about budget?', 'Does the rep ask about budget, on an ordinary Tuesday?'],
          ['What it does', 'Shows a good example, then has everyone practice it', 'Puts the question in the call plan, gives an example to copy, and gets managers to listen for it'],
          ['When', 'A session, a course or a week', 'All the time'],
          ['Who usually runs it', 'A trainer, a sales leader or the learning team', 'An enablement lead, or a sales manager wearing that hat'],
          ['How you know it worked', 'Reps can do it in a role play', 'It turns up on real calls, and later in deals'],
          ['How it fails', 'Everyone passes and nothing changes', 'A large library and nobody listening to calls'],
        ]}
      />
      <p>
        Training sits inside enablement, the way cooking lessons sit inside running a restaurant. Lessons matter. They do not stock the
        kitchen, and they do not tell you why the soup keeps going out cold.
      </p>
      <p>
        That is the easy part, and most articles stop there. The harder question is the one that lands on your desk: our reps do not ask
        about budget, so which one do we pay for?
      </p>
    </Section>
  )
}

export function TestSection() {
  return (
    <Section id="test" title="Which one do you need? A one-hour test">
      <p>
        In 1970 Robert Mager and Peter Pipe published a short book about{' '}
        <ExtLink href={SRC.mager}>people not doing what they are supposed to do</ExtLink>. Their best-known question is still the right one:{' '}
        <ExtLink href={SRC.td}>could they do it if their life depended on it?</ExtLink> If not, teach them. If so, teaching is not what is
        missing.
      </p>
      <p>You can answer that for a sales team in about an hour, without hiring anybody:</p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>Choose one behavior you can hear.</strong> “Better discovery” will not do. “Asks who else has to approve this” will.
        </li>
        <li>
          <strong>Count five real calls.</strong> One recent call each from five reps. Skip to the part where it should happen, and mark
          yes or no.
        </li>
        <li>
          <strong>Run five role plays with the same reps.</strong> Four minutes each. Tell them exactly what you are looking for, and ask
          for their best version.
        </li>
        <li>
          <strong>Put the two counts side by side.</strong>
        </li>
      </ol>
      <p>
        Step three feels like cheating, and it is the point. You are not testing whether they remember to do it. The calls already told you
        that. You want to know whether they are able to.
      </p>
      <TwoCountTest />
      <p>
        If you are not sure what counts as a pass, write it down before you press play. Our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          sales role play rubric
        </Link>{' '}
        has wording you can borrow. And if most teams never run this test, there is a plain reason. In Salesforce’s latest survey of 4,050
        sales professionals, only <ExtLink href={SRC.salesforce}>26% of teams offered role play sessions</ExtLink>, and 46% of reps said
        they rarely got feedback on their sales conversations.
      </p>
    </Section>
  )
}

export function CanAndDoSection() {
  return (
    <Section id="can-and-do" title="Being able to is not the same as doing it">
      <p>
        It is tempting to assume that someone who can do a thing will do it. Some of the clearest evidence against that comes from
        supermarket checkouts. In 1988 researchers{' '}
        <ExtLink href={SRC.sackett}>compared how 1,370 cashiers worked</ExtLink> when they were being timed and when they were getting
        through an ordinary shift.
      </p>
      <CashierRanks />
      <p>
        Scanning groceries is a simple job with a machine keeping score, and even there the{' '}
        <ExtLink href={SRC.variability}>two barely matched</ExtLink>. A 2012 review across many jobs put the link at{' '}
        <ExtLink href={SRC.beus}>.42</ExtLink>, which is real but moderate. And when another team looked at training in particular, they
        found that what people could do with a new skill and what they did with it were{' '}
        <ExtLink href={SRC.huang}>only weakly related, and had different causes</ExtLink>. Ability and knowledge predicted the first.
        Confidence, motivation and support at work predicted the second.
      </p>
      <p>
        So a certification tells you about the test. It is worth having, because a rep who cannot do it in a quiet room will not do it with
        a buyer. But if the certificate is the last thing you measure, you have measured the half that was never the problem for Team North.
      </p>
    </Section>
  )
}

export function FixesSection() {
  return (
    <Section id="fixes" title="If it is not training, what is it?">
      <p>
        When reps can do it and do not, something at work is in the way. Three questions find it most of the time. Ask them in this order,
        because the first is the cheapest to fix.
      </p>
      <DataTable
        columns={['Question', 'How to check this week', 'If the answer is bad']}
        rows={[
          [
            'Can they find what they need?',
            'Ask a rep for the right case study or price sheet and start a timer. A minute is fine. Five is not',
            'Fix the content: fewer files, one place, linked from the call plan',
          ],
          [
            'Does anyone listen for it?',
            'Ask five reps when a manager last mentioned this exact behavior. You want to hear “last week”',
            'Fix the coaching: one clip per rep per week, one comment',
          ],
          [
            'Is it worth their while?',
            'Read the pay plan and the stage rules as a rep would. Does skipping it close deals faster?',
            'Fix the rules. No course beats a bonus that points the other way',
          ],
        ]}
        note="The questions and cut-offs are ours, in the spirit of Mager and Pipe."
      />
      <p>
        The middle one deserves the most attention. A 2018 analysis pooled 32 studies, with 5,487 people, of what makes training carry
        over to the job.
      </p>
      <TransferPull />
      <p>
        Look at the gap between the top crate and the third. A manager who is pleasant about the training is a good start. The stronger
        link is with someone who says “I heard you skip the budget question at minute twelve, try it earlier next time.” If nobody on your team has time for that, the
        answer is neither a course nor a library. It is{' '}
        <Link href="/blog/sales-coaching-framework" className={LINK}>
          a weekly coaching habit
        </Link>
        .
      </p>
    </Section>
  )
}
