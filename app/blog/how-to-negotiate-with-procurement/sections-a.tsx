import Link from 'next/link'
import { AnimatedBars, Figure } from '@/components/blog/figures'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { SavingsBaseline } from './figures-savings'
import { TradeGrid } from './figures-trades'

// ------------------------------------------------------------------------------
// what procurement is measured on, how the saving is counted, preparation, trades
// ------------------------------------------------------------------------------
export function MeasuredSection() {
  return (
    <Section id="measured" title="What is procurement measured on?">
      <p>
        Procurement is not there to hurt your deal. It is there to hit a number. In Deloitte’s{' '}
        <ExtLink href={SRC.deloitte}>2025 Global CPO Survey</ExtLink> of more than 260 chief procurement officers, 72% named
        improving margins through cost reduction as a top enterprise priority, just ahead of operational efficiency and digital
        transformation.
      </p>
      <Figure
        title="Top enterprise priorities named by chief procurement officers, 2025"
        caption="Share of CPOs naming each as a top enterprise priority. Respondents could name several, so the bars do not add to 100%."
        source="Deloitte, 2025 Global Chief Procurement Officer Survey (more than 260 CPOs), as summarized by Deloitte in 2025."
      >
        <AnimatedBars
          format="pct"
          max={100}
          items={[
            { label: 'Improving margins via cost reduction', value: 72, highlight: true },
            { label: 'Driving operational efficiency', value: 68 },
            { label: 'Digital transformation and GenAI', value: 67 },
            { label: 'Expanding organically', value: 64 },
            { label: 'Enhancing risk management', value: 63 },
          ]}
        />
      </Figure>
      <p>
        The yearly target behind that priority is usually modest. McKinsey’s{' '}
        <ExtLink href={SRC.mckinsey}>June 2025 analysis of procurement transformations</ExtLink> describes a business-as-usual
        savings target of 3 to 5% a year, against 15 to 30% over two years in a full transformation. Your deal is one line in
        that target. A buyer who must show 4% across a category rarely needs the 15% they open with. They need a saving they
        can report, and a reason for the file.
      </p>
      <p>
        The person across the table is also getting better at this. In the{' '}
        <ExtLink href={SRC.deloitteSurvey}>full Deloitte report</ExtLink>, 51% of CPOs said negotiation training was planned
        for their teams in the next twelve months. Price is also not the only thing on the buyer’s list. Piscari’s{' '}
        <ExtLink href={SRC.piscari}>guide, written from the buyer’s side</ExtLink>, lists what procurement thinks about before
        the call: where the savings come from, service credits, termination clauses, contract length, payment terms, who owns
        the IP and how you will prove the return. Expect questions on all of them.
      </p>
    </Section>
  )
}

export function BaselineSection() {
  return (
    <Section id="baseline" title="Ask how the saving will be counted">
      <p>
        A saving is always measured against something, and the something decides how much room you need. VendorFinder’s{' '}
        <ExtLink href={SRC.vendorfinder}>guide to verifying procurement savings (December 2026)</ExtLink> lists the usual
        baselines: the price paid last time, the budget, the average of compliant bids and a market benchmark. It warns that a
        supplier’s first offer is a weak baseline because it can be inflated. Some teams use it anyway. In a{' '}
        <ExtLink href={SRC.naspo}>NASPO paper on procurement measures (June 2025)</ExtLink>, Minnesota’s Office of State
        Procurement reports negotiated savings by comparing the original price with the negotiated price, item by item.
      </p>
      <SavingsBaseline />
      <p>
        So ask, early and plainly: “When this is approved, how will the saving be measured, and against what?” The weak habit is
        to guess, pad the first quote by 20% and hope. If the buyer measures against the average of other bids, that padding
        makes you look expensive in the evaluation and earns no credit later. The stronger habit is to know the rule, then plan
        the first number around it.
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Against your first quote:</strong> leave room for one planned concession, and attach a condition to it.
        </li>
        <li>
          <strong>Against other bids or a benchmark:</strong> price close to where you will land and defend the difference in scope.
        </li>
        <li>
          <strong>Against the budget:</strong> ask whether the budget can move before you cut, and offer a first phase that fits it.
        </li>
        <li>
          <strong>Against last year’s price:</strong> no discount turns an increase into a saving, so make the case on total cost.
        </li>
      </ul>
      <p>
        Ask about the kind of saving too. VendorFinder notes that finance usually treats only cost reduction as budget savings,
        and that cost avoidance and other benefits, such as better payment terms, should be reported separately. That changes
        which of your concessions actually help the buyer, as the trade list below shows.
      </p>
    </Section>
  )
}

