import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { ExitRuleChecker, MissedExitPaths } from './figures-exit'

// ------------------------------------------------------------------------------
// exit rule, missed exits, non-voice nesting, practice
// ------------------------------------------------------------------------------
export function ExitRuleSection() {
  return (
    <Section id="exit-rule" title="When should an agent exit nesting?">
      <p>
        When the agent’s scores say so, not when the calendar does. A date rule is easy to run: week three ends, the batch moves to
        production, and the floor inherits whatever the batch can and cannot do. A score rule takes a little more paperwork and gives you
        a reason for every decision.
      </p>
      <p>A usable exit rule has four parts, and all four should be written down before the batch starts nesting:</p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>A quality bar.</strong> The client’s QA target, scored on the same form the floor uses. If production QA is 85%, the exit
          bar is 85%, not a softer nesting number.
        </li>
        <li>
          <strong>A count and a window.</strong> For example, at or above the bar on at least four of the last five days, with at least three
          scored calls a day. One good day proves little; a run of them is evidence.
        </li>
        <li>
          <strong>Critical errors that reset the count.</strong> Skipping identity verification, a missing required disclosure, or sharing data
          with the wrong person. One of these sends the agent back to practice, however high the average.
        </li>
        <li>
          <strong>An efficiency check, not an efficiency target.</strong> Handle time should be inside the week’s allowance, but an agent who
          meets the quality rule and is slightly slow usually speeds up on the floor. The reverse is rarely true.
        </li>
      </ol>
      <p>Here is the difference on one example batch. Switch the rule and move the bar:</p>
      <ExitRuleChecker />
      <p>
        Two things stand out. Under the date rule, the agents who were not ready leave nesting on the same day as the ones who were, and
        their first weeks on the floor become a second, unsupervised nesting. Under the score rule, Agent C does not exit despite the best
        average in the batch, because one missed identity check on a live call is the kind of mistake a client audits for.
      </p>
      <p>
        Agree the rule with the client before the batch starts. Clients often have their own go-live criteria in the statement of work, and
        the nesting exit rule should be at least as strict. Our guide to the{' '}
        <Link href="/blog/bpo-training-program" className={LINK}>
          BPO training program
        </Link>{' '}
        covers the classroom and certification steps that come before it.
      </p>
    </Section>
  )
}

export function MissedExitSection() {
  return (
    <Section id="missed-exit" title="What happens if an agent does not clear nesting?">
      <p>
        Most programs answer this with an extension: one more week, same everything. That works for agents who were close. It wastes a week
        for everyone else, because the extension does not change what the agent practices. The QA forms usually say why an agent missed, and
        the reason decides the next step.
      </p>
      <MissedExitPaths />
      <p>
        Set the limits in advance too. One targeted extension is normal. A second should trigger a conversation about whether this process
        is the right fit, which may mean a simpler queue, a non-voice process, or a different role. Leaving that decision until day 40 is
        unkind to the agent and expensive for the account.
      </p>
      <p>
        Watch for a batch pattern. If more than a few agents miss the same QA item, the problem is upstream, in a classroom module or a
        knowledge base article, and the fix belongs there before the next batch starts.
      </p>
    </Section>
  )
}

export function NonVoiceSection() {
  return (
    <Section id="non-voice" title="Nesting in non-voice processes: chat and email">
      <p>
        Chat and email nesting follows the same shape with different controls. The SME cannot listen in, so the safety net is review: in
        week one, a supervisor reads every reply before it is sent; in week two, a sample after sending; by the end, the normal QA sample.
        Concurrency is the chat version of handle time. A new chat agent might start on one conversation at a time and add a second only once
        quality holds.
      </p>
      <DataTable
        columns={['Control', 'Voice nesting', 'Chat nesting', 'Email nesting']}
        rows={[
          ['Safety net', 'SME listens live, can coach after the call', 'Supervisor approves replies before they send', 'Every draft reviewed before it goes out'],
          ['Efficiency allowance', 'Handle time above target, shrinking weekly', 'Fewer concurrent chats, rising weekly', 'Fewer tickets per hour, rising weekly'],
          ['What breaks first', 'Holds, transfers and verification steps', 'Tone in short replies, copy-paste errors', 'Missing the actual question in a long email'],
          ['Exit evidence', 'Scored calls over several days', 'Scored transcripts over several days', 'Scored tickets over several days'],
        ]}
        note="Example controls drawn from common practice. Your client’s QA form and service levels decide the actual targets."
      />
      <p>
        One thing does not change: the exit is a score on real customer contacts, kept over several days, with critical errors that reset the
        count.
      </p>
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice" title="Where practice fits during nesting">
      <Disclosure />
      <p>
        Nesting is the only place an agent meets real customers with a safety net, and nothing replaces it. What it cannot do is choose the
        calls. If an agent keeps failing refund requests, the queue may send them two refunds in a day, or none. Short practice on the exact
        call type closes that gap: three to five mock calls in the last half hour of the shift, scored on the same QA form, so the agent tries
        the fix again tomorrow on live calls.
      </p>
      <p>
        That practice can come from a teammate playing the customer, a trainer, or an AI customer. Tools like{' '}
        <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> let a trainer build the customer from the process’s own call types and QA form, so
        an agent can run the refund call five times in twenty minutes and see each attempt scored. It is the practice block in the shift
        above, not a replacement for the SME on the floor.
      </p>
      <p>
        For more on building mock calls into the classroom weeks before nesting, see our guide to the{' '}
        <Link href="/blog/call-center-training-program" className={LINK}>
          call center training program
        </Link>
        .
      </p>
    </Section>
  )
}
