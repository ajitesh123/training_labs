import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { SRC } from './content'
import { PricePerHourFigure, SeatReceiptFigure } from './figures-seats'

const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// ------------------------------------------------------------------------------
// why there is no price, every listed price, price per live hour
// ------------------------------------------------------------------------------
export function WhyNoPriceSection() {
  return (
    <Section id="why-no-price" title="Why doesn’t Sandler publish a price?">
      <p>
        Because there is no single Sandler price to publish. Sandler sells through franchise offices,
        and each office is a small, locally owned business that sets its own fees. Sandler’s own help
        center says it plainly in a note to franchisees about certification: franchisees “can charge
        what they want.” A buyer in Kansas and a buyer in Oregon are not shopping from the same list.
      </p>
      <p>
        That also explains the large numbers you see next to the Sandler name. Sandler’s{' '}
        <ExtLink href={SRC.sandlerFaq}>franchise FAQ</ExtLink>, read in December 2026, lists a $65,000
        initial franchise fee, an estimated $83,500 to $108,250 to open, and an 8% royalty on gross
        revenue. A <ExtLink href={SRC.fdd}>summary of the 2025 Franchise Disclosure Document</ExtLink>{' '}
        lists a $59,000 fee, $77,500 to $102,250 in total and 138 outlets. The two sources disagree on the
        fee, so a future franchisee should read the current FDD. For a sales team, neither number matters.
        It is what an office owner pays Sandler, not what you pay the office.
      </p>
      <p>
        <ExtLink href={SRC.trainingCost}>TrainingCost.com</ExtLink> checked six Sandler pages in September
        2026 and found no price on any of them, which matches what we saw. The prices below come from the
        places offices do publish them: chamber of commerce event listings, ticketing pages, partner
        stores and franchise disclosure documents.
      </p>
    </Section>
  )
}

export function ListedPricesSection() {
  return (
    <Section id="listed-prices" title="Every Sandler price we could find, 2025 to 2026">
      <p>
        Each row is one office or one buyer, with the date of the session or listing. None is a national
        rate, and several listings have since closed. Treat them as anchors for a negotiation, not as
        the number your office will quote.
      </p>
      <DataTable
        columns={['What it buys', 'Price', 'Where and when', 'Source']}
        rows={[
          ['Two-day boot camp', '$2,250 per person ($1,950 for Oregon manufacturers)', 'Bend, Oregon, Dec 3 to 4, 2026', <ExtLink key="b" href={SRC.bend}>OMEP</ExtLink>],
          ['Two-day boot camp', '$2,495 per person', 'Irvine, California, May 20 to 21, 2026', <ExtLink key="i" href={SRC.irvine2026}>Chamber listing</ExtLink>],
          ['Two-day boot camp', '$2,495 per person, materials included', 'Irvine, April 23 to 24, 2025', <ExtLink key="i5" href={SRC.irvine2025}>Greater Irvine Chamber</ExtLink>],
          ['Two-day boot camp', '$2,899 per person; 25% off at 4+ seats', 'Overland Park, Kansas, June 1 to 2, 2026', <ExtLink key="o6" href={SRC.overlandJun}>Ticketbud</ExtLink>],
          ['Two-day boot camp', '$2,999 per person; 25% off at 4+ seats', 'Overland Park, Oct 5 to 6, 2026', <ExtLink key="o10" href={SRC.overlandOct}>Ticketbud</ExtLink>],
          ['Sandler Foundations, 10 one-hour live lessons', '$2,625 per person', 'Remodelers Advantage partner store, Nov 2026', <ExtLink key="f" href={SRC.foundations}>Store page</ExtLink>],
          ['Boot camp plus at least 11 months of reinforcement', '$0 to $550 per month (franchisor pays to month 11)', 'Focus CFO 2025 FDD, Item 6', <ExtLink key="fc" href={SRC.focusCfo}>FDD extract</ExtLink>],
          ['Community with weekly coaching clinics', '$100 per month', 'Sandler Miami, Nov 2026', <ExtLink key="m" href={SRC.miami}>Offer page</ExtLink>],
          ['Up-front contract builder tool', '$50', 'Sandler Miami, Nov 2026', <ExtLink key="m2" href={SRC.miami}>Offer page</ExtLink>],
          ['Team training and coaching projects', '$8,000 to $50,000 CAD; $200 to $300 an hour', 'Sandler Markham, Ontario, client reviews', <ExtLink key="mk" href={SRC.markham}>Clutch profile</ExtLink>],
        ]}
        note="Overland Park’s listings say “no refunds” and issue class credits instead. Bend’s price includes five weekly follow-on sessions; Irvine’s and Overland Park’s listings do not mention any."
      />
      <p>
        Two things stand out. First, the boot camp is a fairly tight market: three offices, four listings
        in 2026, all between $1,950 and $2,999. Second, the seat price hides very different contents. Pick
        a listing below and watch what it buys.
      </p>
      <SeatReceiptFigure />
      <p>
        The Overland Park seat costs the most, but it is the only one that bundles a one-year license to
        Sandler Online, the company’s library of courses, and two behavioral assessments. Bend’s seat is
        the cheapest and the only one that keeps teaching after day two. Irvine sells the two days and
        lunch. Christoph Olivier’s{' '}
        <ExtLink href={SRC.olivier}>Sandler review (updated November 2026)</ExtLink> collected older
        anchors, including a $1,995 chamber-member rate in Irvine in 2024, and gives the same advice we
        would: ask every office for an itemized price per day and per month.
      </p>
    </Section>
  )
}

export function PerHourSection() {
  return (
    <Section id="per-hour" title="Price per seat vs price per live hour">
      <p>
        A fairer way to compare is to divide each price by the hours of live teaching it buys. The
        classroom days are similar: two days of roughly seven or eight hours. What changes the picture is
        anything that keeps going after the room empties.
      </p>
      <PricePerHourFigure />
      <p>
        By seat, Bend is 25% cheaper than Overland Park. Per live hour, counting its five 90-minute
        follow-on sessions, Bend works out to about $96 against about $214, less than half. The
        Foundations course flips the other way: it is cheaper than the Overland Park seat but, at ten
        one-hour lessons, the most expensive per hour. That is not a reason to skip it. Weekly lessons are
        spaced practice, which is exactly what Sandler argues for, and that has value an hourly rate does
        not capture.
      </p>
      <p>
        The broader lesson applies to every program, not just Sandler. In our guide to{' '}
        <Link href="/blog/how-much-does-sales-training-cost" className={LINK}>
          sales training cost
        </Link>
        , the same pattern held: the price tag tells you the unit, not the value. Ask how many hours of
        live practice each rep gets and when they happen.
      </p>
    </Section>
  )
}
