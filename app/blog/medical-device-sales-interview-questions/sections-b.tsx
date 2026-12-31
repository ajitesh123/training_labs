import Link from 'next/link'
import { AnimatedBars, Figure } from '@/components/blog/figures'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { FieldRideCard } from './figures-stages'

// ------------------------------------------------------------------------------
// field ride, the OR and credentialing, pay, questions to ask, practice
// ------------------------------------------------------------------------------
export function FieldRideSection() {
  return (
    <Section id="field-ride" title="The field ride is an interview that does not look like one">
      <p>
        Many companies send finalists out for a day or half a day with a working rep. It feels like a break from interviewing.
        It is not. The Lobby Network notes that reps report back and their read carries weight, and CourseCareers tells
        candidates they are being interviewed the whole time, in the car and at lunch too.
      </p>
      <FieldRideCard />
      <p>
        Most of the flags on candidate B are small, and that is the point. Walking toward a restricted area, interrupting a
        surgeon or asking about commission in the car tells the rep how you will behave alone in their accounts. Good questions
        between stops do the opposite. CourseCareers suggests asking how the rep plans their week, how they learned the product
        and what they wish they had known in year one. Write down the answers, because the manager will ask what you noticed.
      </p>
    </Section>
  )
}

export function CredentialingSection() {
  return (
    <Section id="credentialing" title="“Are you comfortable in the OR?” and the credentialing question">
      <p>
        Before a device rep can attend a case, the hospital has to clear them, and the list is long. MyMichigan Health publishes
        its <ExtLink href={SRC.mymichigan}>vendor credentialing levels</ExtLink>; its clinical level names medical device, biomaterials
        and capital equipment sales reps as examples. Here is what that level asks for, next to the level for vendors who stay out
        of clinical areas.
      </p>
      <DataTable
        columns={['Requirement', 'Clinical vendor (level 3)', 'Non-clinical vendor (level 2A)']}
        rows={[
          ['Criminal background check', 'Yes', 'Yes'],
          ['10-panel drug test', 'Yes', 'No'],
          ['Hepatitis B, MMR, Tdap and varicella vaccinations', 'Yes', 'No'],
          ['Tuberculosis screening', 'Yes', 'No'],
          ['HIPAA and patient confidentiality training', 'Yes', 'No (yes at level 2B)'],
          ['Bloodborne pathogen, aseptic technique and OR protocol training', 'Yes', 'No'],
          ['Product or service training, general liability insurance', 'Yes', 'Yes'],
        ]}
        note="One health system’s published table, read December 2026. Other hospitals and credentialing platforms ask for similar items with their own rules."
      />
      <p>
        That list is why the OR question is not about whether blood bothers you. A strong answer is honest about your experience,
        shows you know the rules exist and says how you will get ready. If you have never been in a case, say so, then name what
        you have done: a field ride, a bloodborne pathogens course, immunization records already gathered. Claiming comfort you
        have not earned is the weak answer, and experienced managers hear it at once.
      </p>
      <p>
        If you already sell into hospitals, expect the manager’s version: “Which health systems are you credentialed at right now,
        and what has lapsed?” Jacobs Management suggests managers ask exactly this, because credentialing decides the date you can
        work in an account. Know your list before the interview, and mention anything that might show up in a background check
        before the company finds it.
      </p>
    </Section>
  )
}

