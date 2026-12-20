import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { ISSUES, LINK, SRC } from './content'
import { OfferCalculator } from './figures-offer'
import { ExercisePicker } from './figures-picker'

// ------------------------------------------------------------------------------
// picking, exercise 1, exercise 2, exercises 3 to 6
// ------------------------------------------------------------------------------
export function PickSection() {
  return (
    <Section id="pick" title="How do you pick a negotiation exercise for your class?">
      <p>
        Two things decide it: how old your students are and how many minutes you have. A single-issue sale works with twelve-year-olds in
        25 minutes. A four-party budget fight needs older students and most of a 50-minute period. Set both below to see which of the six fit.
      </p>
      <ExercisePicker />
      <p>
        Start every new group with exercise 1, whatever their age. It is short, the math is simple, and the results board shows the first
        lesson within a minute: pairs holding identical sheets land far apart. Then move to exercise 2 for trading across issues, and to 3
        or 4 when you want more than two people at the table.
      </p>
    </Section>
  )
}

export function BikeSection() {
  return (
    <Section id="bike" title="Exercise 1: the bike sale (one issue, 25 minutes)">
      <p>
        The setup is in the figure at the top of this page. Each student gets one card. There are two rules: never show your card, and never
        state a fact that is not on it. Numbers can stay private. Inventing facts cannot.
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Seller’s card.</strong> “You’re selling your road bike. You paid $400 two years ago. You move to another city next week and
          can’t take it. A neighbor offered $140 cash, so any lower price is worse than saying yes to the neighbor. You’d like $250.”
        </li>
        <li>
          <strong>Buyer’s card.</strong> “You need a bike for a new commute that starts Monday. A similar new bike costs $260. You’ve saved
          $210 and can’t go over it. You’d like to pay about $150.”
        </li>
      </ul>
      <p>
        Any price from $140 to $210 is better for both students than no deal. That range is the bargaining zone, the seller’s $140 is a
        reservation price, and the neighbor’s offer is the seller’s BATNA, the best alternative to a negotiated agreement. These are the same
        three ideas that introductory exercises like{' '}
        <ExtLink href={SRC.drrc}>Kellogg’s Coffee Contract</ExtLink> are built to teach.
      </p>
      <p>
        <strong>Pass mark:</strong> before talking, each student writes a walk-away number and a first offer; every offer comes with a
        reason; no deal outside your own limit. <strong>Debrief:</strong> who opened, and how far did the final price move from that opening?
        Which reasons moved the other side? And for any pair with no deal: given the zone, was walking away a mistake?
      </p>
    </Section>
  )
}

export function JobOfferSection() {
  return (
    <Section id="job-offer" title="Exercise 2: the summer job offer (four issues, 45 minutes)">
      <p>
        A café manager is hiring a student for the summer. They must agree on four terms: hourly pay, weekend shifts, start date, and a paid
        barista course. Each side gets a sheet with points for every option and a short reason. The candidate’s family runs a stall at the
        weekend market, so weekends matter most to them. The manager’s summer rush starts June 1, so the start date matters most to the
        manager. Neither sheet says what the other side values.
      </p>
      <OfferCalculator />
      <p>
        The structure teaches three lessons at once. Pay is a pure split: every point one side gains, the other loses. Weekends and the start
        date can be traded, because each side cares far more about one of them. The barista course is the trap. Both sides want it, but
        students often assume the other side is against it and give it up as a concession. Leigh Thompson and Dennis Hrebec named this a
        lose-lose agreement in a <ExtLink href={SRC.thompsonHrebec}>1996 review of 32 experiments</ExtLink>; across more than 5,000
        participants it happened about one time in five, per <ExtLink href={SRC.thompsonLucas}>Thompson and Lucas’s 2014 summary</ExtLink>.
      </p>
      <DataTable
        columns={['Issue', 'Option', 'Candidate points', 'Manager points']}
        rows={ISSUES.flatMap((issue) => issue.options.map((o) => [issue.label, o.label, String(o.cand), String(o.mgr)]))}
        note="Print the candidate column on one sheet and the manager column on the other. The best possible joint total is 240; a split-the-difference deal scores about 145."
      />
      <p>
        <strong>Pass mark:</strong> the pair writes all four terms down, reaches at least 200 joint points, and each student can name the
        issue the other side cared about most.
      </p>
    </Section>
  )
}

export function FourMoreSection() {
  return (
    <Section id="four-more" title="Exercises 3 to 6: a group dispute, a coalition, a bet and a phone call">
      <p>
        <strong>3. The group project reset (three players, 30 minutes, high school and up).</strong> Ava has written most of the report and
        wants her name first; secretly, she needs a B in this class to keep a scholarship. Ben has missed two meetings; secretly, his grocery
        shifts change every Sunday, so evenings are hard but mornings are free. Chen keeps changing the plan; secretly, the teacher told him
        the topic is too broad, and he has not said so. <em>Task:</em> a written plan of who does what by when. <em>Pass mark:</em> each
        student names one reason behind their position before proposing anything, and every task has a name and a date.
      </p>
      <p>
        <strong>4. The club budget (four players, 45 minutes, college).</strong> Student council has $1,200 for four clubs. Robotics asks for
        $600 (its competition fee needs at least $400), theater for $500 (at least $300 for costumes), debate for $300 (at least $200 for
        travel), and the environment club for $400 (at least $150 for saplings). Requests add up to $1,800 and minimums to $1,050. Any plan
        needs three of four votes. <em>Pass mark:</em> a final split plus one sentence naming the rule behind it, such as equal shares, need,
        or members served.
      </p>
      <p>
        <strong>5. The lease renewal (two players, 40 minutes, college, law or MBA).</strong> The landlord wants to raise rent from $1,500 to
        $1,650 a month because a new train station opens nearby next year. The tenant thinks the station will be late again, as it has been
        twice, and offers $1,550. Secretly, the landlord would take $1,575 for a two-year lease, and the tenant could pay $1,600 if the station
        really opens. The best deals are a bet: $1,550 now, rising the month the station opens. <em>Pass mark:</em> the pair discusses at
        least one if-then term.
      </p>
      <p>
        <strong>6. The late fee call (two players, 15 minutes, middle school and up).</strong> A caller asks a gym to waive a $35 late fee,
        their first in three years. The rep can waive one fee a year when given a reason, and is told to offer autopay. <em>Pass mark:</em>{' '}
        the caller states the facts in two sentences, asks for something specific, and accepts or counters the autopay offer. It suits
        phone-shy students; our{' '}
        <Link href="/blog/role-play-exercises-for-students" className={LINK}>
          role play exercises for students
        </Link>{' '}
        include more short calls like it.
      </p>
    </Section>
  )
}
