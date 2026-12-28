import Link from 'next/link'
import { AnimatedBars, Figure } from '@/components/blog/figures'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { AprCalculator } from './figures-numbers'
import { ProductPitch } from './figures-pitch'

// ------------------------------------------------------------------------------
// why now, the six lines, scripts by product, the loan APR
// ------------------------------------------------------------------------------
export function WhyNowSection() {
  return (
    <Section id="why-now" title="Why the usual pitch is now a risk">
      <p>
        Most Hindi pitch scripts online were written to get a yes. The ones that rank for this search, such as{' '}
        <ExtLink href={SRC.neodove}>NeoDove’s insurance telecalling scripts</ExtLink> and the{' '}
        <ExtLink href={SRC.academic}>five-step field sales lesson</ExtLink> on Academic Tutorials, are good at structure: greet,
        ask, present, handle the objection, close. What they rarely include is the sentence a regulator expects the customer to
        hear, and that sentence is where complaints start.
      </p>
      <p>
        The numbers show it. On IRDAI’s Bima Bharosa portal, grievances about unfair business practices, the category that
        holds mis-selling, rose from 23,335 in 2023-24 to 26,667 in 2024-25, and the government told Parliament the count
        reached 28,789 in 2025-26.
      </p>
      <Figure
        title="Insurance grievances about unfair business practices, including mis-selling"
        caption="Grievances registered on IRDAI’s Bima Bharosa portal under Unfair Business Practices. In 2024-25 they were 22.14% of all grievances against life insurers, up from 19.33% a year earlier."
        source="IRDAI Annual Report 2024-25, Table II.16; Rajya Sabha answers of 17 March 2026 (starred question 269) and 4 August 2026 (unstarred question 1821)."
      >
        <AnimatedBars
          format="int"
          items={[
            { label: '2022-23', value: 26109 },
            { label: '2023-24', value: 23335 },
            { label: '2024-25', value: 26667 },
            { label: '2025-26', value: 28789, highlight: true, note: 'Latest full year' },
          ]}
        />
      </Figure>
      <p>
        Banking is moving the same way. On 15 June 2026 the Reserve Bank of India issued its{' '}
        <ExtLink href={SRC.rbiPress}>Responsible Business Conduct amendments</ExtLink>, which take effect on 1 January 2027.
        They define <ExtLink href={SRC.rbiMisSell}>mis-selling</ExtLink> as a sale that does not suit the customer even with
        their consent, a sale on wrong, incomplete or misleading information, a sale without explicit consent, or a compulsory
        bundle. Where mis-selling is established, the bank refunds the full amount and compensates the loss. A pitch that gets a
        yes on false urgency can now cost more than the sale earned.
      </p>
    </Section>
  )
}

export function SixLinesSection() {
  return (
    <Section id="six-lines" title="How do you give a sales pitch in Hindi?">
      <p>
        In six lines, in the Hinglish your customer uses. Our guide to{' '}
        <Link href="/blog/sales-training-in-hindi" className={LINK}>
          sales training in Hindi
        </Link>{' '}
        explains why formal Hindi sounds like a recorded announcement on the phone and how to say amounts in lakh. This guide
        is about the pitch itself, for products where one missing sentence turns a sale into a complaint.
      </p>
      <DataTable
        columns={['Line', 'What it does', 'Example', 'Time']}
        rows={[
          ['1. Open', 'Your name, the company you represent, why you are calling, and a request for two minutes', '“Do minute baat ho sakti hai?”', '15 s'],
          ['2. Need', 'Two questions about the customer before any product', '“Ghar mein kaun aap par depend karta hai?”', '30 s'],
          ['3. Fit', 'One product, chosen from the answers, said plainly', '“Toh seedha term plan theek rahega.”', '20 s'],
          ['4. Cost', 'The price in rupees, the way the customer will pay it', '“Lagbhag ₹1,100 mahina.”', '15 s'],
          ['5. Must say', 'The one disclosure the regulator expects for this product', '“30 din ka free-look hai.”', '20 s'],
          ['6. Next step', 'A dated action the customer agrees to, not “sochke bataiye”', '“Kal shaam 6 baje?”', '20 s'],
        ]}
        note="Example lines written for this guide. Times add up to about two minutes before questions."
      />
      <p>
        The order matters more than the words. A weak pitch opens with the product (“Sir, humara naya plan hai, bahut accha
        return deta hai”) and spends a minute on features before the customer has said anything. A stronger one asks first, so
        line three can name the one product that fits and skip the other four. Line five is the line most scripts leave out.
        Put it in every script, word for word, so nobody has to remember it under pressure.
      </p>
    </Section>
  )
}

export function ScriptsSection() {
  return (
    <Section id="scripts" title="Sales pitch scripts in Hindi: insurance, loans and credit cards">
      <p>
        Here is the same six-line shape for the four products telecallers are most often asked to sell. Switch products and
        watch the fifth line. Everything else is ordinary good selling. The fifth line is what the rules require the customer
        to hear.
      </p>
      <ProductPitch />
      <p>
        <strong>Term insurance.</strong> Say “sirf protection” early, because a customer who expects money back at maturity will
        feel cheated later. Then say the free-look:{' '}
        <ExtLink href={SRC.irdaiRegs}>IRDAI’s 2024 regulations</ExtLink> give 30 days from receipt of the policy to return a life
        or individual health policy of a year or more, with a refund less a proportionate risk premium and any medical and
        stamp duty costs, and require insurers to tell policyholders about it.
      </p>
      <p>
        <strong>Health insurance.</strong> Ask about existing illnesses before you quote, and say the waiting period out loud.{' '}
        <ExtLink href={SRC.irdaiHealth}>IRDAI caps it at 36 months</ExtLink> for disclosed pre-existing diseases, and after 60
        continuous months of cover a claim cannot be contested for non-disclosure except for established fraud. Telling the
        customer to write everything on the form is the kindest line in the call.
      </p>
      <p>
        <strong>Credit cards.</strong> RBI’s <ExtLink href={SRC.rbiCards}>card directions</ExtLink> ban unsolicited cards: if
        one is activated and billed without consent, the issuer reverses the charges and pays a penalty of twice their value.
        If a card sits unused for 30 days, the bank must seek OTP-based consent or close it, per{' '}
        <ExtLink href={SRC.rbiCardFaq}>RBI’s FAQ</ExtLink>. So the close is a link the customer fills in, never an OTP read out
        to you.
      </p>
    </Section>
  )
}

export function LoanAprSection() {
  return (
    <Section id="loan-apr" title="Personal loan pitch: say the APR, not just the rate">
      <p>
        “Interest sirf 11% hai” is true and incomplete. Since 1 October 2024,{' '}
        <ExtLink href={SRC.rbiKfs}>RBI has required a Key Facts Statement</ExtLink> for every new retail and MSME term loan. It
        is written in a language the borrower understands, and it carries the annual percentage rate, which includes all the
        lender’s charges. A fee that is not in the KFS cannot be charged later without the borrower’s explicit consent. If the
        customer will read 12.4% on the KFS, they should hear 12.4% on the call.
      </p>
      <AprCalculator />
      <p>
        Two lines belong in every loan pitch from January 2027. First, insurance is optional unless the loan needs it as cover,
        and even then the customer can buy it from any provider: the new rules ban compulsory bundling. Second, nothing is added
        to the loan amount without a yes. “Loan ke saath insurance lena zaroori nahi. Chahein toh kisi bhi company se le sakte
        hain” takes six seconds and removes the most common reason for a refund claim.
      </p>
    </Section>
  )
}
