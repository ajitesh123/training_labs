import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { ConcessionRhythm, HoldTheSilence } from './figures-steps'

// ------------------------------------------------------------------------------
// concession steps, silence, evidence, programs, plan, practice tools
// ------------------------------------------------------------------------------
export function StepsSection() {
  return (
    <Section id="steps" title="Drill 2: make each step smaller than the last">
      <p>
        Sometimes you will move on price. How you move tells the buyer how much is left. Three equal cuts of $1,000 suggest a
        fourth is waiting. A team of researchers tested this in seven studies with 2,311 people, and found that{' '}
        <ExtLink href={SRC.tey}>shrinking concessions led the other side to ask for less</ExtLink>. In their survey only 6% of
        negotiators conceded this way without being told to. Four in ten gave equal steps.
      </p>
      <ConcessionRhythm />
      <p>
        Use this honestly. The pattern works as a signal, so it should be true: plan your steps so that they get smaller
        because you really are getting close. The same study has a lesson for the rep as a target. Buyers who wrote their ideal
        price down before they started were not moved by the pattern. So write yours down too.
      </p>
      <p>
        <strong>Run it like this.</strong> Give the rep a range and three concessions to spend. The buyer pushes five times.
        Pass: every step is smaller than the one before, each one is traded for something, and at least one push gets no
        movement at all.
      </p>
    </Section>
  )
}

export function SilenceSection() {
  return (
    <Section id="silence" title="Drill 3: name the price and stop">
      <p>
        Many discounts are offered to nobody. The rep says the number, the buyer thinks, and the rep fills the gap with a lower
        number. Researchers at MIT and four other universities found that{' '}
        <ExtLink href={SRC.curhan}>pauses of three seconds or longer</ExtLink> went with better outcomes for both sides, and that
        telling people to use silence helped more than telling them to solve the problem together.
      </p>
      <HoldTheSilence />
      <p>
        Two cautions from the paper. Silence did not win anyone a bigger share, so it is for thinking, not for staring someone
        down. And when one side clearly had lower status, their silence made no difference. If it feels strange, say so: “Let
        me think about that for a moment” buys the same pause.
      </p>
      <p>
        <strong>Run it like this.</strong> The rep says the price ten times in a row, to ten different reactions: a sigh, a
        laugh, “wow”, nothing. After each one they count to four in their head. Pass: no words after the number, ten times out
        of ten. It takes six minutes and most people fail the first round.
      </p>
    </Section>
  )
}

export function EvidenceSection() {
  return (
    <Section id="evidence" title="Does negotiation training work?">
      <p>
        Yes, with a condition: people have to do it or watch it done well. Reading about it is not enough. In a{' '}
        <ExtLink href={SRC.nadler}>2003 experiment</ExtLink>, pairs negotiated once, got one of four kinds of training, and
        negotiated again. Those who watched a skilled example, and those who compared two cases, reached better deals than a
        group with experience alone. Those given a page from a textbook did not. Oddly, the group that learned by watching did
        best and{' '}
        <ExtLink href={SRC.movius}>could not explain what they had learned</ExtLink>. Testing reps with a quiz would have missed
        it.
      </p>
      <p>Three more findings are worth building a program around:</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Compare two cases, do not study one.</strong> Management students who drew the lesson out of two cases side by
          side were <ExtLink href={SRC.loewenstein}>nearly three times as likely</ExtLink> to use it later as students who read the
          same two separately.
        </li>
        <li>
          <strong>Use someone else’s industry first.</strong> In a study of 420 managers, those who worked on a{' '}
          <ExtLink href={SRC.kim}>case from an unfamiliar industry</ExtLink> and were asked broad questions were more open to
          learning, and that openness helped them in the next negotiation. With your own deals, people argue about the details.
        </li>
        <li>
          <strong>Keep going.</strong> A 2010 review of 36 studies found{' '}
          <ExtLink href={SRC.elshenawy}>far larger effects from long training than from short</ExtLink>. A one-day workshop is a
          start.
        </li>
      </ul>
      <p>
        Nearly all of this was measured in classrooms. We found very little good evidence on what training does to real discounts,
        so plan to measure your own. If a vendor quotes you a margin figure, ask which customer, over how long, compared with
        what.
      </p>
    </Section>
  )
}

