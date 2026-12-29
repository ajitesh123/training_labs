import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { FactOrHope, LetterDrill } from './figures-drill'

// ------------------------------------------------------------------------------
// worth it, the questions, evidence, the plan, practice tools
// ------------------------------------------------------------------------------
export function WorthItSection() {
  return (
    <Section id="worth-it" title="Is MEDDIC certification worth it?">
      <p>
        It depends on what you want it to do. As a signal on a resume for enterprise software sales, it has some evidence
        behind it. An expert in the 2026 case searched job postings in the Boston area and found{' '}
        <ExtLink href={SRC.opinion}>23 firms on ZipRecruiter asking for MEDDPICC familiarity, and 19 results on Indeed</ExtLink>.
        He listed Salesforce, Microsoft, Oracle and Google Cloud among the companies whose sales teams use it. That was one
        city and one side’s expert, so treat it as a sign of demand, not a measure of it.
      </p>
      <DataTable
        columns={['Your situation', 'What to do', 'Spend']}
        rows={[
          ['Applying for enterprise SaaS sales roles', 'Full MEDDPICC or the Masterclass, and one deal you can walk through in the interview', '$297 to $499'],
          ['Joining a team that already uses MEDDIC', 'Ask which provider they use; take that one, paid by the company', '$0 to you'],
          ['SDR moving toward an account executive role', 'The free introduction, then practice the first three letters on discovery calls', '$0'],
          ['Sales manager rolling it out', 'One paid course for yourself first; a certificate for every rep can wait until deal reviews change', '$499 to $1,173'],
          ['Short sales, one decision maker, small deals', 'Skip it. A simpler framework fits better', '$0'],
        ]}
      />
      <p>
        If the last row is you, our sister site has a plain comparison of{' '}
        <ExtLink href={SRC.bant}>BANT and MEDDIC</ExtLink> and when each one fits. And whoever you are, be ready for the
        interview question that follows the certificate: “Tell me about a deal where you did not have a champion, and what
        you did.” A quiz does not prepare you for that. A practiced story does.
      </p>
    </Section>
  )
}

export function QuestionsSection() {
  return (
    <Section id="questions" title="The eight MEDDPICC questions, asked so a buyer answers">
      <p>
        Each letter is a thing you need to know about a deal, and the only way to know it is to ask someone. The letters
        take an hour to learn. What goes wrong is the wording. “Are you the decision maker?” is technically a question about
        the economic buyer, and it is very easy to answer yes to when the truth is no.
      </p>
      <LetterDrill />
      <p>
        The stronger questions share three habits. They ask about the past, because “who signed last time” is easier to
        answer truthfully than “who will sign”. They include a detail the buyer already gave, like the 40 late loads, which
        shows you were listening. And they ask for a name, a number or a date, so a vague answer sounds vague to both of
        you.
      </p>
      <p>
        They are also harder to say. “Where did the last one stall?” feels rude the first time. That is why reading them
        here will not change your calls, and saying them ten times to someone who pushes back will. For the follow-up to
        ask when the first answer is vague, and which letters belong on which call, see our{' '}
        <Link href="/blog/meddic-discovery-questions" className={LINK}>
          MEDDIC discovery questions
        </Link>{' '}
        guide.
      </p>
    </Section>
  )
}

export function EvidenceSection() {
  return (
    <Section id="evidence" title="Fact or hope? How to inspect a MEDDIC deal">
      <p>
        The other place certified teams slip is the CRM. MEDDIC fields get filled in, turn green, and stop meaning
        anything. The fix costs nothing: for every green box, ask the rep who said it, and when.
      </p>
      <FactOrHope />
      <p>
        Three facts out of eight is not a bad deal. It is an early one with a date on it that nobody on the buyer’s side
        has agreed to. The inspection also writes the rep’s to-do list: get a number for what a late load costs, find out
        how to meet the CFO, and call procurement. A manager who runs this once a week is teaching MEDDIC on live deals,
        which no course can do for you, and our{' '}
        <Link href="/blog/sales-coaching-framework" className={LINK}>
          sales coaching framework
        </Link>{' '}
        shows how to fit it into a one to one.
      </p>
    </Section>
  )
}

export function PlanSection() {
  return (
    <Section id="plan" title="A four-week plan to practice what the certificate skips">
      <p>
        Take whichever course you like in week one. Alongside it, run three 20-minute practice sessions a week, two letters
        at a time, against someone playing a buyer who does not volunteer anything. That is 12 sessions and four hours,
        about as long as the video in the courses above.
      </p>
      <DataTable
        columns={['Week', 'Letters', 'The buyer', 'Pass mark']}
        rows={[
          ['1', 'Identify pain, Metrics', 'Friendly, vague: “it’s fine, could be better”', 'One consequence with a date and one number in the buyer’s words'],
          ['2', 'Economic buyer, Champion', 'Says “I make the call” and does not', 'The real signer’s name, and a specific thing the contact agrees to do'],
          ['3', 'Decision criteria, Decision process', 'Impatient: “just send the proposal”', 'A ranked list, and the steps to signature with one risk named'],
          ['4', 'Paper process, Competition, then a full call', 'Realistic, with a rival quote on the desk', 'Six of eight letters with a fact, no interrogation, a booked next step'],
        ]}
      />
      <p>
        Score two things separately: did the rep get the fact, and would the buyer take another call. A rep who collects
        all eight answers and annoys the buyer has failed. Six is a better target than eight for one call. If you need a
        scoring sheet, adapt the one in our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          sales role play rubric
        </Link>
        .
      </p>
    </Section>
  )
}

export function PracticeToolsSection() {
  return (
    <Section id="practice-tools" title="Who plays the buyer?">
      <Disclosure />
      <p>
        A colleague can, for a week. After that they know your questions and start helping. Managers are better at it and
        have the least time. The buyer you need says “I make the call” with a straight face, twelve times, to every rep.
      </p>
      <p>
        That is a good job for an AI buyer. In <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> you can write one from a
        real lost deal: the operations lead who likes you, the CFO nobody mentioned, the renewal on the same desk. Reps talk
        to it by voice, and each session is scored on your eight proofs. In December 2026 it starts with 25 free minutes,
        and Starter is $20 a month for 150 minutes, which covers one rep for seven of these sessions; Business is $299 a
        month for 15 seats. It does not issue a MEDDIC certificate, so use it next to a course, not instead of one.
      </p>
    </Section>
  )
}
