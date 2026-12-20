import Link from 'next/link'
import { AnimatedBars, Figure } from '@/components/blog/figures'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { ResultsBoard } from './figures-board'
import { RunSheet } from './figures-runsheet'

// ------------------------------------------------------------------------------
// run sheet, debrief, where to find more, practice outside class
// ------------------------------------------------------------------------------
export function RunSheetSection() {
  return (
    <Section id="run-sheet" title="How to run a negotiation exercise in one class period">
      <p>
        Use the same shape every time, so students spend their attention on the negotiation rather than the instructions. For older
        students, add a preparation sheet: the <ExtLink href={SRC.landmark}>Landmark Cases mock negotiation guide</ExtLink> has each side
        write an ideal, a fallback and an unacceptable result for every point, which works well for exercises 2, 4 and 5.
      </p>
      <RunSheet />
      <p>
        Two practical notes. With an odd number of students, make one trio with two buyers negotiating as a team; it adds a useful wrinkle
        about agreeing with your own side. And for a second round, swap roles rather than partners, so each student feels the other sheet’s
        pressure.
      </p>
    </Section>
  )
}

export function DebriefSection() {
  return (
    <Section id="debrief" title="The debrief: post every result, then compare">
      <p>
        Put every pair’s result on the board before anyone explains anything. The spread does the first part of the teaching for you.
      </p>
      <ResultsBoard />
      <p>Then ask four questions, in this order:</p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>Why did pairs holding the same two sheets land this far apart?</li>
        <li>Top pair: how did you find out what the other side cared about?</li>
        <li>Who gave up the course? What did you think the other side wanted, and why?</li>
        <li>What will you say differently in the first two minutes next time?</li>
      </ol>
      <p>
        The research explains why the board matters. Left alone, students split the difference. In experiments by Jeffrey Loewenstein, Leigh
        Thompson and Dedre Gentner, published in <ExtLink href={SRC.loewenstein}>Psychonomic Bulletin and Review in 1999</ExtLink>, 15 of 16
        undergraduates who had just read two examples of better deals still finished a new negotiation with a compromise. What changed that
        was comparison. Management students who were asked to compare two short cases before a face-to-face negotiation used the strategy
        those cases showed about three times as often as students who read the same cases one at a time.
      </p>
      <Figure
        title="Pairs that used the strategy from two training cases, a week later"
        caption="Graduate management students, Experiment 2: 13 of 27 pairs who compared the cases, against 5 of 31 pairs who read them separately. The strategy was a contingent contract, the kind of bet in exercise 5."
        source="Loewenstein, Thompson and Gentner (1999), Analogical encoding facilitates knowledge transfer in negotiation, Psychonomic Bulletin and Review 6(4), 586 to 597, Table 3."
      >
        <AnimatedBars
          format="pct"
          max={100}
          items={[
            { label: 'Compared the two cases first', value: 48, highlight: true },
            { label: 'Read the same cases separately', value: 16 },
          ]}
        />
      </Figure>
      <p>
        So before exercise 2 or exercise 5, hand out two short cases that share one idea, two trades or two bets, and ask students to write
        what the cases have in common. It takes ten minutes, and it is the cheapest upgrade in this guide.
      </p>
    </Section>
  )
}

export function MoreExercisesSection() {
  return (
    <Section id="more-exercises" title="Where to find more negotiation exercises (free and paid)">
      <p>
        When you want polished simulations with teaching notes, two university centers sell most of the classics, and two free resources
        cover school classrooms. Prices were read on each site in December 2026.
      </p>
      <DataTable
        columns={['Source', 'What you get', 'Price']}
        rows={[
          [
            <ExtLink key="p" href={SRC.ponStore}>Harvard PON, Teaching Negotiation Resource Center</ExtLink>,
            'More than 200 role simulations with teacher’s packages, such as Parker-Gibson, Sally Soprano and Harborco',
            'Parker-Gibson: $3.50 per participant (educational soft copy), $5.50 hard copy; teacher’s package samples free',
          ],
          [
            <ExtLink key="k" href={SRC.drrc}>Kellogg DRRC</ExtLink>,
            'More than 200 exercises and cases in negotiation, dispute resolution, decision-making and teamwork, each with teaching notes',
            'Not listed on the DRRC page; ordered through TeachwithKellogg.com',
          ],
          [
            <ExtLink key="i" href={SRC.inp}>Harvard International Negotiation Program</ExtLink>,
            'Understanding Others through Negotiation, classroom exercises written by six undergraduates',
            'Free PDF',
          ],
          [
            <ExtLink key="l" href={SRC.landmark}>Landmark Cases</ExtLink>,
            'A step-by-step mock negotiation for social studies classes',
            'Free',
          ],
        ]}
        note="PON charges per participant, so a class of 30 running Parker-Gibson pays $105 in soft copies. Bulk discounts start at 100 copies."
      />
      <p>
        PON’s own <ExtLink href={SRC.ponBest}>list of bestselling exercises</ExtLink> (July 2026) is a good place to choose a paid one. For a
        law or MBA course, one paid simulation a term is worth it for the teaching notes alone. For a school or an introductory college
        class, the six exercises here and the free Harvard book will carry a whole unit.
      </p>
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice" title="How students can practice negotiation outside class">
      <Disclosure />
      <p>
        One class gives each student one or two rounds. That is enough to see the lesson and not enough to change a habit. Students can rerun
        the bike sale or the job offer with a friend, swapping roles each time, and keep their own results board in a notebook.
      </p>
      <p>
        AI roleplay tools can also play the other side. Tough Tongue AI lets a student negotiate a salary, a purchase or a lease by voice
        with an AI counterpart and get feedback afterwards; a teacher can build the counterpart from their own role sheet so it keeps to the
        secret numbers. Its <ExtLink href={SRC.ttai}>pricing page</ExtLink> listed 25 free minutes and a student price of $10 a month for the
        first year on the Starter plan in December 2026. For how the same skills carry into selling, see our guide to{' '}
        <Link href="/blog/negotiation-training-for-sales" className={LINK}>
          negotiation training for sales
        </Link>
        . Keep the class debrief either way: AI rounds are good for repetition, and the board is where students see the spread.
      </p>
    </Section>
  )
}
