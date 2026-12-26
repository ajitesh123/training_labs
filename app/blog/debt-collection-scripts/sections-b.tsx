import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { SCRIPTS } from './data'
import { ScoreDisputeCall } from './figures-score'
import { ValidationWindow } from './figures-window'
import { ScriptCard } from './script-card'

// ------------------------------------------------------------------------------
// switch tracks (6 to 8), lawyers and lawsuits (9 and 10), complaints, pass marks
// ------------------------------------------------------------------------------
const card = (n: number) => {
  const s = SCRIPTS[n - 1]
  return <ScriptCard n={s.n} title={s.title} lines={s.lines} never={s.never} pass={s.pass} rule={s.rule} />
}

export function SwitchTracksSection() {
  return (
    <Section id="switch-tracks" title="Scripts 6 to 8: hardship, disputes and stop requests">
      <p>
        These three calls share one skill: the agent has to stop the payment script mid-sentence and switch to another. Hardship is the one
        with the most room for judgment. Regulation F has no hardship section, so the script rests on the general bans on abusive and unfair
        practices and on what your creditor client actually allows. Write the allowed options into the script, so agents offer something
        real instead of inventing a plan they cannot honor.
      </p>
      {card(6)}
      <p>
        Disputes are the biggest source of complaints, and the rules turn on timing and on paper. If a consumer disputes in writing within
        the validation period, the collector must stop collecting the disputed amount until it sends verification or a copy of a judgment (
        <ExtLink href={SRC.ecfr38}>1006.38(d)(2)</ExtLink>). The period starts when the validation information is provided and ends 30 days
        after the consumer receives it, and the collector may assume receipt five business days after sending (
        <ExtLink href={SRC.ecfr34}>1006.34(b)(5)</ExtLink>). A dispute on the phone does not start the pause, but it still has to be logged,
        and a disputed debt must never be reported without the dispute (<ExtLink href={SRC.ecfr18}>1006.18(c)(2)</ExtLink>).
      </p>
      <ValidationWindow />
      {card(7)}
      <p>
        A request to stop calling is simpler than it feels on the floor. Regulation F bars contacting a person through a medium they have asked
        the collector not to use (<ExtLink href={SRC.ecfr14}>1006.14(h)</ExtLink>), so “stop calling me” ends phone calls, while letters can
        continue. A written request to stop all contact goes further (<ExtLink href={SRC.ecfr6}>1006.6(c)</ExtLink>): after it, the collector
        may only write to say collection is ending, that it may use remedies it ordinarily uses, or that it intends to use a specific remedy.
      </p>
      {card(8)}
    </Section>
  )
}

export function LawyersSection() {
  return (
    <Section id="lawyers" title="Scripts 9 and 10: “I have a lawyer” and “Are you going to sue me?”">
      <p>
        Once a collector knows the consumer is represented by a lawyer about the debt and can readily find the lawyer’s name and address, it
        must deal with the lawyer instead, unless the lawyer does not respond within a reasonable time or agrees to direct contact (
        <ExtLink href={SRC.ecfr6}>1006.6(b)(2)</ExtLink>). The script’s job is to collect those details and end the collection talk on that
        call.
      </p>
      {card(9)}
      <p>
        The lawsuit question is where improvising does the most damage. Regulation F bars threatening any action that cannot legally be taken
        or is not intended (<ExtLink href={SRC.ecfr18}>1006.18(c)(1)</ExtLink>), and bars suing or threatening to sue on a debt past the
        statute of limitations (<ExtLink href={SRC.ecfr26}>1006.26(b)</ExtLink>). The safe line states the real next step on the account
        and nothing more. Give agents the account’s actual status on screen, so “I don’t know” never turns into a guess.
      </p>
      {card(10)}
    </Section>
  )
}

export function ComplaintsSection() {
  return (
    <Section id="complaints" title="Where debt collection scripts break: the 2025 complaints">
      <p>
        The CFPB’s <ExtLink href={SRC.cfpb}>FDCPA annual report (December 2026)</ExtLink> counts about 387,400 debt collection complaints in
        2025, 6% of everything it received. Most are about the debt itself: 112,600 were attempts to collect a debt the consumer says is not
        owed. But the sub-issues map straight onto the scripts above:
      </p>
      <DataTable
        columns={['2025 complaint sub-issue', 'Count', 'Script that prevents it']}
        rows={[
          ['Notification didn’t disclose it was an attempt to collect a debt', '32,500', '1, and the same wording in letters'],
          ['Didn’t receive notice of right to dispute', '10,200', '7'],
          ['Frequent or repeated calls', '4,900', 'Call limits, not wording'],
          ['Told them to stop contacting, but they keep trying (calls)', '2,800', '8'],
          ['Threatened to sue you for very old debt', '2,100', '10'],
          ['Talked to a third party about your debt', '1,500', '3'],
          ['Told them to stop contacting, but they keep trying (texts and email)', '1,200', '8'],
          ['Contacted your employer', '400', '3'],
          ['Contacted you instead of your attorney', '40', '9'],
        ]}
        note="Counts as published in Table 1 of the CFPB’s 2026 FDCPA annual report, covering complaints received in 2025. The first two sub-issues sit under complaints about written notices."
      />
      <p>
        Most rows trace back to one line said or skipped. Repeated calls are the exception: that is a dialer setting, covered in our{' '}
        <Link href="/blog/collections-agent-training" className={LINK}>
          collections training guide
        </Link>
        .
      </p>
    </Section>
  )
}

export function PassMarksSection() {
  return (
    <Section id="pass-marks" title="How to score and practice debt collection scripts">
      <p>
        A script only works if agents can say it under pressure, and the only way to know is to score real or practice calls against it. Each
        script above ends in a pass mark that an observer can hear on a recording. Score the switch-track calls first, because that is where
        a fluent agent who sounds fine on payment calls still fails:
      </p>
      <ScoreDisputeCall />
      <p>A practice rhythm that fits a collections floor:</p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>Week one:</strong> scripts 1 to 3 until the disclosure and the voicemail are word for word every time. These are pass or fail.
        </li>
        <li>
          <strong>Week two:</strong> scripts 6 to 8 against a partner who plays the consumer and switches between hardship, dispute and stop
          without warning.
        </li>
        <li>
          <strong>Every week after:</strong> five scored calls per agent, drawn from all ten, with the lowest-scoring script practiced again
          before the next shift.
        </li>
      </ol>
      <p>
        If your team also calls borrowers in India, the scripts need a different clock. The RBI’s{' '}
        <ExtLink href={SRC.rbi}>Fourth Amendment Directions, 2026 for commercial banks</ExtLink>, in force from January 1, 2027, allow
        recovery staff to call or visit only between 08:00 and 19:00 unless the borrower has asked for another time, and to discuss the dues
        only with the borrower or guarantor. Many Indian teams also script
        in Hindi; our guide to{' '}
        <Link href="/blog/sales-training-in-hindi" className={LINK}>
          sales training in Hindi
        </Link>{' '}
        covers practicing in the language the call happens in.
      </p>
      <Disclosure />
      <p>
        Practice partners are the bottleneck on most floors. Tough Tongue AI, made by the team behind Training Labs, lets a team lead turn
        these scripts into voice role plays where an AI consumer disputes, asks you to stop calling or mentions a lawyer at an unexpected
        moment, and scores each call on the pass marks. Plans start with <ExtLink href={SRC.ttai}>25 free minutes, then $20 a month for 150
        minutes</ExtLink> (December 2026). Recorded live calls scored by a human remain the final check before an agent works accounts alone.
      </p>
    </Section>
  )
}
