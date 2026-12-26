import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { SCRIPTS } from './data'
import { VoicemailBuilder } from './figures-voicemail'
import { WhoPickedUp } from './figures-who'
import { ScriptCard } from './script-card'

// ------------------------------------------------------------------------------
// what every script carries, first contact (scripts 1 to 3), the ask and the plan (4 and 5)
// ------------------------------------------------------------------------------
const card = (n: number) => {
  const s = SCRIPTS[n - 1]
  return <ScriptCard n={s.n} title={s.title} lines={s.lines} never={s.never} pass={s.pass} rule={s.rule} />
}

export function EveryScriptSection() {
  return (
    <Section id="every-script" title="What every debt collection script must carry">
      <p>
        Most debt collection scripts online are a greeting, a payment ask and a list of objections. That covers the easy half of the job. The
        half that produces complaints is the moment the call stops being about payment: the consumer is not who you expected, the voicemail
        picks up, they dispute it, they ask you to stop, or they mention a lawyer. A script needs a line ready for each, and some of those lines
        are set by Regulation F, the CFPB rule that implements the Fair Debt Collection Practices Act.
      </p>
      <DataTable
        columns={['Moment', 'What the script must do', 'Rule']}
        rows={[
          ['First conversation', 'Say you are attempting to collect a debt and information will be used for that purpose', <ExtLink key="a" href={SRC.ecfr18}>1006.18(e)(1)</ExtLink>],
          ['Every later conversation', 'Say the call is from a debt collector', <ExtLink key="b" href={SRC.ecfr18}>1006.18(e)(2)</ExtLink>],
          ['Voicemail', 'Leave only a limited-content message, or treat the voicemail as a full communication', <ExtLink key="c" href={SRC.ecfr2}>1006.2(j)</ExtLink>],
          ['Someone else answers', 'Confirm location only; never say the consumer owes a debt', <ExtLink key="d" href={SRC.ecfr10}>1006.10</ExtLink>],
          ['Dispute in writing, in time', 'Stop collecting the disputed amount until verification is sent', <ExtLink key="e" href={SRC.ecfr38}>1006.38(d)(2)</ExtLink>],
          ['“Stop calling”', 'Stop using that channel', <ExtLink key="f" href={SRC.ecfr14}>1006.14(h)</ExtLink>],
          ['Consumer has a lawyer', 'Contact the lawyer instead', <ExtLink key="g" href={SRC.ecfr6}>1006.6(b)(2)</ExtLink>],
          ['Old debt', 'Never sue or threaten to sue on time-barred debt', <ExtLink key="h" href={SRC.ecfr26}>1006.26(b)</ExtLink>],
        ]}
        note="Regulation F, 12 CFR part 1006, read on eCFR in December 2026 (current as of December 22, 2026). This is a summary for training, not legal advice; state laws add their own rules."
      />
      <p>
        Below are ten scripts in the order calls usually go, each with the must-say line highlighted, a never list and a pass mark a team
        lead can score from a recording. Names and amounts are examples. Run the final wording past compliance, since state law and client
        contracts add requirements.
      </p>
    </Section>
  )
}

export function FirstContactSection() {
  return (
    <Section id="first-contact" title="Scripts 1 to 3: the opening, the voicemail and someone else answering">
      <p>
        The opening has one job first: make sure you are talking to the consumer before you say anything about the debt. Then the disclosure
        goes in word for word, because agents start paraphrasing it within days.
      </p>
      {card(1)}
      <p>
        Voicemail is where scripts most often go wrong, because the natural message (“this is a message for Jordan Lee from a debt collector”)
        tells whoever plays it that Jordan owes money. Regulation F offers a way out: a <strong>limited-content message</strong> that is not
        a communication about the debt at all. It must contain four things and may contain four more. Anything else breaks it. The CFPB’s own
        example in its <ExtLink href={SRC.ecfrSupp}>official interpretations</ExtLink> is two sentences long. Build one below:
      </p>
      <VoicemailBuilder />
      {card(2)}
      <p>
        One trap: the business name must not reveal debt collection, but it still has to be a name your company actually uses. Regulation F
        bars collecting under any name other than the collector’s true name (<ExtLink href={SRC.ecfr18}>1006.18(c)(4)</ExtLink>), so the
        voicemail name is a branding decision, not something agents improvise.
      </p>
      <p>
        When someone else answers, the script depends on who it is. A spouse, the executor of a deceased consumer’s estate and the consumer’s
        lawyer can all hear about the debt. A roommate or a coworker cannot, and the only lawful purpose of talking to them is to confirm where
        to reach the consumer.
      </p>
      <WhoPickedUp />
      {card(3)}
    </Section>
  )
}

export function PaymentSection() {
  return (
    <Section id="payment" title="Scripts 4 and 5: the ask, the pause and the read-back">
      <p>
        The payment ask is the part most scripts get right on paper and agents get wrong on the phone. The usual failure is not aggression. It
        is talking through the silence after the question, often by offering a discount or a plan before the consumer has said a word. The
        script should make the pause explicit. Five seconds is our house target, not a published standard.
      </p>
      {card(4)}
      <p>
        When the consumer agrees to something, the read-back turns a vague promise into an arrangement both sides can check: amount, date,
        method, then written confirmation. It is also where fees slip in. Regulation F bars collecting any amount the agreement or law does
        not authorize (<ExtLink href={SRC.ecfr22}>1006.22(b)</ExtLink>), and a check dated more than five days ahead needs written notice
        three to ten business days before it is deposited (<ExtLink href={SRC.ecfr22}>1006.22(c)</ExtLink>).
      </p>
      {card(5)}
      <p>
        If your agents are still learning the call structure as a whole, our{' '}
        <Link href="/blog/collections-agent-training" className={LINK}>
          collections agent training guide
        </Link>{' '}
        walks through an eight-step call model and a four-week practice plan. The scripts here are the words that go inside it.
      </p>
    </Section>
  )
}
