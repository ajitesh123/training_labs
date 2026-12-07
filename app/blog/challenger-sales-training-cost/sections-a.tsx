import Link from 'next/link'
import { AnimatedBars, Figure } from '@/components/blog/figures'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { QuoteDrivers } from './figures-quote'

// ------------------------------------------------------------------------------
// what is published, what drives a quote, comparables
// ------------------------------------------------------------------------------
export function PublishedSection() {
  return (
    <Section id="published" title="What Challenger publishes, and what it does not">
      <p>
        Challenger sells three kinds of training, according to its{' '}
        <ExtLink href={SRC.chTraining}>training page</ExtLink>: instructor-led workshops “configured to your business”,
        on-demand eLearning on the Challenger Activation platform, and hybrid sequences that mix virtual sessions,
        deal-based exercises and coaching. The{' '}
        <ExtLink href={SRC.chCourses}>courses page</ExtLink> lists the online library: Challenger Selling Foundations,
        Coaching Foundations, Marketing Foundations, Activating Your Customer Mobilizer, Customer Understanding and
        Negotiations, plus the TEMPO sales process and coaching playbooks. None of them shows a price. Each ends in “get a
        demo” or “book a meeting”, which is what the hero above records.
      </p>
      <DataTable
        columns={['What you can buy', 'Published price', 'How it is sold']}
        rows={[
          ['Selling, Coaching and Marketing Foundations', 'Not published', 'Online courses inside the Activation platform; quoted'],
          ['Challenger Activation platform', 'Not published', 'Course library, diagnostics, AI tools and CRM apps; licensed by scope'],
          ['Instructor-led and hybrid programs', 'Not published', 'Configured per engagement; Level Up workshops on top'],
          ['Certified trainer license', 'Not published', 'Paid; valid only inside the buying organization'],
          ['The Challenger Sale (book)', '$34 hardcover list', 'Retail'],
        ]}
        note="Challenger pages read December 7, 2026. Book price and quote-only status as verified by TrainingCost.com, September 2026. Certified trainer terms from Challenger’s badges on Credly."
      />
      <p>
        <ExtLink href={SRC.tcChallenger}>TrainingCost.com</ExtLink>, which checked the same pages in September 2026, reaches
        the same conclusion and adds a useful warning: any per-seat Challenger figure you find online is a third-party
        guess, because there is no list to check it against. We have left every such figure out of this guide.
      </p>
      <p>
        Two details matter before you ask for a quote. First, certification is sold to companies, not people. Challenger’s{' '}
        <ExtLink href={SRC.credly}>certified trainer badges</ExtLink> say a trainer may deliver the workshop only inside
        the organization that bought the license, and the license cannot be transferred. Second, the seller has changed.
        The book came out of research at CEB in 2011; Gartner bought CEB in 2017 and sold the training business in 2018,
        and <ExtLink href={SRC.bestTraining}>Richardson Sales Performance acquired Challenger in September 2024</ExtLink>.
        Both brands still operate, so ask who will deliver your sessions and whose contract you will sign.
      </p>
    </Section>
  )
}

export function QuoteDriversSection() {
  return (
    <Section id="quote-drivers" title="What drives a Challenger quote?">
      <p>
        Four choices set the price, and you control all of them before the first call. TrainingCost.com lists them as
        delivery format, customization, learner volume and scope, and names customization and volume as the two that move
        a quote most. Set them below to see which way each one pushes the per-seat price.
      </p>
      <QuoteDrivers />
      <p>
        The cheapest shape is off-the-shelf online Foundations courses for a large group. The most expensive is a small
        team trained in person on content rebuilt around your deals, with coaching and a platform license on top. Most
        companies want something in between, and the trap is buying the top shape by default. A team that has never read
        the book does not need tailored insight workshops in month one.
      </p>
      <p>
        Ask for the quote broken down the way TrainingCost suggests: cost per participant per delivery day, with the
        Activation license and any reinforcement priced as separate lines. That turns a single number into something you
        can compare with the programs below.
      </p>
    </Section>
  )
}

export function ComparablesSection() {
  return (
    <Section id="comparables" title="Published prices to hold a Challenger quote against">
      <p>
        No methodology vendor is a perfect substitute for another, but several publish prices, and they give a quote
        something to be measured against.
      </p>
      <Figure
        title="What comparable sales training publishes, per person"
        caption="List prices for one learner. Dale Carnegie is shown at the low end of its $2,095 to $2,995 seat range. These are different methods, not Challenger prices."
        source="MEDDIC Academy pricing page, December 2026; Durham Lane, September 2026; TrainingCost.com, December 2026."
      >
        <AnimatedBars
          format="usd"
          items={[
            { label: 'The Challenger Sale, hardcover', value: 34, highlight: true, note: 'Only Challenger price' },
            { label: 'MEDDIC Academy, Full MEDDPICC', value: 297 },
            { label: 'MEDDIC Academy, Advanced', value: 597 },
            { label: 'Winning by Design, open course', value: 1500 },
            { label: 'Dale Carnegie, relationship selling seat', value: 2095 },
            { label: 'MEDDIC Academy, Certified Trainer', value: 3970 },
          ]}
        />
      </Figure>
      <DataTable
        columns={['Program', 'Published price', 'Includes']}
        rows={[
          [<ExtLink key="m" href={SRC.meddic}>MEDDIC Academy</ExtLink>, '$297 Full, $597 Advanced, $1,173 Managers, $3,970 Trainer', 'Self-paced courses with certification; $97 a year to renew after year one (Durham Lane)'],
          [<ExtLink key="w" href={SRC.durhamLane}>Winning by Design</ExtLink>, '$1,500 a person; $30,000 private for 8+', 'Live online role play and breakouts, certificate on completion'],
          [<ExtLink key="d" href={SRC.tcHub}>Dale Carnegie</ExtLink>, '$2,095 to $2,995 a seat', 'Winning with Relationship Selling, US scheduled classes'],
          ['Sandler', 'Quote only, by local office', 'Some offices list boot camp seats; see our Sandler guide'],
        ]}
      />
      <p>
        Sandler is the other big quote-only name, with a structural reason: its local franchise offices set their own
        prices. Our{' '}
        <Link href="/blog/sandler-sales-training-cost" className={LINK}>
          Sandler sales training cost guide
        </Link>{' '}
        collects the seat prices those offices do list. For certifications you can buy as an individual, see our
        comparison of{' '}
        <Link href="/blog/sales-certification-programs" className={LINK}>
          sales certification programs
        </Link>
        , sorted by what you have to do to pass.
      </p>
    </Section>
  )
}
