import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { CertBoard } from './figures-board'
import { RealCostFigure } from './figures-cost'

// ------------------------------------------------------------------------------
// comparison table, free options, role play exams, real cost
// ------------------------------------------------------------------------------
export function ComparedSection() {
  return (
    <Section id="compared" title="Eight sales certification programs, side by side">
      <p>
        Read the third column first. It tells you what a hiring manager can assume about someone who holds the
        certificate.
      </p>
      <DataTable
        columns={['Program', 'Price', 'What you do to pass', 'Best for']}
        rows={[
          [<ExtLink key="h" href={SRC.hubspot}>HubSpot Inbound Sales</ExtLink>, 'Free', 'About 3 hours of lessons, 5 quizzes, an online exam', 'A first credential'],
          [<ExtLink key="s" href={SRC.salesforce}>Salesforce Agentforce Sales Foundations</ExtLink>, '$75, free retake', '40 multiple-choice questions, proctored, 70% to pass', 'New reps who want a supervised exam'],
          [<ExtLink key="m" href={SRC.meddic}>MEDDIC Academy, full MEDDPICC</ExtLink>, '$297', 'Online modules and a quiz', 'Reps at companies that qualify with MEDDPICC'],
          [<ExtLink key="n" href={SRC.nasp}>NASP CPSP</ExtLink>, '$795', '45 daily modules, at least 80% on time, then an exam at 80%', 'People who need a daily routine'],
          [<ExtLink key="f" href={SRC.factor8}>Factor 8 Prospecting Mastery</ExtLink>, '$799', '12 courses with an 80% average', 'SDRs and inside sales reps'],
          [<ExtLink key="e" href={SRC.smei}>SMEI Certified Professional Salesperson</ExtLink>, 'From $1,139', '180 questions in 3 hours, proctored, 75% to pass', 'Account managers who want an association title'],
          [<ExtLink key="w" href={SRC.wbd}>Winning by Design, Selling for Impact</ExtLink>, '$1,500', '8 live hours with role plays, then an online exam at 75%', 'SaaS account executives'],
          [<ExtLink key="i" href={SRC.cpsc}>IPA CPSC</ExtLink>, '$2,495 ($2,195 for association members)', 'Written exam, one-on-one interview and a sales role play, 70% overall', 'Independent and manufacturers’ reps'],
        ]}
        note={
          <>
            SMEI: $989 for the course and application plus a $150 exam fee on its catalogue page. Its{' '}
            <ExtLink href={SRC.smeiFees}>fees page</ExtLink> lists $1,099 plus $175 for non-members, so confirm
            before you pay.
          </>
        }
      />
      <p>Now put the same eight on one scale and re-sort them.</p>
      <CertBoard />
      <p>
        Price and proof are only loosely linked. The second-cheapest program on the list supervises its exam.
        Three of the four programs between $297 and $1,139 do not say that they do. What the extra money usually buys is teaching, a
        schedule and support, which can be worth paying for. It just does not make the certificate harder to earn.
      </p>
    </Section>
  )
}

export function FreeSection() {
  return (
    <Section id="free" title="Free sales certifications, and the ones under $100">
      <p>
        If you are paying for yourself, start here. HubSpot’s course has seven lessons and 22 videos, and you can
        finish it in an afternoon. If you fail the exam, you can{' '}
        <ExtLink href={SRC.hubspotFaq}>try again after 12 hours</ExtLink>. HubSpot says certifications on its own
        software last one year and all others last two.
      </p>
      <p>
        Salesforce’s exam has a misleading name. Agentforce Sales Foundations used to be called Sales
        Representative, and it tests selling rather than the software: planning, customer engagement, deal
        management, pipeline and forecasting. At $75 with a free retake, it is the cheapest supervised sales exam
        we found.
      </p>
      <p>
        Retail is its own track. The{' '}
        <ExtLink href={SRC.nrf}>NRF Foundation’s Customer Service and Sales credential</ExtLink> starts at $60 for
        the exam, $65 for the course and $120 for both.
      </p>
    </Section>
  )
}

export function RolePlaySection() {
  return (
    <Section id="role-play" title="Which sales certifications test you on a role play?">
      <p>
        Almost none. IPA’s Certified Professional Sales Consultant program runs for a week in person. Three days
        are teaching, and the rest is the three-part exam, which includes a consultative sales role play.
        Winning by Design uses role plays in its live sessions but certifies with an online test. MEDDIC Academy
        adds an oral test, but only for trainers, at $3,970. Sandler runs its own two-level certification, which we
        cover in our{' '}
        <Link href="/blog/sandler-sales-training-cost" className={LINK}>
          Sandler cost guide
        </Link>
        .
      </p>
      <p>
        One well-known option may be gone. The Certified Inside Sales Professional (CISP) was the credential people
        recommended for this reason: its{' '}
        <ExtLink href={SRC.cispArchive}>archived 2023 exam page</ExtLink> describes a final exam that was a
        simulated live sales call. At least one{' '}
        <ExtLink href={SRC.sybill}>2026 list</ExtLink> still suggests it. When we opened{' '}
        <ExtLink href={SRC.cisp}>the CISP page</ExtLink> on December 4, it redirected to a Corporate Visions
        community page that did not mention the certification. Email them before you plan around it.
      </p>
    </Section>
  )
}

export function RealCostSection() {
  return (
    <Section id="real-cost" title="What a sales certification really costs">
      <p>
        The fee is the visible part. The other part is hours that a working rep does not spend selling. At the{' '}
        <ExtLink href={SRC.bls}>US median of $36.76 an hour</ExtLink>, they are worth counting.
      </p>
      <RealCostFigure />
      <p>
        HubSpot’s free certificate costs a company about $114 of each rep’s time. NASP’s $795 program asks for
        roughly 19 hours across six weeks, worth about $689, so the true cost is close to $1,484 a rep. That is
        not an argument against it. Twenty-five minutes a day is easier to protect than a week away. But if you
        are certifying a team, put both numbers in the request.
      </p>
      <p>
        Check the renewal too. <ExtLink href={SRC.meddicFaq}>MEDDIC Academy</ExtLink> sells a year of access that
        renews at a lower price unless you cancel, and you can cancel on day one and keep the full year. Our{' '}
        <Link href="/blog/meddic-certification" className={LINK}>
          MEDDIC certification guide
        </Link>{' '}
        compares every level.
      </p>
    </Section>
  )
}
