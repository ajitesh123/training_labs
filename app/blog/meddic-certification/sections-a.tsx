import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { ProofGrid, RenewalMath } from './figures-cost'
import { NameTimeline } from './figures-timeline'

// ------------------------------------------------------------------------------
// cost, what it tests, who can call it official
// ------------------------------------------------------------------------------
export function CostSection() {
  return (
    <Section id="cost" title="How much does MEDDIC certification cost?">
      <p>
        Between nothing and $3,970, and for most sellers between $297 and $597. Three providers publish prices. The plan
        names say MEDDPICC or MEDDICC rather than MEDDIC because they teach the longer versions: the same six letters plus
        Competition, and in MEDDPICC also Paper process. If your employer asks for MEDDIC, any of them covers it.
      </p>
      <DataTable
        columns={['Certificate', 'Price', 'Time', 'Renewal']}
        rows={[
          [<ExtLink key="i" href={SRC.intro}>MEDDIC Academy, Introduction</ExtLink>, 'Free', 'About 15 to 30 minutes', 'None. No certificate either'],
          [<ExtLink key="f" href={SRC.full}>MEDDIC Academy, Full MEDDPICC</ExtLink>, '$297', '2.5 hours of video', '$97 a year, can be cancelled'],
          [<ExtLink key="a" href={SRC.advanced}>MEDDIC Academy, Advanced</ExtLink>, '$597', '3.5 hours of video, 5 to 6 hours in all', '$197 a year, can be cancelled'],
          [<ExtLink key="m" href={SRC.masterclass}>MEDDICC, MEDDPICC Masterclass</ExtLink>, '$499', '4 hours 40 minutes of video, plus exercises', 'One payment for 12 months'],
          [<ExtLink key="p" href={SRC.ascender}>Force Management, Ascender Pro</ExtLink>, '$499 a year plus tax', 'Not stated', 'Yearly'],
          [<ExtLink key="g" href={SRC.managers}>MEDDIC Academy, Managers</ExtLink>, '$1,173', 'About 6 hours', '$391 a year, can be cancelled'],
          [<ExtLink key="t" href={SRC.pricing}>MEDDIC Academy, Trainers</ExtLink>, '$3,970', 'About 10 hours, plus exams', 'None. One-time payment'],
        ]}
        note="Read December 12, 2026. Udemy also sells MEDDICC courses with a completion certificate; its prices change by country and sale, so we left them out."
      />
      <p>
        Watch the renewals. MEDDIC Academy sells its courses as subscriptions by default and says plainly that you can{' '}
        <ExtLink href={SRC.pricing}>cancel straight after purchase</ExtLink> and keep the full year. Over three years for
        five reps, that one click is the difference between paying $2,455 and $1,485 for the Full course.
      </p>
      <RenewalMath />
      <p>
        Team rollouts are a different purchase. MEDDICC lists $899 per user per year for teams of two to ten, MEDDIC
        Academy quotes corporate training, and Force Management sells workshops with its Ascender Plus tier attached. If
        you are comparing those quotes with other methods, our{' '}
        <Link href="/blog/challenger-sales-training-cost" className={LINK}>
          Challenger sales training cost guide
        </Link>{' '}
        uses the same approach.
      </p>
    </Section>
  )
}

export function TestsSection() {
  return (
    <Section id="what-it-tests" title="What do you have to do to pass?">
      <p>
        For most certificates, watch the lessons and pass a quiz you take at your own pace. MEDDIC Academy is open about
        this. Its credentials page separates a{' '}
        <ExtLink href={SRC.credentials}>Certificate of Completion from its “MEDDIC Certified” status</ExtLink>, which only
        trainers earn, after a one-hour written exam and an oral exam. The seller courses list a self-controlled quiz, and
        the certificate is generated when you finish.
      </p>
      <ProofGrid />
      <p>
        MEDDICC’s Masterclass takes a different route. Each chapter ends with something you{' '}
        <ExtLink href={SRC.masterclass}>build on one of your own deals</ExtLink>, which is closer to the work than a quiz,
        though the page does not say who checks it. A Udemy course by Jens Edgren adds an{' '}
        <ExtLink href={SRC.udemy}>AI role play to its quiz</ExtLink>, as practice rather than as the test.
      </p>
      <p>
        None of this makes the certificates bad. It tells you what one means. A seller with a Full MEDDPICC certificate can
        define an economic buyer. Whether they can ask a cheerful operations manager who signs above $50,000, without
        souring the call, is a separate skill, and nobody on that grid has heard them try. We found the same split when we
        compared{' '}
        <Link href="/blog/sales-certification-programs" className={LINK}>
          eight sales certification programs
        </Link>
        .
      </p>
    </Section>
  )
}

export function OfficialSection() {
  return (
    <Section id="official" title="Who issues the official MEDDIC certification?">
      <p>
        No one does, and since April 2026 there is a US court opinion that helps explain why. MEDDIC Academy’s founder had
        registered MEDDPICC as a US trademark. A competitor, MEDDICC Ltd, sued. The judge found that sales professionals
        understand the word as{' '}
        <ExtLink href={SRC.opinion}>the name of a sales qualification method</ExtLink>, ruled it generic, and ordered the
        registration cancelled. Final judgment was{' '}
        <ExtLink href={SRC.judgment}>entered in July</ExtLink>.
      </p>
      <NameTimeline />
      <p>
        For a buyer, the effect is simple. Any provider can teach and certify MEDDPICC in the US, and “official” on a sales
        page means official from that provider. MEDDIC Academy still describes its certificate as coming directly from the
        source, which is fair as a description of its own course. It is not a license the rest of the field lacks. A{' '}
        <ExtLink href={SRC.history}>history page that covers the founder’s side</ExtLink> says the case is not over, so
        check for updates if the legal point matters to you.
      </p>
      <p>
        So compare certificates on three questions. What did you do to earn it? Can an employer verify it? Does the company
        you want to work for use that provider’s materials? The third often decides it: if your new team’s CRM fields and
        deal reviews come from one provider, take that one.
      </p>
    </Section>
  )
}