export function BeforeSection() {
  return (
    <Section id="before" title="What to settle before procurement joins the deal">
      <p>
        Much of the negotiation is decided before the first call with procurement. When the business buyer has chosen you and
        can say why, procurement is setting terms with a preferred supplier. When they have not, procurement is running a
        contest, and price is the easiest way to decide it.
      </p>
      <DataTable
        columns={['Have this before the call', 'Why it matters', 'Where it comes from']}
        rows={[
          ['The business buyer’s reason for choosing you, in writing', 'Procurement will ask why you and not the cheaper option', 'Your champion, in a short email or the evaluation notes'],
          ['Who signs, and what procurement needs from you', 'No surprises in the last week of the quarter', 'Your champion first, then procurement'],
          ['Your first number, your target and your walk-away', 'Never work out the floor on a live call', 'Your manager or deal desk, agreed in advance'],
          ['A ranked trade list', 'Every request gets an answer with a condition', 'You, using the list in the next section'],
          ['The paperwork pack', 'Slow forms give procurement a reason to wait', 'Insurance certificate, security answers, tax and bank forms'],
          ['A date that matters to the buyer', 'Gives you a deadline to trade, not only theirs', 'The go-live date in the business case'],
        ]}
        note="The paperwork row is the one most often left to the end. It is also the one procurement can use to slow a deal without saying no."
      />
      <p>
        The first two rows are discovery work. If you qualify deals with MEDDIC, they are the paper process and the economic
        buyer, and our{' '}
        <Link href="/blog/meddic-discovery-questions" className={LINK}>
          MEDDIC discovery questions
        </Link>{' '}
        guide has the questions that get them answered before procurement arrives.
      </p>
    </Section>
  )
}

export function TradesSection() {
  return (
    <Section id="trades" title="Trade, never give: build the list before the call">
      <p>
        The rule nearly every guide repeats is give and get: no concession without something back. The{' '}
        <ExtLink href={SRC.bbc}>Business Builders Club guide (December 2026)</ExtLink> puts it well: every unconditional
        discount teaches procurement that asking again works. The harder part is knowing, before the call, which gives are
        cheap for you and which ones the buyer can actually count.
      </p>
      <TradeGrid />
      <p>
        Two patterns show up. First, the give that procurement can report most easily, a price cut, is usually the most
        expensive one for you. Attach your biggest asks to it: a longer term, a committed volume or a signature date. Second,
        the cheap gives, such as training and a phased start, usually do not count as savings. They help the business buyer
        and close a last small gap, but they do not replace the number procurement has to show.
      </p>
      <p>
        Here is the difference on a real call. A weak rep offers free training to avoid a discount, and procurement still asks
        for 10% because training is not a saving. A stronger rep agrees a conditional 6% for a two-year term, then uses the
        training days to win a reference call after launch. Both spent something. Only one got anything back.
      </p>
      <p>
        One more habit: never split the difference. Meeting halfway feels fair, but it gives away half the gap for nothing.
        For drills on smaller steps and holding a silence, see our guide to{' '}
        <Link href="/blog/negotiation-training-for-sales" className={LINK}>
          negotiation training for sales
        </Link>
        , which also reads four public procurement manuals line by line.
      </p>
    </Section>
  )
}
