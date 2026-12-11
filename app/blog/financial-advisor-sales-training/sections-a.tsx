import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { FeeInDollars } from './figures-numbers'
import { ConversationLines } from './figures-talk'

// ------------------------------------------------------------------------------
// why advisors need their own training, the six conversations, the fee
// ------------------------------------------------------------------------------
export function WhyDifferentSection() {
  return (
    <Section id="why-different" title="Why financial advisors need their own sales training">
      <p>
        Most sales training assumes a buyer comparing products. A financial advisor’s prospect is deciding whether to
        trust a stranger with their retirement, and they will keep deciding for years. Three things follow from that,
        and generic programs handle none of them well.
      </p>
      <p>
        <strong>The sale is a handful of conversations, not a pipeline.</strong> An advisor may hold a first meeting,
        a fee conversation and a rollover discussion with the same couple within a month, then not need to “sell” again
        until the market drops. Each one is high stakes and happens rarely, which is exactly the kind of skill that
        does not improve on its own.
      </p>
      <p>
        <strong>Regulation shapes the words.</strong> A rep selling software can say “you’ll see results in a quarter”.
        An advisor who says the equivalent about returns has made a promissory statement. Training that ignores this
        produces advisors who either overpromise or freeze and read disclosures at the client.
      </p>
      <p>
        <strong>Growth comes from referrals, and referrals come from how clients feel.</strong> In the{' '}
        <ExtLink href={SRC.kitces}>Kitces Research 2026 marketing study</ExtLink>, client referrals were the most used
        tactic, by 88% of practices, and among the cheapest at $0.34 of marketing per $1 of new annual revenue. The
        same study puts the median cost of winning a client at $2,551, down from $3,800 in 2024, rising from $815 for
        practices under $250,000 of revenue to $15,788 for practices above $5 million.
      </p>
      <p>
        And there are a lot of new advisors to train. The{' '}
        <ExtLink href={SRC.blsOoh}>Bureau of Labor Statistics</ExtLink> counted 299,400 personal financial advisor jobs
        in 2025 at a median wage of $105,070 (May 2025), and projects about 17,100 openings a year through 2035, mostly
        to replace advisors who retire or move on. It classes the job as needing long-term on-the-job training: the
        license exams come early, the conversations come with time.
      </p>
    </Section>
  )
}

export function ConversationsSection() {
  return (
    <Section id="conversations" title="What are the six conversations to train?">
      <p>
        Follow one client from first contact to introducing a friend, as the file above does, and six conversations
        carry the relationship. Train these, in roughly this order, and you have covered most of what “sales” means
        for an advisor:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>The prospect who already has an advisor.</strong> Most people with money to manage already have
          someone. The skill is finding what is missing without criticizing anyone.
        </li>
        <li>
          <strong>The first meeting.</strong> Goals before products, and every decision maker heard, not just the one
          who booked the call.
        </li>
        <li>
          <strong>The fee.</strong> Said plainly, in dollars, before the client has to ask twice.
        </li>
        <li>
          <strong>The rollover.</strong> A recommendation that has to be in the client’s best interest, with the
          comparison done first.
        </li>
        <li>
          <strong>The market drop.</strong> The retention conversation, where the temptation to reassure with a
          prediction is strongest.
        </li>
        <li>
          <strong>The referral moment.</strong> When a happy client thanks you, and what you say next.
        </li>
      </ol>
      <p>
        Here is the difference practice makes. The untrained replies below are not invented villains; they are what
        a capable, well-meaning advisor says under pressure without rehearsal. The stronger replies are ours, written
        to be adapted.
      </p>
      <ConversationLines />
      <p>
        Notice that most of the weak lines fail for the same reason: they answer before asking. The pitch comes before
        the goals, the reassurance before the plan, the referral request before the client knows who to think of. If
        your advisors fix only one habit, make it the question before the answer. The same pattern runs through our
        guide to{' '}
        <Link href="/blog/objection-handling-techniques" className={LINK}>
          objection handling techniques
        </Link>
        , where clarifying the objection comes before any reply.
      </p>
    </Section>
  )
}

export function FeesSection() {
  return (
    <Section id="fees" title="How should a financial advisor explain fees?">
      <p>
        Say the fee in dollars, for this client’s money, then say what it pays for. “Our fee is 1%” sounds small
        because a percentage of a large balance is abstract. The client will meet the real number later, on a
        statement, and if it surprises them you have spent trust you will need in the next market drop.
      </p>
      <FeeInDollars />
      <p>
        Two habits make the fee conversation easier. First, drop the minimizers: “just”, “only”, “pretty much
        everything”. They sound like an apology and invite the client to push. Second, hand over the relationship
        summary as part of the answer rather than as paperwork afterwards. An SEC-registered adviser must{' '}
        <ExtLink href={SRC.formCrs}>deliver Form CRS before or at the time</ExtLink> the advisory contract is signed,
        and, for an existing client, again before recommending a rollover or a new type of account. FINRA’s{' '}
        <ExtLink href={SRC.finraRegBi}>2026 oversight report</ExtLink> lists failures here, such as burying the
        summary as a link in an email footer. Saying “here is the summary, and the cost section is on page one” turns
        a requirement into a sign that you have nothing to hide.
      </p>
      <p>
        The weak version of a fee conversation is easy to spot in practice: the advisor waits for the client to ask,
        answers in percent, and changes the subject. The stronger version takes under a minute, uses the client’s own
        balance, and ends with a question: “Does that feel fair for what we’ve talked about?” If the answer is no,
        you want to hear it in the meeting, not in a transfer form six months later.
      </p>
    </Section>
  )
}
