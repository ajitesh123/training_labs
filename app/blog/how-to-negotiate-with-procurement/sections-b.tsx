import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { PaymentTermsCalc } from './figures-savings'
import { TacticReplies } from './figures-trades'

// ------------------------------------------------------------------------------
// payment terms, the eight lines, renewals, practice
// ------------------------------------------------------------------------------
export function PaymentTermsSection() {
  return (
    <Section id="payment-terms" title="Payment terms are price">
      <p>
        Longer payment terms are the concession reps give most casually, because they never show on the price line. They
        should. In the{' '}
        <ExtLink href={SRC.atradius}>Atradius Payment Practices Barometer for the US (2025)</ExtLink>, a survey of 240
        companies, average B2B payment terms were 45 days from invoicing, and overdue invoices affected 43% of credit-based
        B2B sales. A buyer who asks for net 90 is asking for twice the average, from a market where many invoices already
        arrive late.
      </p>
      <PaymentTermsCalc />
      <p>
        At the default inputs, net 90 instead of net 30 on a $120,000 contract costs you about $1,578 a year at an 8% cost
        of capital. That is the same as a 1.3% discount, given away with the words “sure, that’s fine.” Say the number out
        loud instead: “Net 90 costs us about 1.3% of the contract.” A policy becomes a price, and a price can be traded for
        a purchase order by a date or for annual billing.
      </p>
      <p>
        Two questions help here. Ask whether net 90 is set by the buyer’s finance system or is a starting position, since many
        companies have exceptions for annual or upfront billing. And remember the trade has value on their side too: VendorFinder
        lists improved payment terms among the benefits procurement can report, so a move from net 30 to net 60 is a real give
        that deserves something back.
      </p>
    </Section>
  )
}

export function RepliesSection() {
  return (
    <Section id="replies" title="What procurement says, and what to say back">
      <p>
        Most procurement calls are built from the same handful of lines. They are not tricks. Each one is a fair test of
        whether your price has room, and each has a reply that keeps the conversation moving without moving your number for
        free.
      </p>
      <TacticReplies />
      <p>
        Look at what the strong replies share. None of them says a flat no. Each one names a condition (“if you sign for two
        years”), changes the scope (“we can start with the first site”) or asks a question that shows what is real. The weak
        replies all move without asking for anything, which is why the next request arrives a day later.
      </p>
      <p>
        Two lines need special care. When procurement goes quiet after your offer, do not answer the silence with a lower
        number. Go to your champion and find out what is holding it up. And when procurement sets a deadline, check it with the
        business buyer before you treat it as real. A go-live date the business cares about is a deadline you can trade too.
        For the general method behind these replies, our guide to{' '}
        <Link href="/blog/objection-handling-techniques" className={LINK}>
          objection handling techniques
        </Link>{' '}
        breaks down acknowledging, asking and answering the real concern.
      </p>
    </Section>
  )
}

export function RenewalsSection() {
  return (
    <Section id="renewals" title="How to negotiate a renewal or a price increase with procurement">
      <p>
        Renewals are where procurement is spending its attention. In the{' '}
        <ExtLink href={SRC.deloitteSurvey}>Deloitte report</ExtLink>, renegotiating with existing suppliers tied for the top
        strategy CPOs expected to deliver value in 2025 (41%), partly to hold off inflationary price increases. If your renewal
        carries an increase, it lands straight on someone’s savings target.
      </p>
      <p>
        Use the baseline idea. On a renewal, the baseline is the price paid last year, so an increase is never a saving. But an
        increase smaller than the one you announced can be counted as cost avoidance, which VendorFinder describes as preventing
        an increase that would otherwise have happened. That gives you something to trade:
      </p>
      <blockquote className="border-l-4 border-ink bg-sheet px-4 py-3 font-semibold text-ink">
        “Our list price goes up 7% this year, for the reasons in the note we sent in January. On a two-year renewal signed
        before March, we can hold yours to 3%.”
      </blockquote>
      <p>
        The buyer can report four points of avoided increase. You keep three points and gain a second year. The weak version is
        common: the renewal invoice arrives with 7% on it and no warning, procurement objects, and the whole increase is given
        back to save the account. Announce increases early and in writing, with the reason, and keep part of each one as a trade.
      </p>
      <p>
        Bring usage to the call as well. If use grew over the year, show it before you show the price. If it fell, expect a
        conversation about the number of seats or sites before any talk about rate, and be ready with a smaller renewal that
        still covers the people who use it.
      </p>
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice" title="How to practice before the real call">
      <p>
        Knowing the replies and saying them calmly to a buyer who answers “that’s still not good enough” are different
        skills. The second one only comes from saying the lines out loud. Three drills cover most of it:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>The trade sentence.</strong> Say “If you…, I can…” ten times, using a different item from your trade list each
          time, until the condition comes before the concession without thinking.
        </li>
        <li>
          <strong>The eight lines.</strong> Have a colleague play procurement and use the lines above in a random order. Score
          each reply with one question: did you ask for something back?
        </li>
        <li>
          <strong>The baseline question.</strong> Open every practice call by asking how the saving will be measured, then have
          your partner give a different baseline each time, and adjust your first number to the answer out loud.
        </li>
      </ol>
      <Disclosure />
      <p>
        If no colleague is free, an AI buyer is a reasonable stand-in. Tough Tongue AI, which publishes this site, has a public
        practice call, <ExtLink href={SRC.holdTheLine}>Hold the Line</ExtLink>, in which a procurement director whose team has
        already picked your service makes five demands, and you trade or hold each one in about eight minutes. Teams can build
        the same buyer from their own deal and their own trade list. On its{' '}
        <ExtLink href={SRC.ttai}>pricing page (December 2026)</ExtLink> there are 25 free minutes, and team plans start at $299
        a month for 15 seats.
      </p>
      <p>
        Whatever you practice with, practice the deal you actually have next. A rep who has said “net 60 if the PO is issued by
        the 20th” five times this week will say it on Thursday. A rep who read it once will say “sure, that’s fine.”
      </p>
    </Section>
  )
}
