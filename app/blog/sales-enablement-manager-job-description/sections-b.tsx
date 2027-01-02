import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { PredictorBars } from './figures-data'
import { LineToQuestion, Scorecard } from './figures-interview'

// ------------------------------------------------------------------------------
// requirements, interview questions, the work sample
// ------------------------------------------------------------------------------
export function RequirementsSection() {
  return (
    <Section id="requirements" title="Requirements: what to ask for, and what not to">
      <p>
        Most enablement postings open their requirements with “5+ years of sales enablement experience.” It is an easy filter and
        a weak one. In{' '}
        <ExtLink href={SRC.sackett}>Sackett, Zhang, Berry and Lievens’ 2022 review</ExtLink> of hiring research, years of job
        experience before hire predicted later performance at .07, close to nothing. Structured interviews came in at .42 and work
        sample tests at .33.
      </p>
      <PredictorBars />
      <p>
        Sales experience is a better signal than years in enablement, and most people in the job have it. The{' '}
        <ExtLink href={SRC.sbi}>SBI benchmarks</ExtLink> found that 84% of 111 enablement professionals had carried a quota, with a
        median of eight or nine years at every level from associate to VP. Reps listen to someone who has sold. Still, put it
        under nice to have and test for what it gives you, credibility in a role play with a skeptical rep, rather than counting
        it.
      </p>
      <p>
        Keep the must-have list to what you can check in the interview: has built training that changed a sales result, can run
        and score a spoken role play, and is at home in a spreadsheet. Everything else goes under nice to have, where it will not
        screen out the former account executive who has done the work without the title.
      </p>
    </Section>
  )
}

export function InterviewSection() {
  return (
    <Section id="interview" title="Sales enablement manager interview questions that test for results">
      <p>
        Build the interview from the posting. Each line in “What you own” and “How we’ll measure you” gets one question, asked the
        same way of every candidate and scored against the same markers. That is what makes an interview structured, and it is why
        it predicts so much better than a conversation. Click through the lines below.
      </p>
      <LineToQuestion />
      <p>Eight questions cover a 60-minute structured interview. Score each from 1 to 4 against its markers.</p>
      <DataTable
        columns={['Question', 'Tests', 'A strong answer includes']}
        rows={[
          ['“Walk me through an onboarding program you changed. What moved, and by how much?”', 'Onboarding', 'Before and after numbers, group sizes, what else changed'],
          ['“Here is our ramp data for 14 hires. What would you fix first?”', 'Measurement', 'One fix, tied to where slow hires fall behind'],
          ['“Design a certification for our most common objection.”', 'Certification', 'A spoken attempt, pass marks you could hear, a retake path'],
          ['“A manager says your training wastes time. What do you do in two weeks?”', 'Managers', 'Listens to that team’s calls before defending anything'],
          ['“Tell me about content you deleted. How did you decide?”', 'Content', 'Usage data, rep input, an owner for what stays'],
          ['“What did you stop doing in your last role, and why?”', 'Judgment', 'A real trade-off with a reason'],
          ['“How would you launch a price change to 32 sellers in a week?”', 'Launches', 'Practice of the pricing talk, not only a deck, and a check before go-live'],
          ['“Tell me about a program that did not work. How did you find out?”', 'Honesty', 'The measure that showed it, and what changed next'],
        ]}
        note="Ask every candidate the same questions in the same order, and score before you discuss them with the panel."
      />
      <p>
        The screen before this can be short and structured too. Our guide to{' '}
        <Link href="/blog/recruiter-phone-screen-questions" className={LINK}>
          recruiter phone screen questions
        </Link>{' '}
        has a 1 to 4 score sheet you can adapt for the first 30 minutes.
      </p>
    </Section>
  )
}

export function WorkSampleSection() {
  return (
    <Section id="work-sample" title="The work sample: design and run one certification">
      <p>
        The strongest signal comes from watching the candidate do the job. Give them, a day ahead, a one-page product brief, your
        three most common objections with two anonymized notes from lost deals, and a small ramp sheet. In the room they get 60
        minutes:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>30 minutes to design</strong> a ten-minute certification for one objection: the buyer’s brief, what the buyer
          hides, and three to five pass marks you could hear on a call.
        </li>
        <li>
          <strong>20 minutes to run it</strong> with a sales manager playing the rep, then score the attempt and give the rep
          feedback out loud.
        </li>
        <li>
          <strong>10 minutes of questions</strong> from the panel: what would you change after running it, and how would you
          run it for 32 sellers every quarter?
        </li>
      </ol>
      <p>
        Watch for the same things the job needs: pass marks that describe behavior rather than attitude, a fair score the manager
        agrees with, and feedback the rep could use on their next call. Then score the whole loop on one sheet, with a rule agreed
        before the first interview.
      </p>
      <Scorecard />
      <p>
        In the example, candidate A has the more polished portfolio and fails on the one line that matters most. That is the
        point of a decision rule with a floor: a single score of 1 on the work sample is a no, however strong the rest. For what
        a good certification looks like once the person is hired, see our guide to{' '}
        <Link href="/blog/sales-certification-programs" className={LINK}>
          sales certification programs
        </Link>
        .
      </p>
      <Disclosure />
      <p>
        If your team already practices with AI role play, let the candidate build the certification in it, because running
        certifications at scale is the job they are applying for. In <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink>, for
        example, a custom scenario takes the buyer brief and the pass marks as its rubric, and the Business plan is $299 a month
        for 15 seats and 2,990 minutes (pricing page, January 2027).
      </p>
    </Section>
  )
}
