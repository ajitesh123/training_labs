import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { DiscountMath } from './figures-math'
import { HabitCounter } from './figures-skilled'
import { TradeScale } from './figures-trade'

// ------------------------------------------------------------------------------
// the buyer's handbook, skilled habits, discount math, the trade drill
// ------------------------------------------------------------------------------
export function BuyersSection() {
  return (
    <Section id="buyers" title="What are buyers taught to do to you?">
      <p>
        Professional buyers negotiate for a living, and some of their training is public. Government purchasing offices publish
        their manuals, so we read four of them. The advice is sensible and polite. It also works very well on a rep
        who wants to be liked and has a number to hit by Friday.
      </p>
      <DataTable
        columns={['What the buyer is told', 'Where', 'What you hear', 'What to practice']}
        rows={[
          [
            'Do not accept the first no',
            <ExtLink key="v" href={SRC.vita}>Virginia IT Agency, 2025</ExtLink>,
            '“Is that the best you can do?”',
            'Saying no twice in the same calm voice',
          ],
          [
            'Use silence, and hold concessions back as long as possible',
            <ExtLink key="n" href={SRC.nigp}>NIGP</ExtLink>,
            'Nothing at all',
            'Naming a price and stopping',
          ],
          [
            'Do not make the first offer. Do not read a no as a no',
            <ExtLink key="o" href={SRC.ogs}>New York State, 2022</ExtLink>,
            '“What can you do for us?”',
            'Asking what the number is based on',
          ],
          [
            'Never concede without getting something back',
            <ExtLink key="p" href={SRC.naspo}>NASPO</ExtLink>,
            '“We could do that, if…”',
            'The same rule, from your side',
          ],
          [
            'Find out when the vendor’s quarter ends and negotiate close to it',
            <ExtLink key="e" href={SRC.educause}>EDUCAUSE Quarterly, 2001</ExtLink>,
            '“We might be able to sign this month”',
            'Giving the same answer on the 3rd and the 30th',
          ],
        ]}
        note="Paraphrased. NIGP is The Institute for Public Procurement and NASPO is the National Association of State Procurement Officials. The EDUCAUSE article is by two people who negotiated for UC Davis."
      />
      <p>
        Look at the fourth row. Buyers are told never to concede without a return, which means most of them expect you to ask
        for one. Reps often feel that asking is pushy. To a trained buyer it is ordinary.
      </p>
      <p>
        The last row has aged, but it still holds. Redress Compliance, which negotiates for buyers, wrote in December 2026 that
        timing a deal to the vendor’s quarter end is worth{' '}
        <ExtLink href={SRC.redress}>three to seven points at most software vendors</ExtLink>. If your prices get softer in the last week of a quarter, your customers have noticed.
        For the procurement stage itself, including how the buyer counts a saving and what longer payment terms cost you, see{' '}
        <Link href="/blog/how-to-negotiate-with-procurement" className={LINK}>
          how to negotiate with procurement
        </Link>
        .
      </p>
    </Section>
  )
}

export function SkilledSection() {
  return (
    <Section id="skilled" title="What do skilled negotiators do differently?">
      <p>
        Most negotiation advice is opinion. One old study counted instead. Neil Rackham, who later wrote SPIN Selling, and
        John Carlisle found 49 negotiators whom both sides rated as effective, whose deals held up afterward, and{' '}
        <ExtLink href={SRC.rackham}>sat in on 103 of their sessions</ExtLink> counting what they did. Then they compared them with an
        average group.
      </p>
      <HabitCounter />
      <p>
        The skilled group was not tougher or more charming. They asked more, argued less, and arrived with more options. They
        also{' '}
        <ExtLink href={SRC.rackham2}>planned in ranges</ExtLink>, with an upper and a lower limit, where the average group fixed
        on one number. A rep with a single number in mind has two choices when the buyer says no: hold it or drop it. A rep
        with five options has somewhere else to go.
      </p>
      <p>
        These behaviors are small and countable. Your managers can listen to a recording and tally them, the way Rackham did.
      </p>
    </Section>
  )
}

export function MathSection() {
  return (
    <Section id="discount-math" title="What does a discount actually cost?">
      <p>
        Before any drill, reps need to feel the size of what they are giving. A 20% discount sounds like a fifth of something.
        It is a fifth of the price, but the cost of delivering the product does not go down with it, so the whole amount comes
        out of the profit.
      </p>
      <DiscountMath />
      <p>
        On the example deal, 20% off removes a third of the gross profit, and it takes 15 deals at that price to earn what 10
        used to. Move the margin slider down to 30%, which is closer to a distributor or an agency, and the same discount takes
        two thirds. Put your own numbers in and show reps on the first day.
      </p>
    </Section>
  )
}

export function TradeSection() {
  return (
    <Section id="trade" title="Drill 1: trade, never give">
      <p>
        The rule is one sentence long: put the buyer’s side first. “I can do 10%, if you sign for two years” gives away the 10%
        and hopes for the rest. “If you can commit to two years, I can do 10%” offers nothing until they answer. Reps understand
        this at once and then get it backward under pressure, which is the definition of something that needs practice.
      </p>
      <TradeScale />
      <p>
        You need things to ask for, and reps run out fast. Todd Caponi’s{' '}
        <ExtLink href={SRC.fourLevers}>Four Levers course</ExtLink> gives them four: how much the customer buys, how soon they
        pay, how long they commit and when they sign. Add a few that cost the buyer little, such as a reference call, an
        introduction to a second department, or a named person to run the rollout.
      </p>
      <p>
        <strong>Run it like this.</strong> The buyer makes ten requests in ten minutes. The rep answers each with one sentence
        that starts with “If you”. The pass mark is ten out of ten, with no request answered by a bare yes. This is a different
        skill from handling an objection earlier in the sale, which we cover in{' '}
        <Link href="/blog/objection-handling-techniques" className={LINK}>
          objection handling techniques
        </Link>
        .
      </p>
    </Section>
  )
}