export function PaySection() {
  return (
    <Section id="pay" title="How to answer the pay question">
      <p>
        The pay question comes early, often from the recruiter, and a number you cannot back up is the weak answer. You can bring
        data: MedSalesRadar found a usable base range in 1,985 of 3,521 live device postings, a little over half.
      </p>
      <Figure
        title="Medical device sales pay: advertised medians, and the BLS wage for a wider group"
        caption="The four base bars are medians of the base ranges employers published, counted on 29 December 2026. On-target earnings (base plus commission at plan) come from a different set of 307 postings, so the gap is not one job’s commission. The BLS figure covers all technical and scientific product sales reps, not only devices."
        source="MedSalesRadar, Medical Device Sales Salary (1,985 postings with a base range, counted 29 December 2026); BLS Occupational Outlook Handbook, May 2025 wage data."
      >
        <AnimatedBars
          format="usd"
          items={[
            { label: 'Associate or entry title, base', value: 70000 },
            { label: 'Postings asking 0 to 2 years, base', value: 80000 },
            { label: 'Rep or specialist title, base', value: 92000 },
            { label: 'Senior rep title, base', value: 101000 },
            { label: 'BLS median, technical and scientific products', value: 104920 },
            { label: 'On-target earnings, where stated', value: 147500, highlight: true },
          ]}
        />
      </Figure>
      <p>
        Across those postings, <ExtLink href={SRC.radar}>MedSalesRadar</ExtLink> found a median advertised base of $92,000,
        about $80,000 for postings asking for zero to two years, and a median of $147,500 in on-target earnings among the postings
        that state it. The <ExtLink href={SRC.bls}>Bureau of Labor Statistics</ExtLink> puts the May 2025 median wage for sales
        representatives of technical and scientific products at $104,920, and notes that these roles usually require a bachelor’s
        degree.
      </p>
      <p>A strong answer uses the range and turns the question back to the plan:</p>
      <blockquote className="border-l-4 border-ink bg-sheet px-4 py-3 font-semibold text-ink">
        “Postings at this level advertise a base around $80,000 to $92,000. I’m flexible on the split. How is commission paid
        here, is it capped, and what did reps at plan earn last year?”
      </blockquote>
      <p>
        The weak answer is a single number with no source, or “whatever is fair.” The first can price you out. The second gives up
        the only moment in the process where you are expected to talk about money.
      </p>
    </Section>
  )
}

export function AskThemSection() {
  return (
    <Section id="ask-them" title="Questions to ask in a medical device sales interview">
      <p>
        “Do you have any questions for us?” is a test too. Questions about the territory and the plan show you are thinking like a
        rep; questions about vacation days do not. Ask the ones whose answers you need:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>How was quota set for this territory, and how many reps hit plan last year?</li>
        <li>How does pay split between base and commission, and is commission capped?</li>
        <li>Is this role selling capital equipment, implants or disposables, and to whom?</li>
        <li>Which accounts need credentialing, which platforms do they use, and who pays for it?</li>
        <li>What do the first 90 days of training look like, and when would I cover a case alone?</li>
        <li>What separates your best rep from an average one in this region?</li>
        <li>Is there anything in my background that would stop you moving me to the next step?</li>
      </ol>
      <p>
        The last one is the close. MedSalesBoard’s guide makes the same point: device managers want to see you ask for the business,
        so end every round by asking for the next step, then send a thank-you the same day.
      </p>
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice" title="A seven-day practice plan">
      <p>
        Reading this guide will not get you through a role play. Saying the answers out loud, to someone who pushes back, will.
        Here is a week that covers every stage:
      </p>
      <DataTable
        columns={['Day', 'Do this', 'Done when']}
        rows={[
          ['1', 'Learn the company’s top three products: who uses them, who buys them, who they compete with', 'One page per product, in your words'],
          ['2', 'Write five stories with a number in each', 'Each one runs under ninety seconds out loud'],
          ['3', 'Score each story against the three marks for its question', 'Every story earns all three'],
          ['4', 'Run a 15-minute product pitch with someone playing a surgeon; record it', 'Two or three questions before the first feature, and a close'],
          ['5', 'Build a brag book and a 30-60-90 plan for the posted territory', 'Six to ten pages, numbers first'],
          ['6', 'Run the surgeon-on-a-rival scene and the pen pitch, three times each', 'Calm through the objection every time'],
          ['7', 'Gather immunization and training records; prepare the pay answer and your questions', 'Nothing in the credentialing list surprises you'],
        ]}
        note="The brag book length follows Between Cases’ guide (October 2026), which suggests six to ten pages led by quota results."
      />
      <p>
        Days 4 and 6 are where most candidates run out of practice partners. A friend can play a skeptical surgeon once; by the
        third attempt they are being kind. The <ExtLink href={SRC.bragBook}>Between Cases brag book guide</ExtLink> covers what to put
        in the binder; for the role play, you need repetitions.
      </p>
      <Disclosure />
      <p>
        Tough Tongue AI, which publishes this site, gives you an AI buyer who keeps pushing back and scores each attempt against
        a rubric, so you can run the surgeon scene as many times as day 6 needs. It starts with 25 free minutes, according to its{' '}
        <ExtLink href={SRC.ttai}>pricing page (December 2026)</ExtLink>. Hiring managers can build this exact role play for their
        own team on team plans, which start at $299 a month for 15 seats. For a broader view of scoring a role play, see our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          sales role play rubric
        </Link>
        .
      </p>
    </Section>
  )
}
