import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { RedPenSheet } from './figures-rules'

// ------------------------------------------------------------------------------
// medicare, the table, the lines not to say, practice
// ------------------------------------------------------------------------------
export function MedicareSection() {
  return (
    <Section id="medicare" title="Medicare objections: where the rules write part of the reply">
      <p>
        Medicare is the line where federal rules shape the wording. Most objections arrive on calls the beneficiary started, because{' '}
        <ExtLink href={SRC.cfrContact}>42 CFR 422.2264</ExtLink> bans unsolicited telephone solicitation for Medicare Advantage, and you can
        only market what the Scope of Appointment covers. The four you will hear most:
      </p>
      <ul className="list-disc space-y-3 pl-6">
        <li>
          <strong>“Is this Medicare calling?”</strong> “No. I’m a licensed agent with [your agency]. I don’t work for Medicare.” Say it even
          when they do not ask, because callers mix the two up.
        </li>
        <li>
          <strong>“So it’s free?”</strong> “This plan has a $0 monthly premium. You may still pay your Part B premium and copays, so let’s
          check those for the doctors and drugs you use.” The word “free” for a $0 premium is banned by{' '}
          <ExtLink href={SRC.cfrComms}>42 CFR 422.2262</ExtLink>.
        </li>
        <li>
          <strong>“Will I keep my doctor?”</strong> “Let’s look them up in this plan’s directory together, then call the office to confirm.”
          Never answer from memory.
        </li>
        <li>
          <strong>“I’m happy with my plan.”</strong> “Good. Two quick checks: are your drugs and your doctors still covered next year?” If
          the answer is yes, the right reply is to leave it alone.
        </li>
      </ul>
      <p>
        The 2027 rules also changed the order of the first two minutes of the call. Our guide to{' '}
        <Link href="/blog/medicare-agent-training" className={LINK}>
          Medicare agent training
        </Link>{' '}
        covers the disclaimer, the Scope of Appointment and the needs questions in detail.
      </p>
    </Section>
  )
}

export function TableSection() {
  return (
    <Section id="table" title="Insurance sales objections table: what to ask first, by line">
      <p>
        Keep this next to the phone. The last two columns do most of the work: the question to ask first, and the promise that turns a
        good reply into a complaint.
      </p>
      <DataTable
        columns={['Objection', 'Line', 'Ask first', 'Do not say']}
        rows={[
          ['“It’s too expensive.”', 'Life', '“What number did you have in mind?”', 'A rate before underwriting'],
          ['“I’m young, I’ll wait.”', 'Life', '“Who would pay the bills if something happened next year?”', 'Predictions about their health or future rates'],
          ['“I already have a policy.”', 'Life', '“How much, who owns it, does it end with your job?”', '“Cancel it, this one is better”'],
          ['“Send me something.”', 'Life', '“Who should this protect, and what should it pay for?”', 'Nothing, then no follow-up date'],
          ['“It went up and I never filed a claim.”', 'Home and auto', '“Can we compare it with last year’s declarations page?”', '“Everyone’s rates went up”'],
          ['“I found it cheaper.”', 'Home and auto', '“Can we line up the limits and deductibles?”', '“I can definitely beat it”'],
          ['“Just give me the minimum.”', 'Auto', '“Do you know what the minimum leaves out?”', 'That minimum coverage fixes their car'],
          ['“Is this Medicare?”', 'Medicare', 'Say who you are before they ask', '“I’m calling from Medicare”'],
          ['“So it’s free?”', 'Medicare', '“Which doctors and drugs do you use?”', '“Free”'],
          ['“I’m happy with my plan.”', 'Medicare', '“Are your drugs and doctors covered next year?”', 'Pressure to switch when nothing changed'],
        ]}
        note="Example wording written for this post. Check your carrier’s approved language and your state’s rules before you use it on calls."
      />
    </Section>
  )
}

export function NeverSaySection() {
  return (
    <Section id="never-say" title="What insurance agents must not say when handling objections">
      <p>
        Objections are where agents get into trouble, because the fastest way to end the discomfort is a promise. Three rules cover most of
        the risky lines. State unfair trade practices laws built on the <ExtLink href={SRC.naic880}>NAIC model act</ExtLink> treat any sales
        statement that misrepresents a policy’s benefits, terms or conditions as unfair, including an intentional misquote of premium to get
        someone to buy, lapse or swap a policy. The <ExtLink href={SRC.naic613}>NAIC replacement model regulation</ExtLink> requires a signed
        notice about replacing a policy, read aloud unless the client declines, no later than the application. And for Medicare Advantage,{' '}
        <ExtLink href={SRC.cfrComms}>42 CFR 422.2262</ExtLink> bans calling a $0 premium “free” and claiming Medicare recommends a plan.
      </p>
      <RedPenSheet />
      <p>
        Every fix swaps certainty about something you do not control (underwriting, a claim, a future rate) for a check you can do now.
        That is safer, and more convincing, because the client sees you checking.
      </p>
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice" title="How to practice insurance sales objections">
      <Disclosure />
      <p>
        Reading replies is not the same as saying them while someone pushes back. The drill that works best is short and specific: one line
        of business, one objection, and a partner who objects twice, because the second objection is where agents fall back on promises.
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>Pick the line and the objection: life price, a home renewal, or a Medicare “is it free?”</li>
        <li>The partner plays the client and raises a second objection after the first reply.</li>
        <li>
          Score three things: asked before answering, answered with something checkable, agreed a next step. Any line from the red pen sheet
          fails the round, whatever the other scores.
        </li>
        <li>Swap roles, then run the same objection again. Ten to fifteen minutes is enough.</li>
      </ol>
      <p>
        Three rounds a week beats a one-day workshop, because the reply has to come out under pressure. Keep must-pass items apart from
        the skill score; our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          sales role play rubric
        </Link>{' '}
        shows how. Record the rounds so a manager reviews one moment, not the whole call.
      </p>
      <p>
        The hard part is finding a partner who plays a frustrated homeowner as well as a skeptical 28-year-old. An AI client in{' '}
        <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> can play each line from your own objection list and flag a missed must-pass item;
        plans start at $20 a month after 25 free minutes (pricing page, December 2026). A manager should still review the recordings.
      </p>
    </Section>
  )
}