export function ProgramsSection() {
  return (
    <Section id="programs" title="How much does sales negotiation training cost?">
      <p>
        Between $295 and about $5,500 a person if you book a seat, and a quote if you want someone to train the team. These are
        the prices we could read on a public page.
      </p>
      <DataTable
        columns={['Program', 'Price, December 2026', 'Length', 'Time spent negotiating']}
        rows={[
          [
            <ExtLink key="f" href={SRC.fourLevers}>Four Levers Negotiating, 30MPC</ExtLink>,
            '$295 per course. Teams of 10 or more: quote',
            'Self-paced',
            'Scenarios and role plays to copy. You run your own practice',
          ],
          [
            <ExtLink key="k" href={SRC.karrass}>KARRASS, Effective Negotiating, live online</ExtLink>,
            '$949, or $839 each for five or more',
            'Four half-days, 18 hours',
            'One on one and group negotiations',
          ],
          [
            <ExtLink key="e" href={SRC.ecornell}>eCornell, Sales Negotiation to Maximize Value</ExtLink>,
            '$1,199',
            'Two weeks, 3 to 5 hours a week',
            'Exercises applied to your business',
          ],
          [
            <ExtLink key="h" href={SRC.hbs}>Harvard Business School Online, Negotiation Mastery</ExtLink>,
            '$1,949',
            '32 to 40 hours, 90 days of access',
            'AI negotiation simulations',
          ],
          [
            <ExtLink key="p" href={SRC.pon}>Harvard Program on Negotiation, Negotiation and Leadership</ExtLink>,
            '$5,497 for three days',
            'In person, Cambridge',
            'For leaders in general, not only sales',
          ],
          [<ExtLink key="r" href={SRC.rain}>RAIN Group, Sales Negotiation</ExtLink>, 'Quote', 'Modules, mixed to order', 'A simulation, plus AI practice'],
          [
            'Scotwork, Advancing Negotiation Skills',
            'Quote',
            'Three days, or four virtual',
            <span key="s">
              80% live practice, by its own account, reported by <ExtLink href={SRC.quotain}>Quotain (October 2026)</ExtLink>
            </span>,
          ],
        ]}
      />
      <p>
        Ask every provider the question in the last column, in minutes: how long will each of my reps spend negotiating out loud,
        and who tells them what they did? Then ask what happens in week three. If you are comparing software, our sister site has
        a separate review of{' '}
        <ExtLink href={SRC.sister}>AI negotiation training tools</ExtLink>.
      </p>
    </Section>
  )
}

export function PlanSection() {
  return (
    <Section id="plan" title="A five-week sales negotiation training plan">
      <p>
        Fifteen minutes a week per rep, one behavior at a time, with a partner playing a trained buyer. Start by writing down
        three numbers for the last five deals each rep closed: list price, final price, and what came back in return. For most
        teams the third column is nearly empty, and that is the number to move.
      </p>
      <DataTable
        columns={['Week', 'Behavior', 'Drill', 'Pass mark']}
        rows={[
          [
            '1',
            'Plan a range',
            'One page for a live deal: target, limit, walk-away, and five options for each of three issues',
            'Says target and limit without looking, and does not say them to the buyer',
          ],
          [
            '2',
            'Ask first',
            'Buyer opens with “you’re 20% too expensive”. No numbers for two minutes',
            'Two questions before any figure. None of the banned words',
          ],
          ['3', 'Trade', 'Ten requests in ten minutes, each answered with “If you…”', 'Ten out of ten'],
          [
            '4',
            'Stop, then step',
            'Ten prices and ten silences. Then three concessions against five pushes',
            'Nothing said after the number. Every step smaller',
          ],
          [
            '5',
            'All of it',
            'Twenty minutes with a buyer using the handbook, on the last day of the quarter',
            'A return for every concession, and a summary the buyer agrees with',
          ],
          ['8 weeks later', 'Real deals', 'The same three numbers, on the next five deals', 'The third column is no longer empty'],
        ]}
      />
      <p>
        Managers have to keep their side of this. If a rep holds the price on Tuesday and their manager approves 15% on
        Thursday to make the month, the team has learned which of you to wait for. Agree the limit in week one, and make
        exceptions trade for something too. For the follow-up after week five, use the schedule in{' '}
        <Link href="/blog/why-sales-training-fails" className={LINK}>
          why sales training fails
        </Link>
        .
      </p>
    </Section>
  )
}

export function PracticeToolsSection() {
  return (
    <Section id="practice-tools" title="Who plays the buyer?">
      <Disclosure />
      <p>
        The best partner is someone from your own purchasing team. They know the tactics and enjoy using them. Invite one to week
        five. For weeks one to four you need somebody who will ask for ten discounts in a row without smiling, and colleagues
        find that hard.
      </p>
      <p>
        That is a reasonable job for <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink>. You give the AI buyer a budget, a quarter-end
        hint and the handbook above, and put your pass marks in the rubric. Reps practice by voice and get a score. In December
        2026 it starts with 25 free minutes, Starter is $20 a month for 150 minutes, and Business is $299 a month for 15 seats.
        It will not know your real margins unless you tell it, and it cannot stop a manager from approving the discount.
      </p>
    </Section>
  )
}
