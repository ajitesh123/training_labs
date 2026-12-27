import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { IdDateCheck } from './figures-id'
import { PolicyTranslator } from './figures-policy'
import { ShiftMap } from './figures-shift'

// ------------------------------------------------------------------------------
// organize by shift, the till pages, policies in spoken words, the ID check page
// ------------------------------------------------------------------------------
export function ByShiftSection() {
  return (
    <Section id="by-shift" title="How should you organize a retail training manual?">
      <p>
        By the shift. A topic list (store standards, product, selling, point of sale, loss prevention, safety) matches how trainers plan a
        course. It does not match how a new associate looks things up: with a customer at the counter, a no-receipt return in their hand
        and ten seconds to find the answer. Sort the pages in the order the day happens, and put the till pages where they are easiest to
        reach.
      </p>
      <ShiftMap />
      <p>Here is a full contents page for a store with one till area. Every page ends with a pass mark a supervisor checks by watching.</p>
      <DataTable
        columns={['Page', 'Who reads it', 'Pass mark (watched on shift)']}
        rows={[
          ['Start here', 'Everyone', 'Names the manager on duty, the first-aid kit and the exits'],
          ['Opening and the float', 'Openers', 'Float counted and signed without help'],
          ['Greeting and product cards', 'Floor', 'Finds any item asked for, or someone who can, within two minutes'],
          ['Sales, discounts and promotions', 'Till', 'Rings a three-item sale with one promotion correctly'],
          ['Refunds, exchanges and overrides', 'Till', 'No-receipt return by the policy, manager called at the right point'],
          ['ID check', 'Till', 'Asks for photo ID and reads the date on every under-30 tobacco sale'],
          ['Gift card scam check', 'Till', 'Says the line when two or more warning signs appear'],
          ['Suspected theft', 'Everyone', 'Names what to note and who to tell; never chases'],
          ['Safety and emergencies', 'Everyone', 'Walks the exit route and names the meeting point'],
          ['Cash-up and close', 'Closers', 'Cash-up inside tolerance, with a second signature'],
        ]}
        note="Example contents written for this post. Add pages for your own systems: online pickup, clienteling app, layaway."
      />
      <p>
        Each page uses the one-task, one-page format from our{' '}
        <Link href="/blog/hotel-staff-training-manual" className={LINK}>
          hotel staff training manual
        </Link>
        : when it applies, the steps, the words to say, the usual mistake and the pass mark. The retail version differs most at the till,
        which is where the rest of this guide spends its time.
      </p>
    </Section>
  )
}

export function TillSection() {
  return (
    <Section id="till" title="The till pages: refunds, overrides and returns">
      <p>
        The till is where policy meets a person who wants something. It is also where mistakes cost real money. The National Retail
        Federation and Happy Returns{' '}
        <ExtLink href={SRC.nrfReturns}>projected US returns at $849.9 billion for 2025</ExtLink>, 15.8% of sales, and retailers who track
        fraud estimated that 9% of all returns were fraudulent (October 2025).
      </p>
      <p>Every till page should answer four questions in this order:</p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>Can I do this alone?</strong> List the overrides by name: refunds over a set amount, no-receipt returns, price overrides,
          voids after payment, cash refunds.
        </li>
        <li>
          <strong>What do I say while I wait for the manager?</strong> Silence at a till can read as suspicion. One sentence that says what
          happens next and how long it takes fixes that.
        </li>
        <li>
          <strong>What is the mistake to watch for?</strong> Name one per page. For returns, a good one to name is refunding to the
          wrong tender, such as cash for a card purchase.
        </li>
        <li>
          <strong>What does a pass look like?</strong> Something a supervisor can watch: the right tender, the right approval, the right
          words.
        </li>
      </ol>
    </Section>
  )
}

export function PoliciesSection() {
  return (
    <Section id="policies" title="Write every policy in the words staff will say">
      <p>
        Most store policies are written for a dispute, not for a conversation. “Subject to manager approval” is accurate and impossible to
        say to a customer without sounding like a wall. A new associate either reads it out, which annoys people, or improvises, which
        makes promises the store does not keep. The fix is to write each policy twice: the handbook sentence, and the counter version a
        person can say in one breath.
      </p>
      <PolicyTranslator />
      <p>
        Test every counter version the same way. Have a new hire read it aloud to a supervisor playing an irritated customer. If they
        cannot get through it without looking down, it is too long. If the customer cannot repeat back what will happen next, it is too
        vague. Add the push-back line, because the first answer is rarely the last one.
      </p>
    </Section>
  )
}

export function IdCheckSection() {
  return (
    <Section id="id-check" title="The ID check page: write the rule as a date">
      <p>
        Federal law has set the minimum age for buying tobacco products, including e-cigarettes, at 21 since December 20, 2019. Under an{' '}
        <ExtLink href={SRC.fdaRule}>FDA final rule effective September 30, 2024</ExtLink>, retailers must check the photo ID of anyone
        under 30 who tries to buy cigarettes, smokeless tobacco or covered tobacco products; the age was 27 before. The{' '}
        <ExtLink href={SRC.fda}>FDA’s Tobacco 21 page</ExtLink> adds that there are no exceptions, and that it is hard to judge age from
        appearance alone.
      </p>
      <p>
        A new associate does not do age arithmetic well with a line behind the customer. So write the rule as a date. “Born on or before
        today’s date, 21 years ago” is something they can check against the card in two seconds. The FDA offers a free “This Is Our
        Watch” age verification calendar and an “FDA Age Calculator” app for this check.
      </p>
      <IdDateCheck />
      <p>
        Put the refusal line on the same page, word for word, and make the pass mark about the ask, not the result: the associate asked
        for ID on every sale that needed it. Alcohol follows state law, and other age-restricted products have their own rules, so give each
        its own line on the page rather than leaving it to memory.
      </p>
    </Section>
  )
}
